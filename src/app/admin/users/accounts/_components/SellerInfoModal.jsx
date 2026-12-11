"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import { Box, Button, Modal, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminButton } from "@/app/admin/_components";
import { X } from "lucide-react";

import useSnackbarStore from "@/store/snackbarStore";

import { devLog } from "@/utils/log";

export default function SellerInfoModal({ open, onClose, selectedUserId, sellerInfo = {}, onUpdate }) {
  const theme = useTheme();
  const [certOpen, setCertOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const {
    businessAddress,
    businessName,
    businessRegistrationCertificat,
    businessRegistrationNumber,
    email,
    phoneNumber,
    representative,
    sellerInfoId,
    businessRegistrationCertificateId
  } = sellerInfo;

  const handleUploadCert = async e => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      useSnackbarStore.getState().showSnackbar("이미지 파일만 업로드 가능합니다.", "error");
      return;
    }

    try {
      setUploading(true);

      const res = await adminApis.uploadBusinessRegistrationCertificate(selectedUserId, file);

      if (res?.returnCode === 200) {
        useSnackbarStore.getState().showSnackbar("사업자등록증이 업로드되었습니다.", "success");
        if (onUpdate) {
          onUpdate();
        }
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      } else {
        useSnackbarStore.getState().showSnackbar(res?.returnMessage || "업로드에 실패했습니다.", "error");
      }
    } catch (error) {
      devLog("error", "사업자등록증 업로드 실패", error);
      useSnackbarStore.getState().showSnackbar("업로드 중 오류가 발생했습니다.", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const [imageSrc, setImageSrc] = useState("");
  const fetchSellerInfoImage = async () => {
    // console.log("businessRegistrationCertificateId", businessRegistrationCertificateId);
    const res = await adminApis.getPrimeUserImageResource(businessRegistrationCertificateId);
    // devLog("info", "사업자등록증 조회 응답:", res);
    if (res?.data?.data) {
      const base64String = String(res.data.data).trim().replace(/\s/g, "");
      // console.log("Base64 문자열 길이:", base64String.length);
      // console.log("Base64 문자열 시작:", base64String.substring(0, 50));
      setImageSrc(base64String);
    }
  };

  useEffect(() => {
    if (businessRegistrationCertificateId && certOpen) {
      fetchSellerInfoImage();
    }
  }, [businessRegistrationCertificateId, certOpen]);

  const infoItems = [
    { label: "상호명", value: businessName },
    { label: "대표자", value: representative },
    { label: "사업자등록번호", value: businessRegistrationNumber },
    { label: "사업장 주소", value: businessAddress },
    { label: "이메일", value: email },
    { label: "전화번호", value: phoneNumber }
  ];

  return (
    <>
      <Modal open={open} onClose={onClose} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Stack
          width="100%"
          maxWidth="444px"
          p="20px"
          spacing="20px"
          sx={{
            bgcolor: theme.palette.background.default,
            borderRadius: "16px"
          }}
        >
          {/* Header */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            pb="14px"
            borderBottom={theme.presets.createBorder()}
          >
            <Typography sx={{ ...theme.typography.variable.xlSemiBold100 }}>판매자 정보 확인</Typography>
            <X size={20} color={theme.palette.border.line5} strokeWidth={1.5} onClick={onClose} style={{ cursor: "pointer" }} />
          </Stack>

          {/* Info Content */}
          <Stack spacing="20px" px="20px" py="20px" bgcolor={theme.palette.gray.G12} borderRadius="8px">
            <Stack spacing="10px" pb="20px" borderBottom={theme.presets.createBorder()}>
              {infoItems.map((item, idx) => (
                <Stack
                  key={idx}
                  direction="row"
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "120px 1fr",
                    gap: "30px"
                  }}
                >
                  <Typography
                    sx={{
                      ...theme.typography.variable.defaultRegular140,
                      color: theme.palette.etc.text9
                    }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{
                      ...theme.typography.variable.defaultRegular140,
                      color: theme.palette.etc.text5
                    }}
                  >
                    {item.value || "-"}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            <Stack spacing="20px">
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular140,
                  color: theme.palette.brand.primary
                }}
              >
                판매자정보(전화번호, 이메일, 주소 등)는 해당 판매자의 명시적 동의 없이 영리 목적인 마케팅. 광고 등 용도로 활용할
                수 없습니다.
              </Typography>
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular140,
                  color: theme.palette.etc.text8
                }}
              >
                판매자의 명시적 동의 없이 판매자의 정보를 수집 및 활용하여 영리 목적인 마케팅. 광고 등 용도로 활용하는 경우
                정보통신망법 등 관련 법령에 의거하여 과태료 부과 및 형사처벌의 대상이 될 수 있습니다.
              </Typography>
            </Stack>

            {businessRegistrationCertificateId && (
              <Box display="flex" justifyContent="flex-end">
                <Button
                  onClick={() => setCertOpen(true)}
                  sx={{
                    color: theme.palette.brand.primary,
                    fontWeight: 500,
                    "&:hover": {
                      bgcolor: "rgba(255, 85, 0, 0.08)"
                    }
                  }}
                >
                  사업자등록증 확인
                </Button>
              </Box>
            )}
          </Stack>
        </Stack>
      </Modal>

      {/* 사업자등록증 이미지 모달 */}
      <Modal
        open={certOpen}
        onClose={() => setCertOpen(false)}
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <Box
          sx={{
            bgcolor: theme.palette.background.default,
            p: 2,
            borderRadius: "12px",
            maxWidth: "480px",
            maxHeight: "90vh",
            overflow: "auto"
          }}
        >
          <Stack direction="column" spacing="10px">
            {imageSrc
              ? (() => {
                  const isUrl =
                    imageSrc.startsWith("http://") ||
                    imageSrc.startsWith("https://") ||
                    (imageSrc.startsWith("/") && !imageSrc.startsWith("/9j/") && imageSrc.length < 100);

                  if (isUrl) {
                    return <Image src={imageSrc} alt="사업자등록증" width={420} height={480} style={{ objectFit: "contain" }} />;
                  }

                  let mimeType = "image/jpeg";
                  const base64Start = imageSrc.substring(0, 20);

                  if (base64Start.startsWith("/9j/4") || base64Start.startsWith("/9j/")) {
                    mimeType = "image/jpeg";
                  } else if (base64Start.startsWith("iVBORw0KGgo")) {
                    mimeType = "image/png";
                  } else if (base64Start.startsWith("R0lGODlh")) {
                    mimeType = "image/gif";
                  } else if (base64Start.startsWith("JVBERi0")) {
                    mimeType = "application/pdf";
                  }

                  const dataUrl = imageSrc.startsWith("data:") ? imageSrc : `data:${mimeType};base64,${imageSrc}`;

                  if (mimeType === "application/pdf") {
                    return (
                      <iframe src={dataUrl} title="사업자등록증" style={{ width: "100%", height: "500px", border: "none" }} />
                    );
                  }

                  return <Image src={dataUrl} alt="사업자등록증" width={420} height={480} style={{ objectFit: "contain" }} />;
                })()
              : null}
            <Stack direction="row" justifyContent="flex-end">
              <AdminButton
                width="80px"
                type="search"
                text={uploading ? "업로드중..." : "업로드"}
                onClick={handleUploadClick}
                disabled={uploading}
              >
                <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleUploadCert} disabled={uploading} />
              </AdminButton>
            </Stack>
          </Stack>
        </Box>
      </Modal>
    </>
  );
}
