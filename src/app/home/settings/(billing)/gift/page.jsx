// app/home/settings/gift/page.jsx
"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Checkbox,
  Collapse,
  Dialog,
  DialogContent,
  IconButton,
  InputAdornment,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
  useTheme
} from "@mui/material";
import SvgIcon from "@mui/material/SvgIcon";
import { loadTossPayments } from "@tosspayments/tosspayments-sdk";
import { ChevronDown, ChevronUp, Pencil, Plus, Search, X } from "lucide-react";
import { useSession } from "next-auth/react";

import useIsMobile from "@/hooks/useIsMobile";
import { searchDisplayName } from "@/api/message";
import useHomeStore from "@/store/homeStore";
import useSettingsStore from "@/store/settingsStore";

import { BenefitAccordion, GiftIcon } from "../_components/giftsection";


function ThinBoxOutlineIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2"
        ry="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
      />
    </SvgIcon>
  );
}

function ThinBoxCheckedIcon({ theme, ...props }) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2"
        ry="2"
        fill={theme.palette.brand.primary}
        stroke={theme.palette.brand.primary}
        strokeWidth="1"
      />
      <path
        d="M7.5 12.5l3 3 6-6"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY;

// 필명 검색 모달 (단일 선택)
const SearchReceiverModal = ({ open, onClose, selectedReceiver, onSelect }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [tempSelected, setTempSelected] = useState(null);

  // 모달 열릴 때 기존 선택값 설정
  useEffect(() => {
    if (open) {
      setTempSelected(selectedReceiver);
      setSearchText("");
      setSearchResults([]);
    }
  }, [open, selectedReceiver]);

  const handleSearch = async () => {
    if (!searchText.trim()) return;

    setIsSearching(true);
    try {
      const results = await searchDisplayName(searchText);
      setSearchResults(results || []);
    } catch (e) {
      console.error("필명 검색 실패", e);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleToggle = (user) => {
    const receiver = {
      userId: user.userId,
      displayName: user.displayName,
      profileImage: user.profileImage || null
    };

    if (tempSelected?.userId === user.userId) {
      setTempSelected(null);
    } else {
      setTempSelected(receiver);
    }
  };

  const handleConfirm = () => {
    onSelect(tempSelected);
    onClose();
  };

  const isChecked = (user) => tempSelected?.userId === user.userId;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={false}
      PaperProps={{
        sx: {
          borderRadius: isMobile ? "20px" : "20px",
          maxWidth: "600px",
          width: isMobile ? "calc(100% - 20px)" : "100%",
          maxHeight: isMobile ? "640px" : "600px",
          height: isMobile ? "100%" : "100%",
          margin: 0,
          position: isMobile ? "fixed" : "relative",
          bottom: isMobile ? 10 : "auto",
          left: isMobile ? "50%" : "auto",
          transform: isMobile ? "translateX(-50%)" : "none",
        }
      }}
    >
      <DialogContent sx={{ p: 0, display: "flex", flexDirection: "column", height: "100%" }}>
        {/* 검색 입력 */}
        <Box sx={{ borderBottom: theme.presets.createBorder() }}>
          <TextField
            fullWidth
            placeholder="필명을 검색해 주세요."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyPress={handleKeyPress}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <IconButton onClick={handleSearch} disabled={isSearching}>
                    <Search size={isMobile ? 18 : 20} color={theme.palette.etc.text5} />
                  </IconButton>
                </InputAdornment>
              )
            }}
            sx={{
              p: isMobile ? "4px 8px" : "4px 10px",
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                "& fieldset": { border: "none" }
              },
              "& .MuiInputBase-input": {
                fontSize: isMobile ? "14px" : "16px",
              }
            }}
          />
        </Box>

        {/* 검색 결과 영역 */}
        <Box sx={{ 
          minHeight: isMobile ? "300px" : "420px", 
          display: "flex", 
          flexDirection: "column", 
          my: isMobile ? "12px" : "20px", 
          flex: 1 
        }}>
          {isSearching ? (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", flex: 1 }}>
              <CircularProgress size={30} sx={{ color: theme.palette.brand.primary }} />
            </Box>
          ) : searchResults.length > 0 ? (
            <Stack sx={{ gap: isMobile ? "4px" : "8px", overflowY: "auto", flex: 1 }}>
              {searchResults.map((user) => (
                <Box
                  key={user.userId}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: isMobile ? "8px" : "12px",
                    padding: isMobile ? "8px 16px" : "10px 30px",
                    borderRadius: "10px",
                    cursor: "pointer",
                    transition: "background-color 0.1s ease",
                    "&:hover": { backgroundColor: theme.palette.gray.G12 }
                  }}
                  onClick={() => handleToggle(user)}
                >
                  <Checkbox
                    checked={isChecked(user)}
                    icon={<ThinBoxOutlineIcon />}
                    checkedIcon={<ThinBoxCheckedIcon theme={theme} />}
                    sx={{
                      padding: isMobile ? "4px" : "9px",
                      color: theme.palette.etc.text8,
                      "&.Mui-checked": { color: theme.palette.brand.primary }
                    }}
                  />
                  <Box
                    sx={{
                      width: isMobile ? "40px" : "40px",
                      height: isMobile ? "40px" : "40px",
                      borderRadius: isMobile ?"10px" : "8px",
                      backgroundColor: theme.palette.gray.G14,
                      overflow: "hidden",
                      flexShrink: 0
                    }}
                  >
                    {/* {user.profileImage && ( */}
                      <Image 
                        src={user.profileImage || "/img-channel-default.png"} 
                        alt="프로필" 
                        width={isMobile ? 40 : 40} 
                        height={isMobile ? 40 : 40} 
                        style={{ objectFit: "cover" }} 
                      />
                    {/* )} */}
                  </Box>
                  <Typography sx={{ 
                    ...theme.typography.variable.defaultMedium100,
                    fontSize: isMobile ? "14px" : "16px"
                  }}>
                    {user.displayName}
                  </Typography>
                </Box>
              ))}
            </Stack>
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                flex: 1
              }}
            >
              <Typography
                sx={{
                  ...theme.typography.variable.xxxxlBold140,
                  fontSize: isMobile ? "20px" : "32px",
                  color: theme.palette.gray.G22,
                  textAlign: "center",
                  lineHeight: 1.6
                }}
              >
                선물할 구독자를
                <br />
                검색해 주세요
              </Typography>
            </Box>
          )}
        </Box>

        {/* 선택하기 버튼 */}
        <Box sx={{ p: "20px" }}>
          <Button
            fullWidth
            variant="contained"
            onClick={handleConfirm}
            sx={{
              height: isMobile ? "40px" : "50px",
              backgroundColor: theme.palette.brand.primary,
              borderRadius: "10px",
              ...theme.typography.variable.defaultBold100,
              fontSize: isMobile ? "12px" : "16px",
              fontWeight: isMobile ? 500 : 700,
              "&:hover": { backgroundColor: theme.palette.brand.primary }
            }}
          >
            선택하기
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

