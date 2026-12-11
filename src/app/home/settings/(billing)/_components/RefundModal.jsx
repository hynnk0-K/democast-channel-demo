// RefundModal.jsx

"use client";

import { useState } from "react";

import Image from "next/image";

import {
  Box,
  Button,
  Collapse,
  Dialog,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
  useTheme
} from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronDown, ChevronUp } from "lucide-react";

import useSettingsStore from "@/store/settingsStore";

// RefundModal.jsx

export default function RefundModal({ open, onClose, order, category, onSuccess }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const REFUND_REASONS = [
    { value: "NO_NEED", label: "필요성이 사라짐 (채널 운영 계획 변경, 옵션이 더 이상 필요 없음)" },
    { value: "NOT_SATISFIED", label: "기대한 효과 부족 (구독자 증가/채널 확장 효과가 기대에 미치지 못함)" },
    { value: "SERVICE_ISSUE", label: "기능·서비스 불만족 (안내와 다른 기능, 품질 불만족)" },
    { value: "CONTENT_ISSUE", label: "콘텐츠의 양이나 질이 구독료에 비해 충분하지 않습니다." },
    { value: "OTHER", label: "기타(직접입력)" }
  ];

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
    PRIME_APP_PUSH: count => `${count}건`
  };

  const [selectedReason, setSelectedReason] = useState("NO_NEED");
  const [otherReason, setOtherReason] = useState("");
  const [benefitOpen, setBenefitOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { cancelOrder } = useSettingsStore();

  const iconConfig = CATEGORY_ICON[category];
  const label = CATEGORY_LABEL[category];
  const unit =
    typeof CATEGORY_UNIT[category] === "function" ? CATEGORY_UNIT[category](order?.applyCount || 200) : CATEGORY_UNIT[category];

  const getSelectedReasonLabel = () => {
    if (selectedReason === "OTHER") {
      return otherReason || "기타(직접입력)";
    }
    const found = REFUND_REASONS.find(r => r.value === selectedReason);
    return found?.label || "";
  };

  const handleRefund = async () => {
    setIsSubmitting(true);
    try {
      const cancelReason = selectedReason === "OTHER" ? otherReason : selectedReason;

      await cancelOrder({
        orderId: order.orderId,
        cancelReason
      });

      onClose();
      onSuccess?.();
    } catch (error) {
      console.error("환불 요청 실패:", error);
      alert("환불 요청에 실패했습니다.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const CustomRadioIcon = () => (
    <Box
      sx={{
        width: 16,
        height: 16,
        borderRadius: "50%",
        border: `1.5px solid ${theme.palette.etc.text8}`,
        backgroundColor: "transparent"
      }}
    />
  );

  const CustomRadioCheckedIcon = () => (
    <Box
      sx={{
        width: 16,
        height: 16,
        borderRadius: "50%",
        backgroundColor: theme.palette.brand.primary,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <Box
        sx={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          backgroundColor: "#fff"
        }}
      />
    </Box>
  );

  if (!order || !category) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      PaperProps={{
        sx: {
          // 데스크탑: 중앙
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "20px",
          padding: "30px 20px",
          width: "600px",
          maxWidth: "600px",
          margin: 0,

          // 모바일: 하단 60px 위
          [theme.breakpoints.down("md")]: {
            top: "auto",
            bottom: 10,
            left: "50%",
            right: "auto",
            transform: "translateX(-50%)",
            width: "calc(100% - 20px)",
            maxWidth: "calc(100% - 20px)",
            maxHeight: "640px",
            borderRadius: "20px",
            padding: "20px",
            overflowY: "auto",
            // 스크롤바 숨기기
            "&::-webkit-scrollbar": {
              display: "none"
            },
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          }
        }
      }}
    >
      {/* 모바일 핸들바 */}
      {/* {isMobile && (
        <Box sx={{ display: "flex", justifyContent: "center", mb: 1.5 }}>
          <Box sx={{ width: 40, height: 4, bgcolor: "grey.300", borderRadius: 2 }} />
        </Box>
      )} */}

      <Stack sx={{ gap: isMobile ? "16px" : "10px" }}>
        {/* 헤더 */}
        <Stack sx={{ alignItems: "center", gap: "10px", p: isMobile ? "10px 20px" : "auto" }}>
          <Typography sx={{ ...theme.typography.variable.xxxlBold100, fontSize: isMobile ? "1rem" : "1.625rem" }}>
            구매하신 상품을 환불하시겠습니까?
          </Typography>
          <Box sx={{ p: "7px 10px" }}>
            <Typography
              sx={{
                ...theme.typography.variable.xlRegular100,
                color: theme.palette.brand.primary,
                fontSize: isMobile ? "0.875rem" : "1.25rem"
              }}
            >
              ⚠ 환불 요청 전 꼭 확인해주세요.
            </Typography>
          </Box>
        </Stack>

        {/* 상품 정보 + 환불 사유 */}
        <Stack p={isMobile ? "20px" : "20px"} gap="10px" sx={{ bgcolor: theme.palette.gray.G12, borderRadius: "16px" }}>
          {/* 상품 정보 카드 */}
          <Box
            sx={{
              border: theme.presets.createBorder(),
              gap: isMobile ? "12px" : "20px",
              p: isMobile ? "20px" : "20px",
              borderRadius: "16px",
              bgcolor: theme.palette.etc.textWhite,
              display: "flex",
              flexDirection: "column"
            }}
          >
            {/* 아이콘 + 상품명 + 가격 */}
            <Box sx={{ display: "flex", alignItems: "center", gap: isMobile ? "12px" : "20px" }}>
              <Box
                sx={{
                  width: isMobile ? "40px" : "50px",
                  height: isMobile ? "40px" : "50px",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: iconConfig?.bg,
                  flexShrink: 0
                }}
              >
                {iconConfig?.icon && (
                  <Image src={iconConfig.icon} alt={label} width={isMobile ? 28 : 34} height={isMobile ? 28 : 34} />
                )}
              </Box>
              <Stack direction="column" justifyContent="center" gap="4px">
                <Typography sx={{ ...theme.typography.variable.lgMedium100, fontSize: isMobile ? "14px" : "1.125rem" }}>
                  {label}
                </Typography>
                <Typography sx={{ ...theme.typography.variable.lgBold100, fontSize: isMobile ? "16px" : "1.125rem" }}>
                  {order?.discountPrice?.toLocaleString()}원
                  <span
                    style={{
                      ...theme.typography.variable.smRegular100,
                      color: theme.palette.etc.text8,
                      fontSize: isMobile ? "12px" : "14px"
                    }}
                  >
                    /{unit}
                  </span>
                </Typography>
              </Stack>
            </Box>

            {/* 혜택 펼치기 */}
            <Box
              sx={{
                bgcolor: theme.palette.gray.G12,
                borderRadius: "10px",
                padding: isMobile ? "10px 12px" : "12px 16px",
                cursor: "pointer"
              }}
              onClick={() => setBenefitOpen(prev => !prev)}
            >
              <Box sx={{ ...theme.layouts.flexContainerBetween }}>
                <Typography sx={{ ...theme.typography.variable.smRegular100, fontSize: isMobile ? "13px" : "14px" }}>
                  혜택
                </Typography>
                {benefitOpen ? (
                  <ChevronUp strokeWidth={1.5} size={16} color={theme.palette.etc.text8} />
                ) : (
                  <ChevronDown strokeWidth={1.5} size={16} color={theme.palette.etc.text8} />
                )}
              </Box>
              <Collapse in={benefitOpen}>
                <Box sx={{ mt: "8px" }}>
                  <Typography
                    sx={{
                      ...theme.typography.variable.smRegular100,
                      fontSize: isMobile ? "12px" : "14px",
                      color: theme.palette.etc.text8
                    }}
                  >
                    • {order?.description}
                  </Typography>
                </Box>
              </Collapse>
            </Box>
          </Box>

          {/* 환불 사유 */}
          <Stack
            sx={{
              gap: isMobile ? "10px" : "12px",
              p: isMobile ? "10px" : "10px 20px",
              border: theme.presets.createBorder(),
              borderRadius: "16px",
              bgcolor: theme.palette.etc.textWhite
            }}
          >
            <Stack py="8px" sx={{ borderBottom: theme.presets.createBorder() }}>
              <Typography sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "0.875rem" : "1rem" }}>
                환불 사유
              </Typography>
            </Stack>

            <RadioGroup
              value={selectedReason}
              sx={{ gap: isMobile ? "6px" : "10px" }}
              onChange={e => setSelectedReason(e.target.value)}
            >
              {REFUND_REASONS.map(reason => (
                <FormControlLabel
                  key={reason.value}
                  value={reason.value}
                  sx={{
                    marginLeft: 0,
                    marginRight: 0,
                    py: isMobile ? "6px" : "6px",
                    gap: "8px",
                    alignItems: "center",
                    "& .MuiFormControlLabel-label": {
                      marginLeft: 0,
                      flex: 1
                    }
                  }}
                  control={
                    <Radio icon={<CustomRadioIcon />} checkedIcon={<CustomRadioCheckedIcon />} sx={{ padding: 0, mt: "2px" }} />
                  }
                  label={
                    reason.value === "OTHER" ? (
                      <TextField
                        placeholder={"기타(직접입력)"}
                        value={otherReason}
                        onChange={e => setOtherReason(e.target.value)}
                        onClick={() => setSelectedReason("OTHER")}
                        multiline={isMobile ? true : selectedReason === "OTHER"}
                        minRows={isMobile ? 4 : 1}
                        maxRows={isMobile ? 4 : 3}
                        sx={{
                          width: "100%",
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "8px",
                            bgcolor: theme.palette.gray.G12,
                            alignItems: isMobile ? "flex-start" : "center",
                            "& fieldset": { border: "none" },
                            "&:hover fieldset": { border: "none" },
                            "&.Mui-focused fieldset": { border: "none" },
                            padding: isMobile ? "10px 12px" : "0px 12px",
                            minHeight: isMobile ? "auto" : "40px"
                          },
                          "& .MuiInputBase-input": {
                            ...theme.typography.variable.defaultMedium120,
                            fontSize: isMobile ? "0.75rem" : "1rem",
                            padding: "0 !important",
                            color: theme.palette.etc.text5,
                            "&::placeholder": {
                              color: theme.palette.etc.text8,
                              opacity: 1
                            }
                          }
                        }}
                      />
                    ) : (
                      <Typography
                        sx={{
                          ...theme.typography.variable.defaultMedium120,
                          fontSize: isMobile ? "0.75rem" : "1rem",
                          wordBreak: "keep-all"
                        }}
                      >
                        {reason.label}
                      </Typography>
                    )
                  }
                />
              ))}
            </RadioGroup>
          </Stack>

          {/* 유의사항 - 데스크탑 */}
          {!isMobile && (
            <Stack px="10px">
              <Typography sx={{ ...theme.typography.variable.xsRegular130, color: theme.palette.etc.text8 }}>
                • 선택하신 사유는 "{getSelectedReasonLabel()}"입니다.
                <br />
                불편하셨던 점을 간단히 남겨주시면, 서비스 개선에 적극 반영하겠습니다.
                <br />
                환불 요청 시 상품 종류에 따라 환불 기간이 달라질 수 있습니다.
              </Typography>
            </Stack>
          )}
        </Stack>

        {/* 버튼 */}
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <Button
            variant="outlined"
            sx={{
              ...theme.typography.variable.defaultMedium100,
              fontSize: isMobile ? "0.75rem" : "1rem",
              padding: isMobile ? "12px" : "16px",
              height: isMobile ? "44px" : "auto",
              borderRadius: "8px",
              border: `1px solid ${theme.palette.etc.text5}`,
              color: theme.palette.etc.text5
              // "&:hover": {
              //   border: theme.presets.createBorder(),
              //   backgroundColor: theme.palette.gray.G12
              // }
            }}
            onClick={onClose}
          >
            취소
          </Button>
          <Button
            variant="contained"
            sx={{
              ...theme.typography.variable.defaultMedium100,
              fontSize: isMobile ? "0.75rem" : "1rem",
              padding: isMobile ? "12px" : "16px",
              height: isMobile ? "44px" : "auto",
              borderRadius: "8px",
              backgroundColor: theme.palette.brand.primary,
              color: "#fff",
              "&:hover": { backgroundColor: theme.palette.brand.primary },
              "&.Mui-disabled": {
                backgroundColor: theme.palette.gray.G20,
                color: theme.palette.etc.text8
              }
            }}
            onClick={handleRefund}
            disabled={isSubmitting || (selectedReason === "OTHER" && !otherReason.trim())}
          >
            {isSubmitting ? "처리 중..." : "환불하기"}
          </Button>
        </Box>

        {/* 유의사항 - 모바일 (버튼 아래) */}
        {isMobile && (
          <Stack>
            <Typography
              sx={{
                ...theme.typography.variable.xsRegular130,
                fontSize: "11px",
                color: theme.palette.etc.text8,
                lineHeight: 1.5
              }}
            >
              • 선택하신 사유는 **"{getSelectedReasonLabel()}"**입니다.
              <br />
              불편하셨던 점을 간단히 남겨주시면, 서비스 개선에 적극 반영하겠습니다.
              <br />
              환불 요청 시 상품 종류에 따라 환불 기간이 달라질 수 있습니다.
            </Typography>
          </Stack>
        )}
      </Stack>
    </Dialog>
  );
}
