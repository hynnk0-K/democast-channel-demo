"use client";

import { useState } from "react";

import { Box, Button, Stack, TextField, Typography } from "@mui/material";

import { CommonButton, CommonTabs } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";

import useBizNoStore from "@/store/bizNoStore";

const NoticeSection = ({ addBorderTop = false }) => (
  <Stack
    spacing={"20px"}
    sx={theme => ({
      py: "40px",
      px: "30px",
      ...(addBorderTop ? { borderTop: `1px solid ${theme.palette.border.line3}` } : {})
    })}
  >
    <Typography
      sx={theme => ({
        ...theme.typography.variable.defaultBold120,
        fontSize: "1rem",
        color: theme.palette.etc.textBlack
      })}
    >
      유의사항
    </Typography>

    <Box>
      <Typography
        mb={1}
        sx={theme => ({ ...theme.typography.variable.xsRegular140, color: theme.palette.etc.text8, display: "flex" })}
      >
        <Box component="span" sx={{ pr: 1 }}>
          •
        </Box>
        데모캐스트 Prime은 개인 또는 사업자당 1개 계정만 가질 수 있습니다.
      </Typography>
      <Typography
        mb={1}
        sx={theme => ({ ...theme.typography.variable.xsRegular140, color: theme.palette.etc.text8, display: "flex" })}
      >
        <Box component="span" sx={{ pr: 1 }}>
          •
        </Box>
        현재 로그인한 데모캐스트TV ID로 가입 신청이 진행됩니다.
      </Typography>
      <Typography
        mb={1}
        sx={theme => ({ ...theme.typography.variable.xsRegular140, color: theme.palette.etc.text8, display: "flex" })}
      >
        <Box component="span" sx={{ pr: 1 }}>
          •
        </Box>
        가입 신청시 내부 심사가 진행됩니다. 심사는 신청일로부터 영업일 기준 최대 3일~5일까지 소요될 수 있습니다.
      </Typography>
      <Typography sx={theme => ({ ...theme.typography.variable.xsRegular140, color: theme.palette.etc.text8, display: "flex" })}>
        <Box component="span" sx={{ pr: 1 }}>
          •
        </Box>
        심사 결과는 가입한 데모캐스트TV ID의 이메일로 안내됩니다.
      </Typography>
    </Box>
  </Stack>
);

const subscription = {
  label: "사업자등록번호 조회를 통해 가입 이력을 확인합니다.",
  mobileLabel: "사업자등록번호 조회를 통해\n가입 이력을 확인합니다."
};

