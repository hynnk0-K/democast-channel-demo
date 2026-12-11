// app/home/settings/(billing)/_components/UseProductModal.jsx
"use client";

import { useState } from "react";

import Image from "next/image";

import { Box, Button, Collapse, Dialog, FormControl, MenuItem, Select, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useSession } from "next-auth/react";

import useSettingsStore from "@/store/settingsStore";

// app/home/settings/(billing)/_components/UseProductModal.jsx

const SelectIcon = ({ ...props }) => <ChevronDown {...props} strokeWidth={1.5} size={24} stroke="var(--text-G5)" />;

export default function UseProductModal({ open, onClose, order, category, onSuccess }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const { data: session } = useSession();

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
    PRIME_SUBSCRIBE: "1회",
    PRIME_CHANNEL: "1회",
    PRIME_APP_PUSH: count => `${count}건`
  };

  const MODAL_CONFIG = {
    PRIME_SUBSCRIBE: {
      title: "지금 바로 구독자 수를 늘려보세요!",
      notice: "사용 후에는 변경이나 취소가 불가합니다.",
      needChannelSelect: true
    },
    PRIME_CHANNEL: {
      title: "채널을 추가해 콘텐츠 영역을 확장하세요!",
      notice: "사용 후에는 변경이나 취소가 불가합니다.",
      needChannelSelect: true
    },
    PRIME_APP_PUSH: {
      title: "푸시 알림으로 빠르게 구독자를 늘리세요!",
      notice: "사용 후에는 변경이나 취소가 불가합니다.",
      needChannelSelect: true
    }
  };

  const [benefitOpen, setBenefitOpen] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { usePrimeOrder } = useSettingsStore();

  // session에서 채널 리스트 가져오기
  const channelList = session?.user?.channelList || [];

  const iconConfig = CATEGORY_ICON[category];
  const label = CATEGORY_LABEL[category];
  const config = MODAL_CONFIG[category];
  const unit =
    typeof CATEGORY_UNIT[category] === "function" ? CATEGORY_UNIT[category](order?.applyCount || 200) : CATEGORY_UNIT[category];

  // 채널 선택 표시 여부 (PRIME_SUBSCRIBE일 때만)
  const showChannelSelect = config?.needChannelSelect;

  const handleUse = async () => {
    if (config?.needChannelSelect && channelList.length > 1 && !selectedChannel) {
      alert("채널을 선택해주세요.");
      return;
    }

    setIsSubmitting(true);
    try {
      await usePrimeOrder({
        orderId: order.orderId,
        channelId: config?.needChannelSelect ? selectedChannel || channelList[0]?.channelId : null
      });

      onClose();
      onSuccess?.(label);
    } catch (error) {
      console.error("상품 사용 실패:", error);
      alert("상품 사용에 실패했습니다.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!open || !order || !category) return null;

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
          borderRadius: "16px",
          padding: "30px 20px",
          width: "600px",
          maxWidth: "600px",
          margin: 0,

          // 모바일
          [theme.breakpoints.down("md")]: {
            top: "auto",
            bottom: 10,
            left: "50%",
            right: "auto",
            transform: "translateX(-50%)",
            width: "calc(100% - 20px)",
            maxWidth: "calc(100% - 20px)",
            maxHeight: "calc(100vh - 120px)",
            borderRadius: "20px",
            padding: "24px 20px",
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
      <Stack sx={{ gap: isMobile ? "20px" : "20px" }}>
        {/* 타이틀 */}
        <Typography
          sx={{
            ...theme.typography.variable.xxxlBold100,
            fontSize: isMobile ? "1rem" : "1.625rem",
            textAlign: "center",
            fontWeight: 700
          }}
        >
          {config?.title}
        </Typography>

        {/* 상품 정보 카드 */}
        <Stack
          p={isMobile ? "12px" : "20px"}
          gap={isMobile ? "8px" : "10px"}
          sx={{ bgcolor: theme.palette.gray.G12, borderRadius: "12px" }}
        >
          {/* 상품 정보 박스 */}
          <Box
            sx={{
              p: isMobile ? "12px" : "20px",
              borderRadius: "12px",
              bgcolor: theme.palette.etc.textWhite,
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? "8px" : "12px"
            }}
          >
            {/* 아이콘 + 상품명 + 가격 (가로 배치) */}
            <Box sx={{ display: "flex", alignItems: "center", gap: isMobile ? "10px" : "20px" }}>
              <Box
                sx={{
                  width: isMobile ? "36px" : "50px",
                  height: isMobile ? "36px" : "50px",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: iconConfig?.bg,
                  flexShrink: 0
                }}
              >
                {iconConfig?.icon && (
                  <Image src={iconConfig.icon} alt={label} width={isMobile ? 24 : 34} height={isMobile ? 24 : 34} />
                )}
              </Box>
              <Stack direction="column" justifyContent="center" gap="2px">
                <Typography sx={{ fontSize: isMobile ? "13px" : "1.125rem", fontWeight: 500 }}>{label}</Typography>
                <Typography sx={{ fontSize: isMobile ? "15px" : "1.125rem", fontWeight: 700 }}>
                  {order?.discountPrice?.toLocaleString()}원
                  <span style={{ fontSize: isMobile ? "12px" : "14px", fontWeight: 400, color: theme.palette.etc.text8 }}>
                    /{unit}
                  </span>
                </Typography>
              </Stack>
            </Box>

            {/* 혜택 펼치기 */}
            <Box
              sx={{
                bgcolor: theme.palette.gray.G12,
                borderRadius: "8px",
                padding: isMobile ? "10px 12px" : "12px 16px",
                cursor: "pointer"
              }}
              onClick={() => setBenefitOpen(prev => !prev)}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography sx={{ fontSize: isMobile ? "13px" : "14px", fontWeight: 400, color: theme.palette.etc.text5 }}>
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
                  <Typography sx={{ fontSize: isMobile ? "12px" : "14px", fontWeight: 400, color: theme.palette.etc.text8 }}>
                    • 최대 구독자수가 +50명 증가
                  </Typography>
                </Box>
              </Collapse>
            </Box>
          </Box>

          {/* 유의사항 */}
          <Box sx={{ px: isMobile ? "4px" : "10px" }}>
            <Typography sx={{ fontSize: isMobile ? "11px" : "14px", fontWeight: 400, color: theme.palette.etc.text8 }}>
              • {config?.notice}
            </Typography>
          </Box>
        </Stack>

        {/* 채널 선택 */}
        {showChannelSelect && (
          <FormControl fullWidth>
            <Select
              value={selectedChannel}
              onChange={e => setSelectedChannel(e.target.value)}
              IconComponent={SelectIcon}
              displayEmpty
              MenuProps={{
                PaperProps: {
                  className: "select-menu-paper",
                  sx: {
                    boxShadow: "none",
                    border: theme.presets.createBorder(),
                    borderRadius: "10px",
                    maxWidth: isMobile ? "330px" : "560px",
                    maxHeight: isMobile ? "132px" : "none"
                  }
                },
                MenuListProps: {
                  className: "select-menu-list",
                  sx: {
                    padding: "4px 0",
                    maxHeight: isMobile ? "132px" : "160px",
                    overflowY: isMobile ? "auto" : "auto",
                    WebkitOverflowScrolling: "touch",
                    "& .MuiMenuItem-root": {
                      fontSize: isMobile ? "12px" : "14px",
                      minHeight: isMobile ? "30px" : "36px",
                      height: isMobile ? "30px" : "36px",
                      padding: "0 12px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    },
                    "& .MuiMenuItem-root .MuiTypography-root": {
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }
                  }
                },
                anchorOrigin: {
                  vertical: "bottom",
                  horizontal: "center"
                },
                transformOrigin: {
                  vertical: "top",
                  horizontal: "center"
                },
                slotProps: {
                  paper: {
                    style: {
                      width: "var(--select-width)"
                    }
                  }
                }
              }}
              sx={{
                borderRadius: "8px",
                fontSize: isMobile ? "12px" : "14px",
                fontWeight: 500,
                color: theme.palette.etc.text5,
                height: isMobile ? "44px" : "50px",
                "--select-width": "100%",

                "& .MuiSelect-select": {
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  paddingRight: "32px !important"
                },

                "& .MuiSelect-icon": {
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)"
                },

                "& .MuiOutlinedInput-notchedOutline": {
                  border: "1px solid #e5e5e5 !important",
                  borderRadius: "8px"
                },

                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#e5e5e5 !important"
                },

                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#e5e5e5 !important",
                  boxShadow: "none"
                }
              }}
            >
              <MenuItem value="" disabled>
                채널선택
              </MenuItem>
              {channelList.map(channel => (
                <MenuItem key={channel.channelId} value={channel.channelId}>
                  {channel.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {/* 안내 문구 */}
        <Box>
          <Typography
            sx={{
              fontSize: isMobile ? "0.875rem" : "1rem",
              fontWeight: 400,
              textAlign: "center",
              lineHeight: 1.6,
              color: theme.palette.etc.text5
            }}
          >
            <b style={{ fontWeight: 700 }}>[사용하기]</b>를 누르면 지금 바로 시작됩니다.
            <br />
            진행하시겠습니까?
          </Typography>
        </Box>

        {/* 버튼 */}
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <Button
            variant="outlined"
            sx={{
              fontSize: isMobile ? "0.875rem" : "1rem",
              fontWeight: 500,
              padding: isMobile ? "12px" : "16px",
              height: isMobile ? "44px" : "52px",
              borderRadius: "8px",
              border: theme.presets.createBorder(),
              color: theme.palette.etc.text5,
              "&:hover": {
                border: theme.presets.createBorder(),
                backgroundColor: theme.palette.gray.G12
              }
            }}
            onClick={onClose}
          >
            취소
          </Button>
          <Button
            variant="contained"
            sx={{
              fontSize: isMobile ? "0.875rem" : "1rem",
              fontWeight: 500,
              padding: isMobile ? "12px" : "16px",
              height: isMobile ? "44px" : "52px",
              borderRadius: "8px",
              backgroundColor: theme.palette.brand.primary,
              color: "#fff",
              "&:hover": {
                backgroundColor: theme.palette.brand.primary
              },
              "&.Mui-disabled": {
                backgroundColor: theme.palette.gray.G20,
                color: theme.palette.etc.text8
              }
            }}
            onClick={handleUse}
            disabled={isSubmitting}
          >
            {isSubmitting ? "처리 중..." : "사용하기"}
          </Button>
        </Box>
      </Stack>
    </Dialog>
  );
}