// 선물 완료 모달
const GiftCompleteModal = ({ open, onClose }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: "16px",
          maxWidth: "400px",
          width: isMobile ? "calc(100% - 20px)" : "100%",
          margin: 0,
          position: isMobile ? "fixed" : "relative",
          bottom: isMobile ? 10 : "auto",
          left: isMobile ? "50%" : "auto",
          transform: isMobile ? "translateX(-50%)" : "none",
        }
      }}
    >
      <DialogContent sx={{ padding: isMobile ? "30px 20px" : "40px 30px", textAlign: "center" }}>
        <Typography sx={{ 
          ...theme.typography.variable.xlBold100, 
          fontSize: isMobile ? "16px" : "20px",
          mb: isMobile ? "16px" : "20px" 
        }}>
          선물을 보냈습니다!
        </Typography>
        <Typography sx={{ 
          ...theme.typography.variable.defaultMedium150, 
          fontSize: isMobile ? "13px" : "16px",
          color: theme.palette.etc.text5, 
          mb: isMobile ? "24px" : "32px" 
        }}>
          설정 {">"} 결제 {">"} MY선물하기 주문내역에서
          <br />
          확인하실 수 있습니다.
        </Typography>
        <Button
          fullWidth
          variant="contained"
          onClick={onClose}
          sx={{
            height: isMobile ? "44px" : "50px",
            backgroundColor: theme.palette.brand.primary,
            borderRadius: "10px",
            ...theme.typography.variable.defaultBold100,
            fontSize: isMobile ? "14px" : "16px",
            "&:hover": { backgroundColor: theme.palette.brand.primary }
          }}
        >
          확인
        </Button>
      </DialogContent>
    </Dialog>
  );
};

