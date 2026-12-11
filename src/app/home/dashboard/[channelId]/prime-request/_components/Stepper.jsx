import Image from "next/image";

import { Box, Stack, Typography } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

// const steps = [{ label: "판매자 유형 선택" }, { label: "약관 동의" }, { label: "가입 정보 입력" }, { label: "가입 신청 완료" }];
const steps = [
  { label: "판매자 유형 선택", mobileLabel: "판매자\n유형 선택" },
  { label: "약관 동의", mobileLabel: "약관\n동의" },
  { label: "가입 정보 입력", mobileLabel: "가입 정보\n입력" },
  { label: "가입 신청 완료", mobileLabel: "가입\n신청 완료" }
];

export default function Stepper({ activeStep = 0 }) {
  const isMobile = useIsMobile();

  return (
    <Stack direction="row" justifyContent="center" alignItems="center" spacing={4} sx={{ width: "100%" }}>
      {steps.map((step, index) => {
        const isCompleted = index < activeStep;
        const isActive = index === activeStep;

        return (
          <Stack key={index} alignItems="center" height={isMobile ? "63px" : "60px"} spacing={1.5} sx={{ flex: 1 }}>
            {/* Step Icon */}
            <Box
              sx={theme => ({
                minWidth: "30px",
                minHeight: "30px",
                borderRadius: "6px",
                bgcolor: isCompleted
                  ? theme.palette.brand.primary
                  : isActive
                    ? theme.palette.brand.primary
                    : theme.palette.gray.G12,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
                ...(index < steps.length - 1 && {
                  "&:after": {
                    content: '""',
                    position: "absolute",
                    top: "50%",
                    left: "150%",
                    transform: "translateY(-50%)",
                    width: isMobile ? "1.625rem" : "100px",
                    height: "1px",
                    backgroundColor: theme.palette.border.line3,
                    marginLeft: "12px"
                  }
                })
              })}
            >
              {isCompleted ? (
                <Image src="/dashboard/CheckMark.png" alt="Check" width={24} height={24} />
              ) : (
                <Typography
                  sx={theme => ({
                    color: isActive ? theme.palette.background.default : theme.palette.etc.text8,
                    ...theme.typography.variable.defaultMedium120,
                    lineHeight: "120%"
                  })}
                >
                  {index + 1}
                </Typography>
              )}
            </Box>

            <Typography
              sx={theme => ({
                ...theme.typography.variable.defaultMedium120,
                fontSize: isMobile ? "0.75rem" : "1rem",
                textAlign: "center",
                color: isActive ? theme.palette.brand.primary : theme.palette.etc.textBlack
              })}
            >
              {isMobile
                ? step.mobileLabel.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      <br />
                    </span>
                  ))
                : step.label}
            </Typography>
          </Stack>
        );
      })}
    </Stack>
  );
}
