// app/home/settings/(billing)/_components/PrimeEdgeSection.jsx
"use client";

import { useEffect, useState } from "react";

import { Accordion, AccordionDetails, AccordionSummary, Box, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronDown } from "lucide-react";

import useSettingsStore from "@/store/settingsStore";

import PrimeEdgeCategory from "./PrimeEdgeCategory";

// app/home/settings/(billing)/_components/PrimeEdgeSection.jsx

export default function PrimeEdgeSection({ onUseSuccess, onRefundSuccess }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const CATEGORY_CONFIG = [
    {
      category: "PRIME_SUBSCRIBE",
      label: "Prime Edge - 구독자 수",
      icon: "/icon-prime-subscribe.svg",
      iconBg: theme.palette.accent.color4
    },
    {
      category: "PRIME_CHANNEL",
      label: "Prime Edge - 채널 추가",
      icon: "/icon-prime-channel.svg",
      iconBg: theme.palette.accent.color6
    },
    {
      category: "PRIME_APP_PUSH",
      label: "Prime Edge - 푸시 알림",
      icon: "/icon-prime-push.svg",
      iconBg: theme.palette.accent.color5
    }
  ];

  const [expanded, setExpanded] = useState(false);
  const { primeSubscribeOrders, primeChannelOrders, primeAppPushOrders, fetchAllPrimeOrders, isLoading } = useSettingsStore();

  useEffect(() => {
    if (expanded) {
      fetchAllPrimeOrders();
    }
  }, [expanded]);

  const getOrdersByCategory = category => {
    switch (category) {
      case "PRIME_SUBSCRIBE":
        return primeSubscribeOrders;
      case "PRIME_CHANNEL":
        return primeChannelOrders;
      case "PRIME_APP_PUSH":
        return primeAppPushOrders;
      default:
        return [];
    }
  };

  // 전체 주문 개수 계산
  const totalOrderCount = primeSubscribeOrders.length + primeChannelOrders.length + primeAppPushOrders.length;

  return (
    <Accordion
      disableGutters
      elevation={0}
      expanded={expanded}
      onChange={(_, isExpanded) => setExpanded(isExpanded)}
      sx={{ "&::before": { display: "none" } }}
    >
      <AccordionSummary
        sx={{
          ...theme.typography.variable.lgBold100,
          fontSize: isMobile ? "0.875rem" : "1.125rem",
          borderBottom: theme.presets.createBorder(),
          padding: isMobile ? "16px 0" : "26px 0",
          minHeight: "auto",
          margin: 0,
          backgroundColor: "transparent",
          "& .MuiAccordionSummary-content": { margin: 0, padding: 0, minHeight: "auto" },
          boxSizing: "border-box"
        }}
        expandIcon={<ChevronDown strokeWidth={1.5} size={isMobile ? 20 : 24} color={theme.palette.etc.textBlack} />}
      >
        Prime Edge 상품 구매/결제내역
      </AccordionSummary>
      <AccordionDetails sx={{ padding: isMobile ? "12px 0" : "0 0" }}>
        {isLoading ? (
          <Typography
            sx={{
              ...theme.typography.variable.defaultRegular100,
              fontSize: isMobile ? "13px" : "1rem",
              color: theme.palette.etc.text8,
              padding: isMobile ? "16px" : "20px",
              textAlign: "center"
            }}
          >
            로딩 중...
          </Typography>
        ) : totalOrderCount === 0 ? (
          <Box
            sx={{
              padding: isMobile ? "16px auto" : "20px auto",
              borderRadius: "10px",
              bgColor: theme.palette.gray.G12
            }}
          >
            <Typography
              sx={{
                ...theme.typography.variable.defaultRegular100,
                fontSize: isMobile ? "12px" : "0.875rem",
                color: theme.palette.etc.text5,
                textAlign: "center"
              }}
            >
              상품 구매/결제내역이 없습니다.
            </Typography>
          </Box>
        ) : (
          <Stack sx={{ gap: "0" }}>
            {CATEGORY_CONFIG.map(config => {
              const orders = getOrdersByCategory(config.category);
              if (orders.length === 0) return null;
              return (
                <PrimeEdgeCategory
                  key={config.category}
                  config={config}
                  orders={orders}
                  isLoading={isLoading}
                  onUseSuccess={onUseSuccess}
                  onRefundSuccess={onRefundSuccess}
                />
              );
            })}
          </Stack>
        )}
      </AccordionDetails>
    </Accordion>
  );
}