// GiftPaymentModal 컴포넌트 - 2단계 결제 플로우
const GiftPaymentModal = ({ open, onClose, product, receiver }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [step, setStep] = useState(1);
  const [benefitOpen, setBenefitOpen] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [priceDetailOpen, setPriceDetailOpen] = useState(false);

  const { createGiftPreorder, fetchCustomerKey } = useSettingsStore();

  useEffect(() => {
    if (open) {
      setStep(1);
      setBenefitOpen(false);
      setPriceDetailOpen(false);
      setAgreed(false);
      setIsSubmitting(false);
    }
  }, [open]);

  if (!product || !receiver) return null;

  const formatPrice = (price) => price?.toLocaleString() || 0;
  const price = product.discountPrice || product.originalPrice;

  const benefits = product.description
    ? product.description.split("\n").filter((line) => line.trim())
    : [];

  const handleNext = () => {
    setStep(2);
  };

  const handlePayment = async () => {
    if (!agreed) return;

    setIsSubmitting(true);
    try {
      const preorder = await createGiftPreorder({
        productId: product.productId,
        orderQty: 1,
        receiverId: receiver.userId
      });

      const customerKey = await fetchCustomerKey();
      if (!customerKey) {
        throw new Error("고객 키 조회 실패");
      }

      const tossPayments = await loadTossPayments(clientKey);
      const payment = tossPayments.payment({ customerKey });

      await payment.requestPayment({
        method: "CARD",
        amount: {
          value: preorder.orderAmt,
          currency: "KRW"
        },
        orderId: preorder.orderId,
        orderName: `선물하기 - ${product.subscriptionType === "MONTHLY" ? "월간 정기 구독" : "한 달 구독"}`,
        successUrl: `${window.location.origin}/home/settings/gift?payment=success`,
        failUrl: `${window.location.origin}/home/settings/gift?payment=fail`
      });
    } catch (error) {
      console.error("결제 처리 실패:", error);
      alert("결제 처리에 실패했습니다.");
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: isMobile ? "20px" : "16px",
          maxWidth: "600px",
          width: isMobile ? "calc(100% - 20px)" : "100%",
          maxHeight: isMobile ? "calc(100vh - 140px)" : "none",
          padding: isMobile ? "16px" : "20px",
          margin: 0,
          position: isMobile ? "fixed" : "relative",
          bottom: isMobile ? 10 : "auto",
          left: isMobile ? "50%" : "auto",
          transform: isMobile ? "translateX(-50%)" : "none",
        }
      }}
    >
      {/* 헤더 */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: isMobile ? "16px" : "20px" }}>
        <Typography sx={{ 
          ...theme.typography.variable.lgBold100,
          fontSize: isMobile ? "15px" : "18px"
        }}>
          선물하기
        </Typography>
        <IconButton onClick={onClose} sx={{ padding: "4px" }}>
          <X size={isMobile ? 20 : 24} color={theme.palette.etc.text5} />
        </IconButton>
      </Box>

      {/* Step 1: 상품 정보 + 혜택 */}
      {step === 1 && (
        <Stack sx={{ gap: isMobile ? "16px" : "20px" }}>
          {/* 상품 정보 */}
          <Box
            sx={{
              border: theme.presets.createBorder(),
              borderRadius: "10px",
              padding: isMobile ? "16px" : "20px"
            }}
          >
            <Box sx={{ 
              display: "flex", 
              flexDirection: isMobile ? "column" : "row",
              gap: "16px", 
              alignItems: isMobile ? "stretch" : "center", 
              justifyContent: "space-between" 
            }}>
              <Box sx={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <GiftIcon size={isMobile ? "small" : "large"} />
                <Stack gap={"8px"}>
                  <Typography sx={{ 
                    ...theme.typography.variable.lgMedium100, 
                    fontSize: isMobile ? "14px" : "18px",
                    color: theme.palette.etc.text1 
                  }}>
                    {product.subscriptionType === "MONTHLY" ? "월간 정기 구독" : "한 달 구독"}
                  </Typography>
                  <Typography sx={{ 
                    ...theme.typography.variable.xlBold100, 
                    fontSize: isMobile ? "18px" : "20px",
                    color: theme.palette.etc.textBlacks 
                  }}>
                    {formatPrice(price)}원
                    <span style={{ 
                      ...theme.typography.variable.smRegular100, 
                      fontSize: isMobile ? "12px" : "14px",
                      color: theme.palette.etc.textBlack 
                    }}>/1회</span>
                  </Typography>
                </Stack>
              </Box>

              {/* 혜택 펼치기 */}
              <Stack sx={{ 
                width: isMobile ? "100%" : "275px", 
                bgcolor: theme.palette.gray.G12, 
                borderRadius: "10px" 
              }}>
                <Box
                  sx={{
                    padding: "10px",
                    cursor: "pointer"
                  }}
                  onClick={() => setBenefitOpen(!benefitOpen)}
                >
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography sx={{ 
                      ...theme.typography.variable.smRegular100, 
                      fontSize: isMobile ? "12px" : "14px",
                      color: theme.palette.etc.text5 
                    }}>
                      혜택
                    </Typography>
                    {benefitOpen ? (
                      <ChevronUp strokeWidth={1.5} size={isMobile ? 20 : 24} color={theme.palette.etc.text5} />
                    ) : (
                      <ChevronDown strokeWidth={1.5} size={isMobile ? 20 : 24} color={theme.palette.etc.text5} />
                    )}
                  </Box>
                </Box>
                <Collapse in={benefitOpen}>
                  <Stack sx={{ p: "0 10px 10px", gap: "4px" }}>
                    {benefits.map((benefit, idx) => (
                      <Typography
                        key={idx}
                        sx={{
                          ...theme.typography.variable.smRegular100,
                          fontSize: isMobile ? "11px" : "14px",
                          color: theme.palette.etc.text5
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

          {/* 총 합계 */}
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: "10px" }}>
            <Typography sx={{ 
              ...theme.typography.variable.defaultBold100,
              fontSize: isMobile ? "14px" : "16px"
            }}>총 합계</Typography>
            <Typography sx={{ 
              ...theme.typography.variable.defaultBold100, 
              fontSize: isMobile ? "14px" : "16px",
              color: theme.palette.etc.textBlack 
            }}>
              {formatPrice(price)}원
              <span style={{ 
                ...theme.typography.variable.smRegular100, 
                fontSize: isMobile ? "12px" : "14px",
                color: theme.palette.etc.textBlack 
              }}>(1개)</span>
            </Typography>
          </Box>


          {/* 선물하기 버튼 */}
          <Button
            fullWidth
            variant="contained"
            onClick={handleNext}
            sx={{
              height: isMobile ? "44px" : "50px",
              backgroundColor: theme.palette.brand.primary,
              borderRadius: "10px",
              ...theme.typography.variable.defaultBold100,
              fontSize: isMobile ? "12px" : "16px",
              fontWeight: 500,
              "&:hover": { backgroundColor: theme.palette.brand.primary }
            }}
          >
            선물하기
          </Button>
        </Stack>
      )}

      {/* Step 2: 결제 내역 */}
      {step === 2 && (
        <Stack sx={{ gap: isMobile ? "16px" : "26px" }}>
          {/* 상품 정보 */}
          <Box sx={{ p: isMobile ? "12px" : "20px", bgcolor: theme.palette.gray.G12, borderRadius: "16px" }}>
            <Box
              sx={{
                border: theme.presets.createBorder(),
                borderRadius: isMobile ? "10px" : "16px",
                padding: isMobile ? "12px" : "16px 20px",
                bgcolor: theme.palette.etc.textWhite,
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                justifyContent: "space-between",
                gap: isMobile ? "12px" : "0"
              }}
            >
              <Box sx={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <GiftIcon size={isMobile ? "xsmall" : "large"} />
                <Stack gap={"8px"}>
                  <Typography sx={{ 
                    ...theme.typography.variable.lgMedium100, 
                    fontSize: isMobile ? "14px" : "18px",
                    color: theme.palette.etc.text1 
                  }}>
                    {product.subscriptionType === "MONTHLY" ? "월간 정기 구독" : "한 달 구독"}
                  </Typography>
                  <Typography sx={{ 
                    ...theme.typography.variable.xlBold100, 
                    fontSize: isMobile ? "18px" : "20px",
                    color: theme.palette.etc.textBlacks 
                  }}>
                    {formatPrice(price)}원
                    <span style={{ 
                      ...theme.typography.variable.smRegular100, 
                      fontSize: isMobile ? "12px" : "14px",
                      color: theme.palette.etc.textBlack 
                    }}>/1회</span>
                  </Typography>
                </Stack>
              </Box>

              {/* 혜택 펼치기 */}
              <Stack sx={{ 
                width: isMobile ? "100%" : "220px", 
                bgcolor: theme.palette.gray.G12, 
                borderRadius: "10px" ,
                alignSelf: "flex-start",
                m: "auto 0px"
              }}>
                <Box
                  sx={{
                    padding: "10px",
                    cursor: "pointer"
                  }}
                  onClick={() => setBenefitOpen(!benefitOpen)}
                >
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography sx={{ 
                      ...theme.typography.variable.smRegular100, 
                      fontSize: isMobile ? "12px" : "14px",
                      color: theme.palette.etc.text5 
                    }}>
                      혜택
                    </Typography>
                    {benefitOpen ? (
                      <ChevronUp strokeWidth={1.5} size={isMobile ? 20 : 24} color={theme.palette.etc.text5} />
                    ) : (
                      <ChevronDown strokeWidth={1.5} size={isMobile ? 20 : 24} color={theme.palette.etc.text5} />
                    )}
                  </Box>
                </Box>
                <Collapse in={benefitOpen}>
                  <Stack sx={{ p: "0 10px 10px", gap: "4px" }}>
                    {benefits.map((benefit, idx) => (
                      <Typography
                        key={idx}
                        sx={{
                          ...theme.typography.variable.smRegular100,
                          fontSize: isMobile ? "11px" : "14px",
                          color: theme.palette.etc.text5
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

          {/* 결제내역 */}
          <Box>
            <Box sx={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center", 
              py: "10px", 
              borderBottom: theme.presets.createBorder() 
            }}>
              <Typography sx={{ 
                ...theme.typography.variable.defaultBold100, 
                fontSize: isMobile ? "16px" : "16px",
                color: theme.palette.etc.textBlack 
              }}>결제내역</Typography>
              <Typography sx={{ 
                ...theme.typography.variable.defaultBold100, 
                fontSize: isMobile ? "16px" : "16px",
                color: theme.palette.etc.textBlack 
              }}>
                {formatPrice(price)}원
              </Typography>
            </Box>
            
            {/* 총 상품금액 펼치기 */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                py: "5px",
                cursor: "pointer",
                my: isMobile ? "12px" : "20px"
              }}
              onClick={() => setPriceDetailOpen(!priceDetailOpen)}
            >
              <Typography sx={{ 
                ...theme.typography.variable.smRegular100, 
                fontSize: isMobile ? "14px" : "14px",
                color: theme.palette.etc.text8 
              }}>
                총 상품금액
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Typography sx={{ 
                  ...theme.typography.variable.smRegular100, 
                  fontSize: isMobile ? "14px" : "14px",
                  color: theme.palette.etc.text5 
                }}>
                  {formatPrice(price)}원
                </Typography>
                {priceDetailOpen ? (
                  <ChevronUp size={16} color={theme.palette.etc.text8} />
                ) : (
                  <ChevronDown size={16} color={theme.palette.etc.text8} />
                )}
              </Box>
            </Box>

            <Collapse in={priceDetailOpen}>
              <Box sx={{ 
                backgroundColor: theme.palette.gray.G12, 
                borderRadius: isMobile ? "8px" : "10px", 
                padding: isMobile ? "10px 20px" : "10px 20px", 
                mb: "12px" 
              }}>
                <Stack sx={{ gap: "10px" }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography sx={{ 
                      ...theme.typography.variable.smRegular100, 
                      fontSize: isMobile ? "14px" : "14px",
                      color: theme.palette.etc.text8 
                    }}>
                      • 상품금액
                    </Typography>
                    <Typography sx={{ 
                      ...theme.typography.variable.smRegular100, 
                      fontSize: isMobile ? "14px" : "14px",
                      color: theme.palette.etc.text5 
                    }}>
                      {formatPrice(price)}원
                    </Typography>
                  </Box>
                  {isMobile &&
                  <>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Typography sx={{ 
                        ...theme.typography.variable.smRegular100, 
                        fontSize: isMobile ? "14px" : "14px",
                        color: theme.palette.etc.text8 
                      }}>
                        • 선택수량
                      </Typography>
                      <Typography sx={{ 
                        ...theme.typography.variable.smRegular100, 
                        fontSize: isMobile ? "14px" : "14px",
                        color: theme.palette.etc.text5 
                      }}>
                        X 1개
                      </Typography>
                    </Box>
                  </>
                  }
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography sx={{ 
                      ...theme.typography.variable.smRegular100, 
                      fontSize: isMobile ? "14px" : "14px",
                      color: theme.palette.etc.text8 
                    }}>
                      • 수신인원
                    </Typography>
                    <Typography sx={{ 
                      ...theme.typography.variable.smRegular100, 
                      fontSize: isMobile ? "14px" : "14px",
                      color: theme.palette.etc.text5 
                    }}>
                      X 1명
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Collapse>
          </Box>
          
          {/* {!isMobile && */}
          <>
            {/* 최종 결제금액 */}
            <Box sx={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center", 
              py: "10px", 
              borderBottom: theme.presets.createBorder() 
            }}>
              <Typography sx={{ 
                ...theme.typography.variable.defaultBold100, 
                fontSize: isMobile ? "14px" : "16px",
                color: theme.palette.etc.textBlack 
              }}>최종 결제금액</Typography>
              <Typography sx={{ 
                ...theme.typography.variable.defaultBold100, 
                fontSize: isMobile ? "14px" : "16px",
                color: theme.palette.etc.textBlack 
              }}>
                {formatPrice(price)}원
              </Typography>
            </Box>

            {/* 결제금액 */}
            <Box sx={{ display: "flex", justifyContent: "space-between"}}>
              <Typography sx={{ 
                ...theme.typography.variable.smRegular100, 
                fontSize: isMobile ? "12px" : "14px",
                color: theme.palette.etc.text8 
              }}>결제금액</Typography>
              <Typography sx={{ 
                ...theme.typography.variable.smRegular100, 
                fontSize: isMobile ? "12px" : "14px",
                color: theme.palette.etc.text5 
              }}>{formatPrice(price)}원</Typography>
            </Box>

            {/* 동의 체크박스 */}
            <Box 
              sx={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "10px",
                p: "5px 10px",
                cursor: "pointer",
                borderRadius: "6px",
                bgcolor: theme.palette.gray.G12
              }}
              onClick={() => setAgreed(!agreed)}
            >
              <Checkbox 
                checked={agreed}
                sx={{
                  padding: 0,
                  color: theme.palette.gray.G20,
                  "& .MuiSvgIcon-root": {
                    fontSize: 16,
                  },
                  '&.Mui-checked': {
                    color: theme.palette.brand.primary,
                  },
                }}
              />
              <Typography sx={{ 
                ...theme.typography.variable.smRegular100, 
                fontSize: isMobile ? "12px" : "16px",
                color: theme.palette.etc.text8
              }}>
                주문내용 및 결제조건을 확인하였으며, <span style={{ color: theme.palette.etc.text8 }}>결제진행에 동의합니다.</span>
              </Typography>
            </Box>
          </>
          {/* } */}

          {/* 선물하기 버튼 */}
          <Button
            fullWidth
            variant="contained"
            disabled={isSubmitting}
            onClick={handlePayment}
            sx={{
              height: isMobile ? "44px" : "50px",
              backgroundColor: theme.palette.brand.primary,
              borderRadius: "10px",
              ...theme.typography.variable.defaultBold100,
              fontSize: isMobile ? "12px" : "16px",
              "&:hover": { backgroundColor: theme.palette.brand.primary },
              "&:disabled": { backgroundColor: theme.palette.gray.G20, color: theme.palette.etc.text8 }
            }}
          >
            {isSubmitting ? "처리 중..." : `${receiver.displayName} 선물하기`}
          </Button>
        </Stack>
      )}
    </Dialog>
  );
};

// 내 채널 상품 카드 컴포넌트 
const ProductCard = ({ product, selected, onClick }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const formatPrice = (price) => price?.toLocaleString() || 0;

  const benefits = product.description
    ? product.description.split("\n").filter((line) => line.trim())
    : [];

  return (
    <Box
      sx={{
        border: `1px solid ${selected ? theme.palette.etc.textBlack : theme.palette.border.line3}`,
        borderRadius: "10px",
        padding: isMobile ? "20px" : "20px",
        cursor: "pointer",
        transition: "all 0.15s ease",
        boxShadow: selected ? `0px 0px 10px 0px ${theme.palette.border.line3}` : "none",
        "&:hover": {
          borderColor: theme.palette.etc.textBlack,
          boxShadow: `0px 0px 10px 0px ${theme.palette.border.line3}`
        }
      }}
      onClick={onClick}
    >
      <Box sx={{ 
        display: "flex", 
        flexDirection: isMobile ? "column" : "row",
        gap: isMobile ? "10px" : "16px", 
        alignItems: isMobile ? "stretch" : "center" ,
        justifyContent: isMobile ? "auto" : "space-between"
      }}>
        <Box sx={{ display: "flex", gap: isMobile ? "20px" :"20px", alignItems: "center" }}>
          <GiftIcon size={isMobile ? "xsmall" : "large"} />
          <Stack sx={{ gap: isMobile ? "6px" : "8px" }}>
            <Typography sx={{ 
              ...theme.typography.variable.lgMedium100,
              fontSize: isMobile ? "15px" : "18px"
            }}>
              {product.subscriptionType === "MONTHLY" ? "월간 정기 구독" : "한 달 구독"}
            </Typography>
            <Typography sx={{ 
              ...theme.typography.variable.lgBold100,
              fontSize: isMobile ? "0.875rem" : "18px"
            }}>
              {formatPrice(product.discountPrice || product.originalPrice)}원
              <span style={{ 
                ...theme.typography.variable.smRegular100, 
                fontSize: isMobile ? "12px" : "14px",
                color: theme.palette.etc.text5 
              }}>/1회</span>
            </Typography>
          </Stack>
        </Box>
        <BenefitAccordion benefits={benefits} width={isMobile ? "100%" : "435px"} />
      </Box>
    </Box>
  );
};

// 카테고리별 채널 상품 아이템 (모바일)
const ChannelProductItem = ({ product, selected, onClick, isFirst = false }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const formatPrice = (price) => price?.toLocaleString() || 0;

  const benefits = product.description
    ? product.description.split("\n").filter((line) => line.trim())
    : [];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        alignItems: isMobile ? "stretch" : "flex-start",
        padding: isMobile ? "12px" : "10px",
        gap: isMobile ? "12px" : "0",
        border: `1px solid ${ selected ? theme.palette.etc.textBlack : theme.palette.border.line3}`,
        borderTop: isMobile
          ? isFirst
            ? `1px solid ${selected ? theme.palette.etc.textBlack : theme.palette.border.line3}`
            : "none"
          : "auto",
        borderLeft: isMobile ? "none" : "auto",
        borderRight: isMobile ? "none" : "auto",
        borderRadius: isMobile ? 0 : "10px",
        cursor: "pointer",
        transition: "all 0.15s ease",
        boxShadow: selected ? `0px 0px 10px 0px ${theme.palette.border.line3}` : "none"
      }}
      onClick={onClick}
    >
      {/* 채널 정보 */}
      <Box
        sx={{
          flex: isMobile ? "none" : 1,
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <Box
          sx={{
            width: isMobile ? "36px" : "40px",
            height: isMobile ? "36px" : "40px",
            borderRadius: "10px",
            overflow: "hidden",
            flexShrink: 0
          }}
        >
          <Image 
            src={product.userImagePath || "/img-channel-default.png"} 
            alt={product.channelName} 
            width={isMobile ? 36 : 40} 
            height={isMobile ? 36 : 40} 
            style={{ objectFit: "cover" }} 
          />
        </Box>
        <Typography sx={{ 
          ...theme.typography.variable.defaultMedium100,
          fontSize: isMobile ? "13px" : "16px"
        }}>
          {product.channelName || "채널명"}, {product.userDisplayName || "필명"}
        </Typography>
      </Box>

      {/* 상품 정보 */}
      <Box sx={{ 
        flex: isMobile ? "none" : 1, 
        display: "flex", 
        flexDirection: "column", 
        gap: isMobile ? "8px" : "20px" 
      }}>
        {/* 상품명 & 가격 */}
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <GiftIcon size="xsmall" />
          <Typography 
            sx={{ 
              ...theme.typography.variable.defaultMedium100, 
              fontSize: isMobile ? "13px" : "16px",
              display: "flex", 
              alignItems: "baseline",
              gap: "4px"
            }}
          >
            {product.subscriptionType === "MONTHLY" ? "월간 정기 구독" : "한 달 구독"}
            <span style={{ fontWeight: 700, marginLeft: "4px" }}>
              {formatPrice(product.discountPrice || product.originalPrice)}원
            </span>
            <span 
              style={{ 
                ...theme.typography.variable.smRegular100,
                fontSize: isMobile ? "11px" : "14px",
                fontWeight: 400,
                color: theme.palette.etc.text8
              }}
            >
              /{product.subscriptionType === "MONTHLY" ? "1개월" : "1회"}
            </span>
          </Typography>
        </Box>

        {/* 혜택 아코디언 */}
        <BenefitAccordion benefits={benefits} width="100%" />
      </Box>
    </Box>
  );
};

// 메인 선물하기 페이지 컴포넌트
const SendGiftPage = () => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const router = useRouter();
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const { giftProducts, myGiftProducts, fetchGiftProducts, fetchMyGiftProducts, confirmGiftOrder } = useSettingsStore();
  const categoryList = useHomeStore((state) => state.categoryList);

  const [selectedReceiver, setSelectedReceiver] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  useEffect(() => {
    if (categoryList.length > 0 && selectedCategoryId === null) {
      setSelectedCategoryId(categoryList[0].categoryId);
    }
  }, [categoryList]);

  useEffect(() => {
    fetchMyGiftProducts();
  }, []);

  useEffect(() => {
    if (selectedCategoryId !== null) {
      fetchGiftProducts(selectedCategoryId);
    }
  }, [selectedCategoryId]);

  useEffect(() => {
    const payment = searchParams.get("payment");
    if (!payment) return;

    const handlePaymentCallback = async () => {
      if (payment === "fail") {
        alert("결제에 실패했습니다.");
        router.replace("/home/settings/gift");
        return;
      }

      if (payment === "success") {
        const orderId = searchParams.get("orderId");
        const amount = searchParams.get("amount");
        const paymentKey = searchParams.get("paymentKey");

        if (!orderId || !amount || !paymentKey) {
          alert("결제 정보가 올바르지 않습니다.");
          router.replace("/home/settings/gift");
          return;
        }

        try {
          await confirmGiftOrder({
            orderId,
            orderAmt: Number(amount),
            paymentKey
          });
          setCompleteModalOpen(true);
        } catch (error) {
          console.error("결제 확인 실패:", error);
          alert("결제 확인에 실패했습니다.");
        } finally {
          router.replace("/home/settings/gift");
        }
      }
    };

    handlePaymentCallback();
  }, [searchParams]);

  const handleReceiverSelect = (receiver) => {
    setSelectedReceiver(receiver);
  };

  const handleProductSelect = (product) => {
    if (selectedProduct?.productId === product.productId) {
      setSelectedProduct(null);
    } else {
      setSelectedProduct(product);
    }
  };

  const handleSelectClick = () => {
    if (selectedProduct && selectedReceiver) {
      setConfirmModalOpen(true);
    }
  };

  const handleCompleteClose = () => {
    setCompleteModalOpen(false);
    setSelectedProduct(null);
    setSelectedReceiver(null);
    router.push("/home/settings");
  };

  return (
    <Box sx={{ 
      maxWidth: "720px", 
      margin: "0 auto", 
      padding: isMobile ? "16px" : "40px 0px" 
    }}>
      {/* 수신자 선택 영역 */}
      <Box sx={{ 
        display: "flex", 
        alignItems: "center", 
        gap: isMobile ? "12px" : "20px", 
        mb: isMobile ? "10px" : "30px" ,
      }}>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            height: isMobile ? "70px" : "100px",
            gap: isMobile ? "16px" : "16px",
            padding: isMobile ? "20px" : "20px",
            border: theme.presets.createBorder(),
            borderRadius: "10px",
            position: "relative",
          }}
        >
          {selectedReceiver ? (
            <>
              <Box
                sx={{
                  width: isMobile ? "40px" : "60px",
                  height: isMobile ? "40px" : "60px",
                  borderRadius: isMobile ? "10px" : "20px",
                  backgroundColor: theme.palette.gray.G14,
                  overflow: "visible",
                  position: "relative"
                }}
                >
                {/* {selectedReceiver.profileImage && ( */}
                  <Image 
                    src={selectedReceiver.profileImage || "/img-channel-default.png"} 
                    alt="프로필" 
                    width={isMobile ? 40 : 60} 
                    height={isMobile ? 40 : 60} 
                    style={{ objectFit: "cover" , borderRadius: isMobile ? "10px" : "20px",}} 
                  />
                {/* )} */}
                {/* 수정 버튼 (프로필 이미지 위) */}
                <Box
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchModalOpen(true);
                  }}
                  sx={{
                    position: "absolute",
                    bottom: isMobile ? -5 :  -8,
                    right: isMobile ? -5 :  -8,
                    width: isMobile ? "16px" : "24px",
                    height: isMobile ? "16px" : "24px",
                    borderRadius: "50%",
                    backgroundColor: theme.palette.etc.text5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    border: `2px solid ${theme.palette.etc.textWhite}`
                  }}
                >
                  <Pencil size={isMobile ? 8 : 10} color="#fff" />
                </Box>
              </Box>
              <Typography sx={{ 
                ...theme.typography.variable.defaultMedium100,
                fontSize: isMobile ? "14px" : "18px"
              }}>
                {selectedReceiver.displayName}에게 선물하기
              </Typography>
            </>
          ) : (
            <>
              <Box
                sx={{
                  width: isMobile ? "40px" : "48px",
                  height: isMobile ? "40px" : "48px",
                  borderRadius: isMobile ? "9px" : "16px",
                  backgroundColor: theme.palette.brand.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}
                onClick={() => setSearchModalOpen(true)}
              >
                <Plus size={isMobile ? 20 : 24} color="#fff" />
              </Box>
              <Typography sx={{ 
                ...theme.typography.variable.defaultMedium100, 
                fontSize: isMobile ? "14px" : "16px",
                color: theme.palette.etc.text5 
              }}>
                선물할 구독자를 선택해 주세요.
              </Typography>
            </>
          )}
        </Box>
      </Box>

      {/* 내 채널 상품리스트 */}
      <Box sx={{ mb: isMobile ? "30px" : "30px" }}>
        <Typography sx={{ 
          ...theme.typography.variable.smMedium100, 
          fontSize: isMobile ? "12px" : "16px",
          color: theme.palette.etc.text8, 
          mb: isMobile ? "8px" : "10px" 
        }}>
          내 채널 상품리스트
        </Typography>
        <Stack sx={{ gap: isMobile ? "8px" : "12px" }}>
          {myGiftProducts.length > 0 ? (
            myGiftProducts.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                selected={selectedProduct?.productId === product.productId}
                onClick={() => handleProductSelect(product)}
              />
            ))
          ) : (
            <Box
              sx={{
                padding: isMobile ? "30px 16px" : "40px 20px",
                textAlign: "center",
                border: theme.presets.createBorder(),
                borderRadius: "10px",
                backgroundColor: theme.palette.gray.G12
              }}
            >
              <Typography sx={{ 
                ...theme.typography.variable.defaultRegular100, 
                fontSize: isMobile ? "13px" : "16px",
                color: theme.palette.etc.text5 
              }}>
                내 채널 상품이 없습니다.
              </Typography>
            </Box>
          )}
        </Stack>
      </Box>

      {/* 카테고리 필터 */}
      <Box sx={{ 
        display: "flex", 
        justifyContent: isMobile ? "auto" : "space-between",
        flexWrap: isMobile ? "nowrap" : "nowrap", 
        gap: isMobile ? "8px" : "8px",
        mb: isMobile ? "20px" : "16px",
        overflowX: isMobile ? "auto" : "hidden",
        "&::-webkit-scrollbar": {
          display: "none"
        },
        msOverflowStyle: "none",
        scrollbarWidth: "none",
      }}>
        {categoryList.map((cat) => (
          <Chip
            key={cat.categoryId}
            label={cat.categoryName}
            onClick={() => setSelectedCategoryId(cat.categoryId)}
            sx={{
              ...theme.typography.variable.smMedium100,
              fontSize: isMobile ? "12px" : "14px",
              height: isMobile ? "28px" : "32px",
              p: isMobile ? "8px 0px" : "9px 10px",
              backgroundColor: selectedCategoryId === cat.categoryId ? theme.palette.etc.textBlack : theme.palette.gray.G20,
              color: selectedCategoryId === cat.categoryId ? theme.palette.etc.textWhite : theme.palette.etc.text9,
              border: "none",
              borderRadius: "6px",
              flexShrink: isMobile ? 0 : 1,
              "&:hover": {
                backgroundColor: selectedCategoryId === cat.categoryId ? theme.palette.gray.G45 : theme.palette.gray.G15
              }
            }}
          />
        ))}
      </Box>

      {/* 카테고리별 채널 상품 목록 */}
      <Stack sx={{ gap: "20px" }}>
        {giftProducts.length > 0 ? (
          giftProducts.map((product, index) => (
            <ChannelProductItem
              key={product.productId}
              product={product}
              selected={selectedProduct?.productId === product.productId}
              onClick={() => handleProductSelect(product)}
              isFirst={index === 0}
            />
          ))
        ) : (
          <Box sx={{ 
            padding: isMobile ? "30px 16px" : "40px 20px", 
            textAlign: "center", 
            borderRadius: "10px" 
          }}>
            <Typography sx={{ 
              ...theme.typography.variable.defaultRegular100, 
              fontSize: isMobile ? "13px" : "16px",
              color: theme.palette.etc.text5 
            }}>
              해당 카테고리에 상품이 없습니다.
            </Typography>
          </Box>
        )}
      </Stack>

      {/* 선택하기 버튼 */}
      <Button
        fullWidth
        variant="contained"
        disabled={!selectedProduct || !selectedReceiver}
        onClick={handleSelectClick}
        sx={{
          height: isMobile ? "44px" : "50px",
          mt: isMobile ? "20px" : "30px",
          backgroundColor: theme.palette.brand.primary,
          ...theme.typography.variable.defaultBold100,
          fontSize: isMobile ? "14px" : "16px",
          "&:hover": { backgroundColor: theme.palette.brand.primary },
          "&:disabled": { backgroundColor: theme.palette.gray.G20, color: theme.palette.etc.text8 }
        }}
      >
        선택하기
      </Button>

      {/* 필명 검색 모달 */}
      <SearchReceiverModal
        open={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        selectedReceiver={selectedReceiver}
        onSelect={handleReceiverSelect}
      />

      {/* 선물 결제 모달 */}
      <GiftPaymentModal
        open={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        product={selectedProduct}
        receiver={selectedReceiver}
      />

      {/* 선물 완료 모달 */}
      <GiftCompleteModal open={completeModalOpen} onClose={handleCompleteClose} />
    </Box>
  );
};

export default SendGiftPage;