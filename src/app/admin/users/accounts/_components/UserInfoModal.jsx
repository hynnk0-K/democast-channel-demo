"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { Box, Button, Modal, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { X } from "lucide-react";

import adminApi from "@/utils/adminApi";
import { formatToKST } from "@/utils/date";

import SellerInfoModal from "./SellerInfoModal";

export default function UserInfoModal({ open, onClose, selectedUserId, recentUpdate }) {
  const theme = useTheme();
  const [sellerModalOpen, setSellerModalOpen] = useState(false);
  const [userData, setUserData] = useState(null);

  const handleChannelActive = async () => {
    const params = [{ userId: userData.userId, banYn: "Y" }];
    await adminApi.patch("/service/account", params);
  };

  useEffect(() => {
    if (open && selectedUserId) {
      fetchUser();
    }
  }, [open, selectedUserId]);

  const fetchUser = async () => {
    const result = await adminApis.getUserInfo(selectedUserId);
    if (result.content) {
      setUserData(result.content);
    } else {
      onClose();
    }
  };

  if (!userData) return null;

  const fieldList = [
    { label: "아이디", value: userData.userName || "-" },
    { label: "필명", value: userData.displayName || "-" },
    { label: "휴대폰 번호", value: userData.phoneNumber || "-" },
    { label: "이메일", value: userData.email || "-" },
    { label: "구독 등급", value: userData.gradeName || "-" },
    {
      label: "채널개수",
      value:
        Array.isArray(userData.channelList) && userData.channelList.length > 0
          ? `채널 ${userData.channelList.length}개 (${userData.channelList.map(c => c.channelName).join(", ")})`
          : "채널 0개"
    },
    { label: "가입일", value: formatToKST(userData.createAt) || "-" }
  ];

  const handleDeletePhoto = async () => {
    const data = await adminApis.deleteUserProfileImage(selectedUserId);
    if (data) {
      fetchUser();
    } else {
      console.error("이미지 삭제 실패");
    }
  };

  return (
    <>
      <Modal open={open} onClose={onClose} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Stack
          width="100%"
          maxWidth="500px"
          maxHeight="100vh"
          p="24px"
          spacing={3}
          sx={{
            bgcolor: theme.palette.background.default,
            borderRadius: "12px",
            overflowY: "auto",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)"
          }}
        >
          {/* 헤더 */}
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography sx={{ fontSize: "1.125rem", fontWeight: 700 }}>회원정보 관리</Typography>
            <Box
              onClick={onClose}
              sx={{
                width: 32,
                height: 32,
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": {
                  bgcolor: theme.palette.gray?.G12 || "#f7f7f7"
                }
              }}
            >
              <X size={20} stroke={theme.palette.etc?.text7 || "#666"} />
            </Box>
          </Stack>

          {/* 사진 + 삭제 */}
          <Stack alignItems="center" spacing={1.5}>
            <Box
              sx={{
                width: 100,
                height: 100,
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden"
              }}
            >
              {userData.imagePath ? (
                <Image src={`${userData.imagePath}`} alt="AdminAvatar" width={100} height={100} style={{ objectFit: "cover" }} />
              ) : (
                <Image
                  src="/img-channel-default.png"
                  alt="DefaultAvatarImage"
                  width={100}
                  height={100}
                  style={{ objectFit: "cover" }}
                />
              )}
            </Box>
            <Button
              variant="contained"
              size="small"
              onClick={handleDeletePhoto}
              sx={{
                fontSize: "0.75rem",
                fontWeight: 500,
                color: "#fff",
                bgcolor: theme.palette.accent?.color1 || "#b42200",
                borderRadius: "6px",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#8a1a00",
                  boxShadow: "none"
                }
              }}
            >
              사진 삭제
            </Button>
          </Stack>

          {/* 정보 필드 리스트 */}
          <Stack spacing={0}>
            {fieldList.map((field, index) => (
              <Stack
                key={index}
                direction="row"
                alignItems="center"
                sx={{
                  py: 1.5
                }}
              >
                <Typography
                  sx={{
                    width: "100px",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: theme.palette.etc?.text8 || "#858585"
                  }}
                >
                  {field.label}
                </Typography>
                <Typography
                  sx={{
                    flex: 1,
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: theme.palette.etc?.textBlack || "#000"
                  }}
                >
                  {field.value}
                </Typography>
              </Stack>
            ))}
            {/* 판매자 정보 클릭 가능 영역 : row*/}
            <Stack
              direction="row"
              alignItems="center"
              onClick={() => {
                if (userData?.sellerInfo) {
                  setSellerModalOpen(true);
                }
              }}
              sx={{
                py: 1.5,
                cursor: userData?.sellerInfo ? "pointer" : "default",
                transition: "all 0.2s ease-in-out",
                ...(userData?.sellerInfo && {
                  "&:hover": {
                    bgcolor: "rgba(255, 85, 0, 0.04)"
                  }
                })
              }}
            >
              <Stack direction="row" alignItems="center" spacing={0.5} sx={{ width: "100px" }}>
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    color: theme.palette.etc?.text8 || "#858585",
                    fontWeight: 500
                  }}
                >
                  판매자 정보
                </Typography>
                {/* <Search
                  size={14}
                  color={userData?.sellerInfo ? theme.palette.brand?.primary || "#FF5500" : "#999"}
                /> */}
              </Stack>
              <Typography
                sx={{
                  flex: 1,
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: theme.palette.etc?.textBlack || "#000"
                }}
              >
                {userData?.sellerInfo
                  ? userData?.sellerInfo?.businessName
                    ? `${userData?.sellerInfo?.businessName} (상세보기)`
                    : "상호명 없음 (상세보기)"
                  : "등록된 정보 없음"}
              </Typography>
            </Stack>

            {/* 판매자 정보 클릭 가능 영역 : column*/}
            {/* <Box
              onClick={() => {
                if (userData?.sellerInfo) {
                  setSellerModalOpen(true);
                }
              }}
              sx={{
                cursor: userData?.sellerInfo ? "pointer" : "default",
                border: theme.presets.createBorder(),
                borderRadius: "8px",
                padding: "12px 14px",
                mt: 2,
                display: "flex",
                flexDirection: "column",
                bgcolor: "transparent",
                transition: "all 0.2s ease-in-out",
                ...(userData?.sellerInfo && {
                  "&:hover": {
                    borderColor: theme.palette.brand?.primary || "#FF5500",
                    bgcolor: "rgba(255, 85, 0, 0.04)"
                  }
                })
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    color: theme.palette.etc?.text8 || "#858585",
                    fontWeight: 500
                  }}
                >
                  판매자 정보
                </Typography>
                <Search
                  size={14}
                  color={userData?.sellerInfo ? theme.palette.brand?.primary || "#FF5500" : "#999"}
                />
              </Stack>

              <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, mt: 0.5 }}>
                {userData?.sellerInfo
                  ? userData?.sellerInfo?.businessName
                    ? `${userData?.sellerInfo?.businessName} (상세보기)`
                    : "상호명 없음 (상세보기)"
                  : "등록된 정보 없음"}
              </Typography>
            </Box> */}
          </Stack>

          {/* 하단 버튼 */}
          <Stack direction="row" spacing={1.5} sx={{ pt: 1 }}>
            <Button
              variant="contained"
              fullWidth
              onClick={handleChannelActive}
              sx={{
                py: 1.25,
                borderRadius: "8px",
                bgcolor: theme.palette.status?.error || "#b42200",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.875rem",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#8a1a00",
                  boxShadow: "none"
                }
              }}
            >
              회원 정지
            </Button>
            <Button
              variant="contained"
              fullWidth
              onClick={onClose}
              sx={{
                py: 1.25,
                borderRadius: "8px",
                bgcolor: theme.palette.brand?.primary || "#FF5500",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.875rem",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#E64D00",
                  boxShadow: "none"
                }
              }}
            >
              확인
            </Button>
          </Stack>

          {recentUpdate && (
            <Typography
              sx={{
                textAlign: "center",
                fontSize: "0.75rem",
                color: theme.palette.etc?.text8 || "#858585"
              }}
            >
              최근 확인일: {formatToKST(recentUpdate)}
            </Typography>
          )}
        </Stack>
      </Modal>

      {/* 판매자 정보 확인 모달 */}
      {sellerModalOpen && (
        <SellerInfoModal
          open={sellerModalOpen}
          onClose={() => setSellerModalOpen(false)}
          selectedUserId={selectedUserId}
          sellerInfo={userData?.sellerInfo || []}
          onUpdate={fetchUser}
        />
      )}
    </>
  );
}
