import { useState } from "react";

import { Box, Stack, Typography } from "@mui/material";

import { CommonButton } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";

import theme from "../../../../theme/theme";

const TERMS_URL = "https://provision.demotv.example.com/Operation/Policy/TermsOfService";
const PRIVACY_URL = "https://provision.demotv.example.com/Operation/Policy/PrivacyPolicy";

function getViewMoreUrl(title) {
  if (title.startsWith("개인정보")) return PRIVACY_URL;
  return TERMS_URL;
}

export default function AgreementSection({
  keyName,
  title,
  content,
  required = false,
  agreed = false,
  onAgreeChange,
  forceChecked,
  onForceCheck
}) {
  const isMobile = useIsMobile();
  const [hasViewedDetail, setHasViewedDetail] = useState(false);

  const handleViewMore = () => {
    const url = getViewMoreUrl(title);
    window.open(url, "_blank", "noopener,noreferrer");

    setHasViewedDetail(true);

    // 실제 동의 처리
    onAgreeChange?.(true);

    // UI 강제 체크
    onForceCheck?.();
  };

  const handleAgreeClick = checked => {
    onAgreeChange?.(checked);
    if (checked) onForceCheck?.();
  };

  return (
    <Stack spacing={"20px"}>
      <Stack
        sx={theme => ({
          border: `1px solid ${theme.palette.border.line3}`,
          borderRadius: "4px"
        })}
      >
        {/* 제목 */}
        <Box sx={{ height: "100%", maxHeight: "60px", py: "18px", px: "20px" }}>
          <Typography
            sx={theme => ({
              ...theme.typography.variable.defaultMedium150,
              fontSize: isMobile ? "0.875rem" : "1rem",
              color: theme.palette.etc.text5
            })}
          >
            {title}
          </Typography>
        </Box>

        {/* 내용 */}
        <Stack p={"12px"}>
          <Stack
            p={"20px"}
            sx={{
              maxHeight: "179px",
              overflowY: "auto",
              backgroundColor: theme.palette.gray.G12,
              borderRadius: "4px"
            }}
          >
            {content.split("\n").map((line, idx) => (
              <Typography
                key={idx}
                sx={theme => ({
                  whiteSpace: "pre-wrap",
                  mb: 1,
                  ...theme.typography.variable.smMedium150,
                  fontSize: isMobile ? "13px" : "0.875rem",
                  color: theme.palette.etc.text5
                })}
              >
                {line}
              </Typography>
            ))}
          </Stack>
        </Stack>
      </Stack>

      {/* 버튼 영역 */}
      <Stack direction="row" spacing="10px" justifyContent={isMobile ? "center" : "flex-end"}>
        {/* 전문보기 */}
        <CommonButton
          text="전문보기"
          onClick={handleViewMore}
          textSx={theme => ({
            ...theme.typography.dashboard[1],
            color: hasViewedDetail ? theme.palette.background.default : theme.palette.etc.text8
          })}
          sx={theme => ({
            border: "1px solid hsla(0, 2%, 90%, 1)",
            py: 1.26,
            backgroundColor: hasViewedDetail ? theme.palette.etc.text8 : "transparent"
          })}
          maxWidth="110px"
          maxHeight="36px"
        />

        {/* 읽고 동의합니다 */}
        <CommonButton
          text="읽고 동의합니다"
          showCheck
          checked={agreed}
          forceChecked={forceChecked}
          onClick={handleAgreeClick}
          textSx={theme => ({
            ...theme.typography.dashboard[1],
            color: theme.palette.etc.text8
          })}
          sx={{
            border: "1px solid hsla(0, 2%, 90%, 1)",
            py: 1,
            backgroundColor: "transparent"
          }}
          maxWidth="150px"
          maxHeight="36px"
        />
      </Stack>
    </Stack>
  );
}
