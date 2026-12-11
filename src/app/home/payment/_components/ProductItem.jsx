"use client";

import Image from "next/image";

import { Accordion, AccordionDetails, AccordionSummary, Box, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { ArrowRight, ChevronDown } from "lucide-react";

import useHomeStore from "@/store/homeStore";

// productType에 따른 라벨 매핑
const productTypeLabel = {
  INDIVIDUAL: "Standard • 개인",
  CORPORATION: "Standard • 법인",
  UNIVERSITY: "University • 대학생"
};

// subscriptionType에 따른 라벨 매핑
const subscriptionTypeLabel = {
  MONTHLY: "월간 정기 구독",
  ONE_TIME: "일시불"
};

export default function ProductItem({ item, selProduct, setSelProduct }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const setProductId = useHomeStore(state => state.setProductId);

  return (
    <Box
      sx={{
        border:
          selProduct?.productId === item.productId
            ? theme.presets.createBorder(theme.palette.etc.textBlack)
            : theme.presets.createBorder(),
        padding: "20px",
        borderRadius: "20px",
        ...theme.layouts.flexColumn,
        gap: "20px",
        cursor: "pointer",
        "& .MuiAccordion-root:last-of-type": {
          borderRadius: "16px"
        }
      }}
      onClick={() => {
        setSelProduct(item);
        setProductId(item.productId);
      }}
    >
      <Box
        sx={{
          ...theme.layouts.flexContainerBetween,
          height: "60px",
          [theme.breakpoints.down("md")]: {
            height: "88px",
            alignItems: "flex-start"
          }
        }}
      >
        <Box
          sx={{
            flex: 1,
            ...theme.layouts.flexContainerBetween,
            [theme.breakpoints.down("md")]: {
              ...theme.layouts.flexColumn,
              alignItems: "flex-start",
              gap: "10px"
            }
          }}
        >
          <Stack sx={{ gap: isMobile ? "8px" : "6px" }}>
            <Typography
              sx={{
                ...theme.typography.variable.xsMedium180Caros,
                padding: "0 10px",
                backgroundColor: theme.palette.brand.primary,
                borderRadius: "6px",
                color: "#fff",
                [theme.breakpoints.down("md")]: {
                  fontSize: "11px"
                }
              }}
            >
              {productTypeLabel[item.productType] ?? "Standard • 개인"}
            </Typography>
            <Typography
              sx={{
                ...theme.typography.variable.lgBold100,
                [theme.breakpoints.down("md")]: {
                  ...theme.typography.variable.fix15Bold100
                }
              }}
            >
              {subscriptionTypeLabel[item.subscriptionType] ?? "월간 정기 구독"}
            </Typography>
          </Stack>
          <Box sx={{ ...theme.layouts.flexContainerCenter, gap: "10px", flex: 1 }}>
            <Typography
              sx={{
                ...theme.typography.variable.defaultRegular100,
                textDecoration: "line-through"
              }}
            >
              정가 {item.originalPrice.toLocaleString("ko-KR")}원
            </Typography>
            <ArrowRight strokeWidth={1.5} size={isMobile ? 20 : 24} color={theme.palette.etc.text2} />
            <Typography
              sx={{
                ...theme.typography.variable.xxxlBold100,
                [theme.breakpoints.down("md")]: {
                  ...theme.typography.variable.xlBold100
                }
              }}
            >
              {item.discountPrice.toLocaleString("ko-KR")}원
              {item.subscriptionType === "MONTHLY" && (
                <span
                  style={{
                    marginLeft: "4px",
                    ...(isMobile ? { ...theme.typography.variable.smRegular100 } : { ...theme.typography.variable.smRegular100 })
                  }}
                >
                  /월
                </span>
              )}
            </Typography>
          </Box>
        </Box>
        {item.discountPrice > 0 && (
          <Image src="/icon-hot-event.png" alt="핫 이벤트" width={isMobile ? 41 : 60} height={isMobile ? 40 : 60} />
        )}
      </Box>
      <Accordion
        disableGutters
        elevation={0}
        defaultExpanded={false}
        sx={{
          backgroundColor: theme.palette.gray.G12,
          padding: "14px 20px",
          borderRadius: "16px",
          "&::before": { display: "none" }
        }}
      >
        <AccordionSummary
          sx={{
            ...theme.typography.variable.smRegular150,
            border: "none",
            minHeight: "auto",
            margin: 0,
            padding: 0,
            "& .MuiAccordionSummary-content": {
              margin: 0,
              padding: 0,
              minHeight: "auto"
            },
            boxSizing: "border-box",
            [theme.breakpoints.down("md")]: {
              fontSize: "12px"
            }
          }}
          expandIcon={<ChevronDown strokeWidth={1.5} size={24} />}
        >
          혜택
        </AccordionSummary>
        <AccordionDetails
          sx={{
            padding: 0,
            whiteSpace: "pre-line",
            marginTop: "10px",
            color: theme.palette.etc.text5,
            ...theme.typography.variable.smRegular110,
            [theme.breakpoints.down("md")]: {
              ...theme.typography.variable.xsRegular100
            }
          }}
        >
          {item.description}
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}
