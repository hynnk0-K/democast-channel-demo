// app/home/settings/(billing)/_components/PrimeEdgeOrderDetail.jsx
"use client";

import { useState } from "react";

import Image from "next/image";

import { Box, Button, Collapse, Stack, Typography, useTheme } from "@mui/material";

import dayjs from "dayjs";
import { ChevronDown, ChevronUp } from "lucide-react";

import useIsMobile from "@/hooks/useIsMobile";

import RefundModal from "./RefundModal";
import UseProductModal from "./UseProductModal";

export default function PrimeEdgeOrderDetail({ order, category, onUseSuccess, onRefundSuccess }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const CATEGORY_ICON = {
    PRIME_SUBSCRIBE: { icon: "/icon-prime-subscribe.svg", bg: theme.palette.accent.color4 },
    PRIME_CHANNEL: { icon: "/icon-prime-channel.svg", bg: theme.palette.accent.color6 },
    PRIME_APP_PUSH: { icon: "/icon-prime-push.svg", bg: theme.palette.accent.color5 }
  };

  const CATEGORY_LABEL = {
    PRIME_SUBSCRIBE: "구독자 수",
    PRIME_CHANNEL: "채널 추가",
    PRIME_APP_PUSH: "푸시 알림"
  };

  const CATEGORY_UNIT = {
    PRIME_SUBSCRIBE: "1회권",
    PRIME_CHANNEL: "1회",
    PRIME_APP_PUSH: (count) => `${count}건`
  };

  const [benefitOpen, setBenefitOpen] = useState(false);
  const [refundModalOpen, setRefundModalOpen] = useState(false);
  const [useModalOpen, setUseModalOpen] = useState(false);

  const iconConfig = CATEGORY_ICON[category];
  const label = CATEGORY_LABEL[category];
  const unit =
    typeof CATEGORY_UNIT[category] === "function"
      ? CATEGORY_UNIT[category](order.applyCount || 200)
      : CATEGORY_UNIT[category];

  const isUsed = order.useYn === "Y";
  const isCancelled = order.cancelYn === "Y";

  return (
    <Stack 
      sx={{ 
        padding: isMobile ? "0 8px" : "0 30px", 
        gap: isMobile ? "16px" : "20px", 
        backgroundColor: theme.palette.background.default 
      }}
    >
      {/* 주문정보 */}
      <Stack sx={{ gap: isMobile ? "12px" : "20px" }}>
        <Stack sx={{ borderBottom: theme.presets.createBorder(), py: isMobile ? "8px" : "10px" }}>
          <Typography sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "13px" : "1rem" }}>
            주문정보
          </Typography>
        </Stack>
        <Box sx={{ backgroundColor: theme.palette.gray.G12, borderRadius: "8px", padding: isMobile ? "10px 12px" : "10px 20px" }}>
          <Stack sx={{ gap: isMobile ? "8px" : "10px" }}>
            <InfoRow label="주문 상품" value={`Prime Edge - ${label}`} theme={theme} isMobile={isMobile} />
            <InfoRow label="주문 일시" value={dayjs(order.orderAt).format("YYYY-MM-DD HH:mm:ss")} theme={theme} isMobile={isMobile} />
            <InfoRow label="주문자" value={order.displayName} theme={theme} isMobile={isMobile} />
            <InfoRow label="주문처리상태" value={isCancelled ? "환불완료" : "결제완료"} theme={theme} isMobile={isMobile} />
          </Stack>
        </Box>
      </Stack>

      {/* 주문 상품 */}
      <Stack sx={{ gap: isMobile ? "12px" : "20px" }}>
        <Stack sx={{ borderBottom: theme.presets.createBorder(), py: isMobile ? "8px" : "10px" }}>
          <Typography sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "13px" : "1rem", display: isMobile ? "flex" : "inline-block", alignItems: "center", justifyContent: "space-between" }}>
            주문 상품{" "}
            <span 
              style={{ 
                ...theme.typography.variable.xsRegular100, 
                fontSize: isMobile ? "11px" : "0.75rem",
                color: theme.palette.etc.text8 
              }}
            >
              (총 {order.orderQty}개/{order.orderAmt?.toLocaleString()}원)
            </span>
          </Typography>
        </Stack>

        <Box 
          sx={{ 
            ...theme.layouts.flexContainerBetween, 
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? "12px" : "20px", 
            alignItems: isMobile ? "stretch" : "center" 
          }}
        >
          <Box sx={{ ...theme.layouts.flexAlignCenter, gap: isMobile ? "12px" : "20px" }}>
            <Box
              sx={{
                width: isMobile ? "40px" : "48px",
                height: isMobile ? "40px" : "48px",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: iconConfig.bg,
                flexShrink: 0
              }}
            >
              <Image src={iconConfig.icon} alt={label} width={isMobile ? 20 : 24} height={isMobile ? 20 : 24} />
            </Box>
            <Stack direction="column" justifyContent="space-between" gap={isMobile ? "4px" : "8px"}>
              <Typography sx={{ ...theme.typography.variable.lgMedium100, fontSize: isMobile ? "13px" : "1.125rem" }}>
                {label}
              </Typography>
              <Typography sx={{ ...theme.typography.variable.lgBold100, fontSize: isMobile ? "14px" : "1.125rem" }}>
                {order.discountPrice?.toLocaleString()}원
                <span 
                  style={{ 
                    ...theme.typography.variable.smRegular100, 
                    fontSize: isMobile ? "11px" : "0.875rem",
                    color: theme.palette.etc.text8 
                  }}
                >
                  /{unit}
                </span>
              </Typography>
            </Stack>
          </Box>

          <Box
            sx={{
              bgcolor: theme.palette.gray.G12,
              borderRadius: "10px",
              padding: isMobile ? "10px 12px" : "12px 16px",
              minWidth: isMobile ? "auto" : "264px",
              cursor: "pointer"
            }}
            onClick={() => setBenefitOpen((prev) => !prev)}
          >
            <Box sx={{ ...theme.layouts.flexContainerBetween }}>
              <Typography sx={{ ...theme.typography.variable.smRegular100, fontSize: isMobile ? "12px" : "0.875rem" }}>
                혜택
              </Typography>
              {benefitOpen ? (
                <ChevronUp strokeWidth={1.5} size={isMobile ? 14 : 16} color={theme.palette.etc.text8} />
              ) : (
                <ChevronDown strokeWidth={1.5} size={isMobile ? 14 : 16} color={theme.palette.etc.text8} />
              )}
            </Box>
            <Collapse in={benefitOpen}>
              <Box sx={{ mt: isMobile ? "12px" : "20px" }}>
                <Typography 
                  sx={{ 
                    ...theme.typography.variable.smRegular100, 
                    fontSize: isMobile ? "11px" : "0.875rem",
                    color: theme.palette.etc.text8, 
                    marginTop: "8px" 
                  }}
                >
                  • {order.description}
                </Typography>
              </Box>
            </Collapse>
          </Box>
        </Box>
      </Stack>

      {/* 결제 정보 */}
      <Stack sx={{ gap: isMobile ? "12px" : "20px" }}>
        <Stack sx={{ borderBottom: theme.presets.createBorder(), py: isMobile ? "8px" : "10px" }}>
          <Typography sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "13px" : "1rem" }}>
            결제 정보
          </Typography>
        </Stack>
        <Box sx={{ backgroundColor: theme.palette.gray.G12, borderRadius: "8px", padding: isMobile ? "12px" : "16px 20px" }}>
          <Stack sx={{ gap: isMobile ? "12px" : "20px" }}>
            <Stack direction="row" alignItems="flex-start" gap={isMobile ? "20px" : "50px"}>
              <Typography 
                sx={{ 
                  ...theme.typography.variable.smRegular100, 
                  fontSize: isMobile ? "11px" : "0.875rem",
                  color: theme.palette.etc.text8 
                }}
              >
                • 결제수단
              </Typography>
              <Stack gap={isMobile ? "4px" : "6px"}>
                <Typography sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "12px" : "1rem" }}>
                  {order.payMethod || "카드결제"}
                </Typography>
                <Typography 
                  sx={{ 
                    ...theme.typography.variable.smRegular100, 
                    fontSize: isMobile ? "11px" : "0.875rem",
                    color: theme.palette.etc.text8 
                  }}
                >
                  {order.cardCompany || "신한"} {order.cardNumber || "1234 **** **** ****"}
                </Typography>
              </Stack>
            </Stack>
            <Box sx={{ ...theme.layouts.flexContainerBetween }}>
              <Typography 
                sx={{ 
                  ...theme.typography.variable.smRegular100, 
                  fontSize: isMobile ? "11px" : "0.875rem",
                  color: theme.palette.brand.primary 
                }}
              >
                • 총 결제금액
              </Typography>
              <Typography 
                sx={{ 
                  ...theme.typography.variable.defaultBold100, 
                  fontSize: isMobile ? "13px" : "1rem",
                  color: theme.palette.brand.primary 
                }}
              >
                {order.payAmount?.toLocaleString()}원
              </Typography>
            </Box>
            {!isMobile &&
              <Typography 
              sx={{ 
                ...theme.typography.variable.xsRegular100, 
                fontSize: isMobile ? "10px" : "0.75rem",
                color: theme.palette.etc.text8 
              }}
              >
                • 무이자 적용 여부는 카드사로 문의하시면 정확하게 확인할 수 있습니다.
              </Typography>
            }
          </Stack>
        </Box>
      </Stack>

      {/* 버튼 영역 */}
      {!isCancelled && (
        <Box 
          sx={{ 
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px"
          }}
        >
          <Button
            sx={{
              ...theme.typography.variable.smMedium100,
              fontSize: isMobile ? "12px" : "0.875rem",
              padding: isMobile ? "14px 16px" : "10px 16px",
              borderRadius: isMobile ? "8px" : "6px",
              color: "#fff",
              backgroundColor: theme.palette.etc.text11,
              width: isMobile ? "80px" : "auto"
            }}
            onClick={() => setRefundModalOpen(true)}
            disabled={isUsed}
          >
            환불하기
          </Button>
          <Button
            variant="contained"
            sx={{
              ...theme.typography.variable.smMedium100,
              fontSize: isMobile ? "12px" : "0.875rem",
              padding: isMobile ? "12px 16px" : "10px 16px",
              borderRadius: isMobile ? "8px" : "6px",
              backgroundColor: theme.palette.brand.primary,
              color: "#fff",
              width: isMobile ? "80px" : "auto",
              "&:hover": { backgroundColor: theme.palette.brand.primaryDark }
            }}
            onClick={() => setUseModalOpen(true)}
            disabled={isUsed}
          >
            사용하기
          </Button>
        </Box>
      )}

      {/* 모달 */}
      <RefundModal
        open={refundModalOpen}
        onClose={() => setRefundModalOpen(false)}
        order={order}
        category={category}
        onSuccess={onRefundSuccess}
      />
      <UseProductModal
        open={useModalOpen}
        onClose={() => setUseModalOpen(false)}
        order={order}
        category={category}
        onSuccess={onUseSuccess}
      />
    </Stack>
  );
}

function InfoRow({ label, value, theme, isMobile }) {
  return (
    <Box sx={{ ...theme.layouts.flexAlignCenter, gap: isMobile ? "12px" : "20px" }}>
      <Typography 
        sx={{ 
          ...theme.typography.variable.smRegular100, 
          fontSize: isMobile ? "11px" : "0.875rem",
          color: theme.palette.etc.text8, 
          minWidth: isMobile ? "70px" : "80px" 
        }}
      >
        • {label}
      </Typography>
      {typeof value === "string" ? (
        <Typography sx={{ ...theme.typography.variable.smRegular100, fontSize: isMobile ? "11px" : "0.875rem" }}>
          {value}
        </Typography>
      ) : (
        value
      )}
    </Box>
  );
}