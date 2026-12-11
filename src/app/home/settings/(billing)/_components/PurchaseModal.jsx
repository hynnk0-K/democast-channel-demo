// app/home/settings/(billing)/_components/PurchaseModal.jsx
"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import {
  Box,
  Button,
  Checkbox,
  Collapse,
  FormControlLabel,
  IconButton,
  Modal,
  Stack,
  Tab,
  Tabs,
  Typography,
  useTheme
} from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { loadTossPayments } from "@tosspayments/tosspayments-sdk";
import { ChevronDown, ChevronUp, Minus, Plus, X } from "lucide-react";

import useSettingsStore from "@/store/settingsStore";
import useSnackbarStore from "@/store/snackbarStore";

import ConfirmModal from "./ConfirmModal";

// app/home/settings/(billing)/_components/PurchaseModal.jsx

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY;

const TABS = [
  { value: "PRIME_SUBSCRIBE", label: "구독자 수" },
  { value: "PRIME_CHANNEL", label: "채널 추가" },
  { value: "PRIME_APP_PUSH", label: "푸시 알림" }
];

export default function PurchaseModal({ open, onClose }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const CATEGORY_ICON = {
    PRIME_SUBSCRIBE: { icon: "/icon-prime-subscribe.svg", bg: theme.palette.accent.color4 },
    PRIME_CHANNEL: { icon: "/icon-prime-channel.svg", bg: theme.palette.accent.color6 },
    PRIME_APP_PUSH: { icon: "/icon-prime-push.svg", bg: theme.palette.accent.color5 }
  };

  const [activeTab, setActiveTab] = useState("PRIME_SUBSCRIBE");
  const [quantity, setQuantity] = useState(1);
  const [benefitOpen, setBenefitOpen] = useState(false);
  const [step, setStep] = useState(1); // 1: 상품선택, 2: 구매정보확인, 3: 결제내역
  const [agreeChecked, setAgreeChecked] = useState(false);
  const [priceDetailOpen, setPriceDetailOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [minQtyWarning, setMinQtyWarning] = useState(false);

  const { primeProducts, fetchPrimeProducts, createPreorder, confirmOrder, fetchCustomerKey, fetchAllPrimeOrders } =
    useSettingsStore();

  // 상품 목록 조회
  useEffect(() => {
    if (open) {
      fetchPrimeProducts();
      resetState();
    }
  }, [open]);

  const resetState = () => {
    setActiveTab("PRIME_SUBSCRIBE");
    setQuantity(1);
    setBenefitOpen(false);
    setStep(1);
    setAgreeChecked(false);
    setPriceDetailOpen(false);
    setMinQtyWarning(false);
  };

  // 현재 선택된 상품
  const currentProduct = primeProducts?.find(p => p.productCategory === activeTab);

  const iconConfig = CATEGORY_ICON[activeTab];

  // 상품명 표시
  const getProductName = () => {
    switch (activeTab) {
      case "PRIME_SUBSCRIBE":
        return `구독자 수 (+${currentProduct?.applyCount || 50})`;
      case "PRIME_CHANNEL":
        return "채널 추가";
      case "PRIME_APP_PUSH":
        return "푸시 알림";
      default:
        return "";
    }
  };

  // 단위 표시
  const getUnit = () => {
    switch (activeTab) {
      case "PRIME_SUBSCRIBE":
        return "1회권";
      case "PRIME_CHANNEL":
        return "1회";
      case "PRIME_APP_PUSH":
        return `${currentProduct?.applyCount || 200}건`;
      default:
        return "";
    }
  };

  // 혜택 텍스트
  const getBenefits = () => {
    const benefits = [currentProduct?.description || ""];
    if (activeTab === "PRIME_SUBSCRIBE") {
      benefits.push("중복 결제 가능");
    }
    return benefits.filter(Boolean);
  };

  // 총 금액
  const totalPrice = (currentProduct?.discountPrice || 0) * quantity;

  // 수량 변경
  const handleQuantityChange = delta => {
    const newQty = quantity + delta;
    if (newQty < 1) {
      setMinQtyWarning(true);
      return;
    }
    setMinQtyWarning(false);
    setQuantity(newQty);
  };

  // 탭 변경
  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
    setQuantity(1);
    setBenefitOpen(false);
    setStep(1);
    setMinQtyWarning(false);
  };

  // 선택하기 버튼
  const handleSelect = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  // 결제하기 버튼
  const handlePayment = async () => {
    if (!agreeChecked) {
      useSnackbarStore.getState().showSnackbar("주문내용 및 결제조건을 확인해주세요.");
      return;
    }

    setIsSubmitting(true);
    try {
      // 1. 사전 주문 등록
      const preorder = await createPreorder({
        productId: currentProduct.productId,
        orderQty: quantity
      });

      // 2. 고객 키 조회
      const customerKey = await fetchCustomerKey();
      if (!customerKey) {
        throw new Error("고객 키 조회 실패");
      }

      // 3. 토스 결제 SDK 호출
      const tossPayments = await loadTossPayments(clientKey);
      const payment = tossPayments.payment({ customerKey });

      // 일반 결제 요청 (카드)
      await payment.requestPayment({
        method: "CARD",
        amount: {
          value: preorder.orderAmt,
          currency: "KRW"
        },
        orderId: preorder.orderId,
        orderName: `Prime Edge - ${getProductName()}`,
        successUrl: `${window.location.origin}/home/settings?payment=success`,
        failUrl: `${window.location.origin}/home/settings?payment=fail`
      });
    } catch (error) {
      console.error("결제 처리 실패:", error);
      useSnackbarStore.getState().showSnackbar("결제 처리에 실패했습니다.");
      setIsSubmitting(false);
    }
  };

  // 결제 완료 후
  const handleConfirmClose = () => {
    setConfirmOpen(false);
    onClose();
    fetchAllPrimeOrders();
  };

  // 모달 닫기
  const handleClose = () => {
    resetState();
    onClose();
  };

  return (
    <>
      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: "absolute",
            backgroundColor: theme.palette.etc.textWhite,
            zIndex: 110,
            overflow: "hidden",

            // 데스크탑: 상단 고정, 아래로만 확장
            top: "94px",
            left: "50%",
            transform: "translateX(-50%)",
            borderRadius: "16px",
            maxWidth: "600px",
            width: "100%",
            maxHeight: "calc(100vh - 100px)",
            overflowY: "auto",
            p: "20px",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none"
            },

            // 모바일
            [theme.breakpoints.down("md")]: {
              top: "auto",
              bottom: 10,
              left: "50%",
              right: "auto",
              transform: "translateX(-50%)",
              width: "calc(100% - 20px)",
              maxWidth: "calc(100% - 20px)",
              maxHeight: "640px",
              overflowY: "scroll",
              scrollbarWidth: "stable",
              borderRadius: "20px",
              p: "20px 20px"
            }
          }}
        >
          {/* 헤더 */}
          <Box
            sx={{
              display: "flex",
              height: isMobile ? "21px" : "32px",
              alignItems: "center",
              justifyContent: isMobile ? "space-between" : "flex-end",
              mb: isMobile ? "12px" : "none"
            }}
          >
            {isMobile && <Typography sx={{ fontSize: "15px", fontWeight: 700 }}>구매하기</Typography>}
            <IconButton onClick={handleClose} sx={{ padding: "4px" }}>
              <X size={isMobile ? 20 : 24} color={theme.palette.etc.textBlack} />
            </IconButton>
          </Box>
          <Stack gap={isMobile ? "0" : "30px"}>
            {/* 탭 */}
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              variant="fullWidth"
              sx={{
                borderBottom: theme.presets.createBorder(),
                minHeight: isMobile ? "36px" : "48px",
                height: isMobile ? "36px" : "48px",

                "& .MuiTab-root": {
                  ...theme.typography.variable.defaultMedium140,
                  fontSize: isMobile ? "0.875rem" : "1rem",
                  color: theme.palette.etc.text8,

                  minHeight: isMobile ? "36px" : "48px",
                  height: isMobile ? "36px" : "48px",
                  padding: isMobile ? "0 0" : "12px 16px",

                  "&.Mui-selected": {
                    fontWeight: 600,
                    color: theme.palette.brand.primary
                  }
                },

                "& .MuiTabs-flexContainer": {
                  height: isMobile ? "36px" : "48px"
                },

                "& .MuiTabs-indicator": {
                  backgroundColor: theme.palette.brand.primary
                }
              }}
            >
              {TABS.map(tab => (
                <Tab key={tab.value} value={tab.value} label={tab.label} />
              ))}
            </Tabs>

            {/* 상품 정보 */}
            <Box
              sx={{
                border: theme.presets.createBorder(),
                borderRadius: "16px",
                padding: "20px",
                mt: isMobile ? "20px" : 0,
                mb: isMobile ? "10px" : 0
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: isMobile ? "column" : "row",
                  justifyContent: "space-between",
                  alignItems: isMobile ? "stretch" : "flex-start",
                  gap: "16px"
                }}
              >
                <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "20px" }}>
                  <Box
                    sx={{
                      width: isMobile ? "40px" : "50px",
                      height: isMobile ? "40px" : "50px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: iconConfig?.bg
                    }}
                  >
                    {iconConfig?.icon && (
                      <Image src={iconConfig.icon} alt="" width={isMobile ? 27 : 34} height={isMobile ? 27 : 34} />
                    )}
                  </Box>
                  <Stack gap={"0.5rem"}>
                    <Typography
                      sx={{
                        ...theme.typography.variable.lgBold100,
                        fontSize: isMobile ? "15px" : "1.125rem",
                        color: theme.palette.etc.text5
                      }}
                    >
                      {getProductName()}
                    </Typography>
                    <Typography sx={{ ...theme.typography.variable.xlBold100, color: theme.palette.etc.text5 }}>
                      {currentProduct?.discountPrice?.toLocaleString()}원
                      <span
                        style={{
                          ...theme.typography.variable.lgRegular140,
                          fontSize: isMobile ? "0.875rem" : "1.125rem",
                          color: theme.palette.etc.text5
                        }}
                      >
                        /{getUnit()}
                      </span>
                    </Typography>
                  </Stack>
                </Box>

                {/* 혜택 펼치기 */}
                <Stack
                  direction={"column"}
                  sx={{
                    minWidth: "220px",
                    bgcolor: theme.palette.gray.G12,
                    borderRadius: "10px",
                    alignSelf: isMobile ? "stretch" : "flex-start"
                  }}
                >
                  <Box
                    sx={{
                      minWidth: "220px",
                      height: isMobile ? "auto" : "44px",
                      padding: isMobile ? "10px" : "0 10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer"
                    }}
                    onClick={() => setBenefitOpen(prev => !prev)}
                  >
                    <Typography
                      sx={{
                        ...theme.typography.variable.smRegular100,
                        fontSize: isMobile ? "0.75rem" : "0.875rem",
                        color: theme.palette.etc.text5
                      }}
                    >
                      혜택
                    </Typography>
                    {benefitOpen ? <ChevronUp strokeWidth={1.5} size={24} /> : <ChevronDown strokeWidth={1.5} size={24} />}
                  </Box>
                  <Collapse in={benefitOpen}>
                    <Stack sx={{ p: "0 10px 10px", gap: "4px" }}>
                      {getBenefits().map((benefit, idx) => (
                        <Typography
                          key={idx}
                          sx={{
                            ...theme.typography.variable.smRegular100,
                            fontSize: isMobile ? "0.75rem" : "0.875rem",
                            color: theme.palette.etc.text8
                          }}
                        >
                          • {benefit}
                        </Typography>
                      ))}
                    </Stack>
                  </Collapse>
                </Stack>
              </Box>
            </Box>

            {/* Step 1: 수량 선택 */}
            {step === 1 && (
              <Stack sx={{ gap: "12px", mb: isMobile ? "20px" : "0" }}>
                <Box sx={{ ...theme.layouts.flexContainerBetween }}>
                  <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                    <IconButton
                      onClick={() => handleQuantityChange(-1)}
                      sx={{
                        width: 30,
                        height: 30,
                        border: theme.presets.createBorder(),
                        borderRadius: "4px",
                        padding: "6px"
                      }}
                    >
                      <Minus size={16} color={theme.palette.etc.textBlack} />
                    </IconButton>
                    <Typography
                      sx={{
                        width: 30,
                        ...theme.typography.variable.defaultMedium100,
                        textAlign: "center"
                      }}
                    >
                      {quantity}
                    </Typography>
                    <IconButton
                      onClick={() => handleQuantityChange(1)}
                      sx={{
                        width: 30,
                        height: 30,
                        border: theme.presets.createBorder(),
                        borderRadius: "6px",
                        padding: "6px"
                      }}
                    >
                      <Plus size={16} color={theme.palette.etc.textBlack} />
                    </IconButton>
                  </Box>
                  <Typography
                    sx={{
                      ...theme.typography.variable.defaultRegular100,
                      fontSize: isMobile ? "0.875rem" : "1rem",
                      color: theme.palette.etc.textBlack
                    }}
                  >
                    {totalPrice.toLocaleString()}원
                  </Typography>
                </Box>

                {minQtyWarning && (
                  <Typography
                    sx={{
                      ...theme.typography.variable.smRegular100,
                      fontSize: isMobile ? "0.75rem" : "0.875rem",
                      color: theme.palette.brand.primary
                    }}
                  >
                    최소 주문 수량은 1개 입니다.
                  </Typography>
                )}
              </Stack>
            )}

            {/* Step 2: 구매 정보 확인 */}
            {step === 2 && (
              <Stack>
                <Stack sx={{ py: "10px", borderBottom: theme.presets.createBorder() }}>
                  <Typography
                    sx={{
                      ...theme.typography.variable.defaultBold100,
                      fontSize: isMobile ? "0.875rem" : "1rem",
                      color: theme.palette.etc.textBlack
                    }}
                  >
                    구매 정보 확인
                  </Typography>
                </Stack>

                <Stack sx={{ py: "20px", gap: "10px", borderBottom: theme.presets.createBorder() }}>
                  <InfoRow label="결제방식" value="카드결제" theme={theme} />
                  <InfoRow label="상품판매가" value={`${currentProduct?.discountPrice?.toLocaleString()}원`} theme={theme} />
                  <InfoRow label="이번 결제금액" value={`${totalPrice.toLocaleString()}원`} theme={theme} />
                  <InfoRow label="다음 결제금액" value="0원" theme={theme} />
                </Stack>

                <Stack sx={{ py: "20px", gap: "10px" }}>
                  <Typography sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "0.875rem" : "1rem" }}>
                    유의사항
                  </Typography>
                  <Typography sx={{ ...theme.typography.variable.xsRegular150, color: theme.palette.etc.text8 }}>
                    • 본 이용권은 1회 사용 가능한 유료 구독권입니다.
                    <br />
                    -미성년자가 법정대리인의 동의 없이 상품 거래 계약을 체결하는 경우, 미성년자 본인 또는 법정대리인은 그 계약을
                    취소할 수 있습니다.
                  </Typography>
                </Stack>
              </Stack>
            )}

            {/* Step 3: 결제 내역 */}
            {step === 3 && (
              <Stack sx={{ gap: "20px" }}>
                <Box sx={{ ...theme.layouts.flexContainerBetween, py: "10px", borderBottom: theme.presets.createBorder() }}>
                  <Typography
                    sx={{
                      ...theme.typography.variable.defaultBold100,
                      fontSize: isMobile ? "0.875rem" : "1rem",
                      color: theme.palette.etc.textBlack
                    }}
                  >
                    결제내역
                  </Typography>
                  <Typography
                    sx={{
                      ...theme.typography.variable.defaultBold100,
                      fontSize: isMobile ? "0.875rem" : "1rem",
                      color: theme.palette.etc.textBlack
                    }}
                  >
                    {totalPrice.toLocaleString()}원
                  </Typography>
                </Box>

                {/* 총 상품금액 펼치기 */}
                <Box>
                  <Box
                    sx={{
                      ...theme.layouts.flexContainerBetween,
                      cursor: "pointer",
                      pb: "20px"
                    }}
                    onClick={() => setPriceDetailOpen(prev => !prev)}
                  >
                    <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text8 }}>
                      총 상품금액
                    </Typography>
                    <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                      <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text5 }}>
                        {totalPrice.toLocaleString()}원
                      </Typography>
                      {priceDetailOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </Box>
                  </Box>

                  <Collapse in={priceDetailOpen}>
                    <Stack sx={{ p: "16px 8px", gap: "10px" }}>
                      <Box sx={{ ...theme.layouts.flexContainerBetween }}>
                        <Typography
                          sx={{
                            ...theme.typography.variable.smRegular100,
                            color: theme.palette.etc.text8
                          }}
                        >
                          • 상품금액
                        </Typography>
                        <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text5 }}>
                          {currentProduct?.discountPrice?.toLocaleString()}원
                        </Typography>
                      </Box>
                      <Box sx={{ ...theme.layouts.flexContainerBetween }}>
                        <Typography
                          sx={{
                            ...theme.typography.variable.smRegular100,
                            color: theme.palette.etc.text8
                          }}
                        >
                          • 선택수량
                        </Typography>
                        <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text5 }}>
                          X {quantity}개
                        </Typography>
                      </Box>
                    </Stack>
                  </Collapse>
                </Box>

                {/* 최종 결제금액 */}
                <Box sx={{ ...theme.layouts.flexContainerBetween, py: "10px", borderBottom: theme.presets.createBorder() }}>
                  <Typography sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "0.875rem" : "1rem" }}>
                    최종 결제금액
                  </Typography>
                  <Typography sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "0.875rem" : "1rem" }}>
                    {totalPrice.toLocaleString()}원
                  </Typography>
                </Box>

                <Box sx={{ ...theme.layouts.flexContainerBetween }}>
                  <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text8 }}>
                    결제금액
                  </Typography>
                  <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text5 }}>
                    {totalPrice.toLocaleString()}원
                  </Typography>
                </Box>

                {/* 동의 체크박스 */}
                <FormControlLabel
                  sx={{
                    alignItems: "center",
                    ml: 0,
                    mb: isMobile ? "20px" : "0",
                    bgcolor: isMobile ? theme.palette.gray.G12 : "transparent",
                    p: isMobile ? "14px 10px" : 0,
                    borderRadius: isMobile ? "10px" : 0,
                    width: "100%"
                  }}
                  control={
                    <Checkbox
                      checked={agreeChecked}
                      onChange={e => setAgreeChecked(e.target.checked)}
                      sx={{
                        padding: 0,
                        paddingLeft: "10px",
                        "& .MuiSvgIcon-root": {
                          width: isMobile ? 24 : 14,
                          height: isMobile ? 24 : 14
                        },
                        color: theme.palette.etc.text8,
                        "&.Mui-checked": { color: theme.palette.brand.primary }
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        ...theme.typography.variable.smRegular120,
                        fontSize: isMobile ? "0.75rem" : "0.875rem",
                        color: theme.palette.etc.text8,
                        ml: isMobile ? "20px" : 0,
                        whiteSpace: "pre-line"
                      }}
                    >
                      {isMobile
                        ? `위 상품의 주문내용 및 결제조건을 확인하였으며,\n결제진행에 동의합니다.`
                        : "주문내용 및 결제조건을 확인하였으며, 결제진행에 동의합니다."}
                    </Typography>
                  }
                />
              </Stack>
            )}

            {/* 버튼 */}
            {step < 3 ? (
              <Button
                variant="contained"
                fullWidth
                sx={{
                  ...theme.typography.variable.defaultMedium100,
                  fontSize: isMobile ? "0.75rem" : "1rem",
                  padding: isMobile ? "14px " : "16px",
                  borderRadius: "8px",
                  backgroundColor: theme.palette.brand.primary,
                  color: "#fff"
                }}
                onClick={handleSelect}
              >
                선택하기
              </Button>
            ) : (
              <Button
                variant="contained"
                fullWidth
                sx={{
                  ...theme.typography.variable.defaultMedium100,
                  padding: "16px",
                  borderRadius: "8px",
                  backgroundColor: theme.palette.brand.primary,
                  color: "#fff",
                  "&.Mui-disabled": {
                    backgroundColor: theme.palette.gray.G20,
                    color: theme.palette.etc.text8
                  }
                }}
                onClick={handlePayment}
                disabled={isSubmitting || !agreeChecked}
              >
                {isSubmitting ? "처리 중..." : "결제하기"}
              </Button>
            )}
          </Stack>
        </Box>
      </Modal>

      {/* 결제 완료 모달 */}
      <ConfirmModal
        open={confirmOpen}
        onClose={handleConfirmClose}
        title="상품이 결제되었습니다."
        message={
          <>
            설정 {">"} 결제 {">"} Prime Edge 상품 구매/
            <br />
            결제내역에서 확인하실 수 있습니다.
          </>
        }
      />
    </>
  );
}

function InfoRow({ label, value, theme }) {
  return (
    <Box sx={{ ...theme.layouts.flexContainerBetween }}>
      <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text8 }}>{label}</Typography>
      <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text5 }}>{value}</Typography>
    </Box>
  );
}
