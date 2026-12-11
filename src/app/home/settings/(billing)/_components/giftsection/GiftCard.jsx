"use client";

import { Box, Stack, Typography, useTheme } from "@mui/material";
import dayjs from "dayjs";

import { BenefitAccordion, GiftIcon, UsedStamp } from "../giftsection";
import useIsMobile from "@/hooks/useIsMobile";

const GiftCard = ({ gift, onClick, used = false }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  // 구독 타입에 따른 라벨
  const getSubscriptionLabel = (type) => {
    switch (type) {
      case "MONTHLY":
        return "월간 정기 구독";
      case "ONE_TIME":
        return "한 달 구독";
      default:
        return "한 달 구독";
    }
  };

  // 가격 포맷
  const formatPrice = (price) => {
    return price?.toLocaleString() || 0;
  };

  // 혜택 목록
  const benefits = gift.description
    ? gift.description.split("\n").filter((line) => line.trim())
    : [
        // "OnAir 채널의 유료 콘텐츠 무제한 열람",
        // "유료 콘텐츠 업데이트 알림 제공",
        // "채널 운영자와의 1:1 메시지 (단, 채널운영자 사정으로 메시지 기능이 비활성화 될 수 있습니다.)",
        // "데모캐스트TV (demotv.example.com)사이트에서 서비스되는 OnAir 콘텐츠 동시 무제한 열람 가능"
      ];

  return (
    <Box sx={{ mb: "20px" }}>
      <Box
        sx={{
          border: theme.presets.createBorder(),
          borderRadius: isMobile ? "16px" : "10px",
          padding: isMobile ? "10px" : "20px",
          position: "relative",
          cursor: onClick ? "pointer" : "default",
          transition: "all 0.15s ease",
          "&:hover": onClick
            ? {
                border: `1px solid ${theme.palette.etc.textBlack}`,
                boxShadow: `0px 0px 10px 0px ${theme.palette.border.line3}`
              }
            : {}
        }}
        onClick={onClick}
      >
        {used && <UsedStamp />}
        <Box sx={{gap: "20px"}}>
          <Box sx={{ display: "flex", gap: "20px", alignItems: "center", mb: "20px" }}>
            <GiftIcon used={used} size="xsmall" />
            <Stack sx={{ flex: 1, gap: "8px" }}>
              <Typography sx={{ ...theme.typography.variable.lgBold100, fontSize: isMobile ? "0.875rem" : "1.125rem", color: theme.palette.etc.textBlack }}>
                {getSubscriptionLabel(gift.subscriptionType)}
              </Typography>
              <Typography sx={{ ...theme.typography.variable.lgBold100, fontSize: isMobile ? "0.875rem" : "1.125rem", color: theme.palette.etc.textBlack }}>
                {formatPrice(gift.discountPrice || gift.originalPrice)}원
                <span style={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text5 }}>
                  /{gift.subscriptionType === "MONTHLY" ? "1개월" : "1회"}
                </span>
              </Typography>
            </Stack>
          </Box>
          <BenefitAccordion benefits={benefits} />
        </Box>
      </Box>
      <Box sx={{ py: "10px", px: "20px", display: "flex", flexDirection: isMobile ? "column-reverse" :  "column", gap: isMobile ? "4px" : "10px", alignItems: isMobile ? "flex-end" : "flex-start" }}>
        <Typography sx={{ ...theme.typography.variable.smBold100, fontSize: isMobile ? "0.75rem" : "0.875rem", color: theme.palette.etc.textBlack }}>
          from, {gift.userDisplayName || "필명"}
        </Typography>
        <Typography sx={{ ...theme.typography.variable.smRegular100, fontSize: isMobile ? "0.75rem" : "0.875rem", color: theme.palette.etc.text8 }}>
          {gift.orderAt ? dayjs(gift.orderAt).format("YYYY-MM-DD HH:mm:ss") : ""}
        </Typography>
      </Box>
    </Box>
  );
};

export default GiftCard;