export default function SellerType({ onNext, onBizNoCheck }) {
  const isMobile = useIsMobile();
  const setBizNo = useBizNoStore(state => state.setBizNo);
  const setSellerType = useBizNoStore(state => state.setSellerType);
  const tabItems = [{ title: "개인 사업자" }, { title: "법인 사업자" }];
  const [selectedTab, setSelectedTab] = useState(0);

  const [bizNo, setBizNoLocal] = useState("");
  const [bizNoStatus, setBizNoStatus] = useState(null);
  const [bizNoMessage, setBizNoMessage] = useState("");

  const handleChange = (_, newValue) => {
    setSelectedTab(newValue);
    setBizNoStatus(null);
    setBizNoMessage("");
    setSellerType(newValue === 0 ? "SOLE" : "CORPORATION");
  };

  const handleBizNoCheckClick = async () => {
    const trimmed = bizNo.trim();

    if (!trimmed) {
      setBizNoStatus("error");
      setBizNoMessage("사업자등록번호를 다시 입력해주세요.");
      return;
    }

    if (trimmed.includes("-")) {
      setBizNoStatus("error");
      setBizNoMessage("하이픈 없이 작성해주세요.");
      return;
    }

    try {
      const ok = await onBizNoCheck?.(trimmed);

      if (ok) {
        setBizNo(trimmed);
        setBizNoStatus("success");
        setBizNoMessage("데모캐스트 Prime 가입 신청이 가능합니다.");
      } else {
        setBizNoStatus("error");
        setBizNoMessage("사업자등록번호를 다시 입력해주세요.");
      }
    } catch {
      setBizNoStatus("error");
      setBizNoMessage("사업자등록번호를 다시 입력해주세요.");
    }
  };

  const isCorporate = selectedTab === 1;

  const personalRequiredDocs = [
    "사업자등록증 사본 1부(최근 1년 이내 발급분)",
    "대표자 영업 증명 서류 1부",
    "대표자 인증증명서 1부 (최근 3개월 이내 발급분)"
  ];

  const corporateRequiredDocs = [
    "사업자등록증 사본 1부(최근 1년 이내 발급분)",
    "대표자 또는 법인 명의 통장 사본 1부",
    "대표자 또는 법인 인감증명서 1부 (최근 3개월 이내 발급분)"
  ];

  const requiredDocs = isCorporate ? corporateRequiredDocs : personalRequiredDocs;

  const nextEnabled = bizNoStatus === "success";

  return (
    <Stack spacing={"40px"}>
      <Stack spacing={"23px"}>
        <Typography
          sx={theme => ({
            ...theme.typography.dashboard[4],
            fontSize: isMobile ? "1.125rem" : "1.25rem",
            color: theme.palette.etc.textBlack
          })}
        >
          판매자 유형 선택
        </Typography>

        <Box>
          <Typography
            sx={theme => ({ ...theme.typography.variable.smRegular140, color: theme.palette.etc.text8, display: "flex" })}
          >
            <Box component="span" sx={{ pr: 1 }}>
              •
            </Box>
            사업자 등록을 진행한 판매자는 등록 이력에 따라 개인 사업자 또는 법인 사업자를 선택해 주세요.
          </Typography>
        </Box>
      </Stack>

      <Stack
        sx={theme => ({
          border: `1px solid ${theme.palette.border.line3}`,
          borderRadius: "16px"
        })}
      >
        <CommonTabs
          tabItems={tabItems}
          selectedTab={selectedTab}
          onChange={handleChange}
          width="50%"
          height={isMobile ? "50px" : "70px"}
          forceFullWidth
          labelSx={(theme, { selected }) => ({
            ...theme.typography.variable.lgBold120,
            fontSize: isMobile ? "1rem" : "1.125rem",
            color: theme.palette.etc.textBlack
          })}
          tabSx={(theme, { selected }) => ({
            borderBottom: selected ? `3px solid ${theme.palette.etc.textBlack}` : "3px solid transparent"
          })}
        />

        <Stack
          spacing={"30px"}
          alignItems={"center"}
          sx={theme => ({
            py: "40px",
            px: "30px",
            border: `1px solid ${theme.palette.border.line3}`,
            borderLeft: 0,
            borderRight: 0
          })}
        >
          <Typography
            sx={theme => ({
              ...theme.typography.variable.lgRegular140,
              fontSize: isMobile ? "15px" : "1.125rem",
              textAlign: "center",
              color: theme.palette.etc.text5
            })}
          >
            {isMobile
              ? subscription.mobileLabel.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))
              : subscription.label}
          </Typography>

          <Stack alignItems={"center"} sx={{ width: "100%" }}>
            <Stack
              direction="row"
              spacing={1}
              sx={theme => ({
                width: "100%",
                maxWidth: "420px",
                alignItems: "center"
              })}
            >
              <TextField
                fullWidth
                size="small"
                value={bizNo}
                onChange={e => setBizNoLocal(e.target.value)}
                placeholder="-를 제외한 사업자등록번호 입력"
                onKeyDown={e => {
                  if (e.key === "Enter") {
                    handleBizNoCheckClick();
                  }
                }}
                sx={theme => ({
                  "& .MuiOutlinedInput-input": { fontSize: "0.875rem" },
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: theme.palette.border.line3,
                    borderRadius: isMobile ? "8px" : "auto"
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: theme.palette.border.line3
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: theme.palette.border.line3
                  }
                })}
              />

              <Button
                variant="contained"
                onClick={handleBizNoCheckClick}
                sx={theme => ({
                  bgcolor: theme.palette.etc.text7,
                  color: theme.palette.etc.textWhite,
                  borderRadius: isMobile ? "8px" : "auto",
                  minWidth: isMobile ? "66px" : "70px",
                  height: "40px",
                  fontSize: isMobile ? "0.875rem" : "auto",
                  "&:hover": { bgcolor: theme.palette.etc.text7 }
                })}
              >
                조회
              </Button>
            </Stack>

            {bizNoStatus && (
              <Typography
                sx={theme => ({
                  width: "100%",
                  maxWidth: "420px",
                  fontSize: "0.75rem",
                  mt: "6px",
                  textAlign: "left",
                  color: bizNoStatus === "error" ? theme.palette.error.main : "#2649FF"
                })}
              >
                {bizNoMessage}
              </Typography>
            )}
          </Stack>
        </Stack>

        <Stack spacing={"20px"} sx={{ py: "40px", px: "30px" }}>
          <Typography
            sx={theme => ({
              ...theme.typography.variable.defaultBold120,
              fontSize: "1rem",
              color: theme.palette.etc.textBlack
            })}
          >
            필수 제출 서류
          </Typography>

          <Box>
            {requiredDocs.map((item, idx) => (
              <Typography
                key={idx}
                mb={idx !== requiredDocs.length - 1 ? 1 : 0}
                sx={theme => ({
                  ...theme.typography.variable.xsRegular100,
                  color: theme.palette.etc.text8,
                  display: "flex"
                })}
              >
                <Box component="span" sx={{ pr: 1 }}>
                  •
                </Box>
                {item}
              </Typography>
            ))}
          </Box>
        </Stack>

        <NoticeSection addBorderTop />
      </Stack>

      <Stack alignItems={"center"}>
        <CommonButton
          onClick={nextEnabled ? onNext : undefined}
          text={"다음"}
          disabled={!nextEnabled}
          textSx={theme => ({
            ...theme.typography.variable.defaultMedium100,
            color: nextEnabled ? theme.palette.background.default : theme.palette.background.default
          })}
          maxWidth={isMobile ? 70 : 90}
          maxHeight={isMobile ? 40 : 50}
          sx={theme => ({
            bgcolor: nextEnabled ? theme.palette.brand.primary : theme.palette.gray.G22,
            py: "18px",
            cursor: nextEnabled ? "pointer" : "not-allowed",
            pointerEvents: nextEnabled ? "auto" : "none"
          })}
        />
      </Stack>
    </Stack>
  );
}
