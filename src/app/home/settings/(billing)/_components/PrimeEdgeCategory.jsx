// app/home/settings/(billing)/_components/PrimeEdgeCategory.jsx
"use client";

import { useState } from "react";

import Image from "next/image";

import { Box, Collapse, Stack, Typography, useTheme } from "@mui/material";

import { ChevronDown, ChevronUp } from "lucide-react";

import useIsMobile from "@/hooks/useIsMobile";

import PrimeEdgeOrderDetail from "./PrimeEdgeOrderDetail";

export default function PrimeEdgeCategory({ config, orders = [], isLoading, onUseSuccess, onRefundSuccess }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = useState(false);

  const { category, label, icon, iconBg } = config;

  return (
    <Stack>
      <Box
        sx={{
          ...theme.layouts.flexContainerBetween,
          gap: "12px",
          padding: isMobile ? "10px 0" : "14px 20px",
          cursor: "pointer",
          borderRadius: "8px",
          "&:hover": { backgroundColor: theme.palette.gray.G12 }
        }}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <Box
          sx={{
            width: isMobile ? "28px" : "32px",
            height: isMobile ? "28px" : "32px",
            borderRadius: "6px",
            overflow: "hidden",
            position: "relative",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: iconBg
          }}
        >
          <Image src={icon} alt={label} width={isMobile ? 16 : 20} height={isMobile ? 16 : 20} />
        </Box>

        <Typography 
          sx={{ 
            ...theme.typography.variable.lgMedium100, 
            color: theme.palette.etc.text5,
            fontWeight: isMobile ? "700" : "500",
            fontSize: isMobile ? "13px" : "1.125rem",
            flex: 1 
          }}
        >
          {label}
        </Typography>

        <Box sx={{ ...theme.layouts.flexAlignCenter, gap: isMobile ? "4px" : "8px" }}>
          <Typography 
            sx={{ 
              ...theme.typography.variable.smRegular100, 
              fontSize: isMobile ? "12px" : "0.875rem",
              color: theme.palette.etc.textBlack 
            }}
          >
            상세보기
          </Typography>
          {expanded ? (
            <ChevronUp strokeWidth={1.5} size={isMobile ? 16 : 20} color={theme.palette.etc.textBlack} />
          ) : (
            <ChevronDown strokeWidth={1.5} size={isMobile ? 16 : 20} color={theme.palette.etc.textBlack} />
          )}
        </Box>
      </Box>

      <Collapse in={expanded}>
        <Stack sx={{ gap: isMobile ? "12px" : "20px", padding: isMobile ? "8px 0 16px" : "10px 0 20px" }}>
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
          ) : orders.length === 0 ? (
            <Typography 
              sx={{ 
                ...theme.typography.variable.defaultRegular100, 
                fontSize: isMobile ? "13px" : "1rem",
                color: theme.palette.etc.text8, 
                padding: isMobile ? "16px" : "20px", 
                textAlign: "center" 
              }}
            >
              구매 내역이 없습니다.
            </Typography>
          ) : (
            orders.map((order) => (
              <PrimeEdgeOrderDetail
                key={order.orderId}
                order={order}
                category={category}
                onUseSuccess={onUseSuccess}
                onRefundSuccess={onRefundSuccess}
              />
            ))
          )}
        </Stack>
      </Collapse>
    </Stack>
  );
}