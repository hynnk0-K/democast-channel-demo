"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Collapse, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import dayjs from "dayjs";
import { ChevronDown, ChevronRight, ChevronUp, Gift } from "lucide-react";
import { useSession } from "next-auth/react";

import api from "@/utils/api";

import { GiftSection } from "../(billing)/_components/giftsection";
import CancelLabel from "../_components/CancelLabel";
import { PrimeEdgeSection, PurchaseModal } from "./_components";

export default function BillingSection({ onUseSuccess, onRefundSuccess }) {
  const theme = useTheme();
  const router = useRouter();
  const isMobile = useIsMobile();
  const [pushOpen, setPushOpen] = useState(false);
  const { data: session } = useSession();
  const [data, setData] = useState([]);
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);

  const fetchBilling = async () => {
    try {
      const res = await api.get("/my/order", {
        headers: { Authorization: `Bearer ${session?.user.accessToken}` }
      });
      const { data, returnCode } = res.data;
      if (returnCode === 200) setData(data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (session) fetchBilling();
  }, [session]);

  // 선물하기 버튼 클릭 핸들러
  const handleSendGiftClick = () => {
    router.push("/home/settings/gift");
  };

  return (
    <Stack sx={{ gap: "10px" }}>
      <Typography
        sx={{
          ...theme.typography.variable.xlBold100,
          fontSize: isMobile ? "1rem" : "1.25rem",
          color: theme.palette.etc.text2
        }}
      >
        결제
      </Typography>
      <Stack
        sx={{
          border: theme.presets.createBorder(),
          borderRadius: isMobile ? "16px" : "10px",
          padding: isMobile ? "0 10px" : "20px 30px",
          gap: isMobile ? "20px" : "40px",
          backgroundColor: theme.palette.background.default
        }}
      >
        <Stack>
          {/* 구독 결제 내역 */}
          <Accordion disableGutters elevation={0} defaultExpanded={false} sx={{ "&::before": { display: "none" } }}>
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
              구독 결제 내역
            </AccordionSummary>
            <AccordionDetails sx={{ padding: isMobile ? "0" : "20px 0 0" }}>
              <Box
                sx={{
                  ...theme.layouts.flexContainerBetween,
                  gap: "12px",
                  padding: isMobile ? "15px 0 15px 10px" : "5px 0 5px 10px",
                  cursor: "pointer"
                }}
                onClick={() => setPushOpen(prev => !prev)}
              >
                <Box
                  sx={{
                    width: isMobile ? "30px" : "32px",
                    height: isMobile ? "30px" : "32px",
                    borderRadius: "6px",
                    overflow: "hidden",
                    position: "relative",
                    flexShrink: 0,
                    padding: "4px",
                    boxSizing: "border-box",
                    backgroundColor: theme.palette.gray.G18,
                    ...theme.layouts.flexContainerCenter
                  }}
                >
                  <Image
                    src="/icon-billing.svg"
                    alt="구독 채널 알림 아이콘"
                    width={isMobile ? 22 : 24}
                    height={isMobile ? 22 : 24}
                  />
                </Box>
                <Typography
                  sx={{
                    ...theme.typography.variable.lgBold120,
                    fontSize: isMobile ? "13px" : "1.125rem",
                    color: theme.palette.etc.text5
                  }}
                >
                  구독 채널 {data?.length > 0 && <span style={{ color: theme.palette.brand.primary }}>{data?.length}</span>}
                </Typography>
                <Box
                  sx={{
                    marginLeft: "auto",
                    ...theme.layouts.flexAlignCenter,
                    gap: "4px"
                  }}
                >
                  {isMobile && (
                    <Typography
                      sx={{
                        ...theme.typography.variable.xsRegular100,
                        fontSize: isMobile ? "12px" : "0.875rem",
                        color: isMobile ? theme.palette.etc.textBlack : theme.palette.etc.text8
                      }}
                    >
                      상세보기
                    </Typography>
                  )}
                  {pushOpen ? (
                    <ChevronUp strokeWidth={1.5} size={isMobile ? 18 : 24} color={theme.palette.etc.textBlack} />
                  ) : (
                    <ChevronDown strokeWidth={1.5} size={isMobile ? 18 : 24} color={theme.palette.etc.textBlack} />
                  )}
                </Box>
              </Box>

              <Collapse in={pushOpen}>
                <Stack sx={{ marginTop: isMobile ? "8px" : "0" }}>
                  {data?.map(item => (
                    <Box
                      key={item.channelId}
                      sx={{
                        ...theme.layouts.flexContainerBetween,
                        padding: isMobile ? "10px 0 10px 10px" : "11px 20px",
                        cursor: "pointer",
                        gap: "10px",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        transition: "background-color 0.1s ease",
                        "&:hover": { backgroundColor: theme.palette.gray.G12 }
                      }}
                      onClick={() => router.push(`/home/settings/subscription/${item?.orderId}`)}
                    >
                      <Box
                        sx={{
                          width: isMobile ? "30px" : "40px",
                          height: isMobile ? "30px" : "40px",
                          borderRadius: isMobile ? "10px" : "6px",
                          overflow: "hidden",
                          position: "relative",
                          flexShrink: 0,
                          ...(!item.channelImage ? { backgroundColor: "#D9D9D9" } : {})
                        }}
                      >
                        {/* {item.channelImage && ( */}
                        <Image
                          src={item.channelImage || "/img-channel-default.png"}
                          alt="채널이미지"
                          fill
                          style={{ objectFit: "cover" }}
                        />
                        {/* )} */}
                      </Box>
                      <Stack sx={{ gap: isMobile ? "6px" : "10px", flex: 1, minWidth: 0 }}>
                        <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "6px" }}>
                          <Typography
                            sx={{
                              ...theme.typography.variable.defaultMedium120,
                              fontSize: isMobile ? "0.75rem" : "1rem",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap"
                            }}
                          >
                            {item.channelUserDisplayName
                              ? `${item.channelName},${item.channelUserDisplayName}`
                              : item.channelName}
                          </Typography>
                          <Image src="/icon-premium-badge.svg" alt="유료회원뱃지" width={14} height={14} />
                          {!isMobile && item.cancelYn === "Y" && <CancelLabel />}
                        </Box>
                        <Typography
                          sx={{
                            ...theme.typography.variable.smRegular100,
                            fontSize: isMobile ? "0.75rem" : "0.875rem",
                            color: theme.palette.etc.text8
                          }}
                        >
                          구독일{" "}
                          <span style={{ color: theme.palette.etc.textBlack }}>
                            {dayjs(item?.subscribeStartAt).format("YYYY.MM.DD")}
                          </span>
                        </Typography>
                      </Stack>
                      <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "4px", flexShrink: 0 }}>
                        <Typography
                          sx={{
                            ...theme.typography.variable.smRegular100,
                            fontSize: isMobile ? "0.75rem" : "0.875rem",
                            color: theme.palette.etc.textBlack
                          }}
                        >
                          구독관리
                        </Typography>
                        <ChevronRight size={isMobile ? 16 : 16} strokeWidth={1.75} />
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Collapse>
            </AccordionDetails>
          </Accordion>

          {/* Prime Edge 상품 구매/결제내역 */}
          <PrimeEdgeSection onUseSuccess={onUseSuccess} onRefundSuccess={onRefundSuccess} />

          {/* 선물함 */}
          <GiftSection onUseSuccess={onUseSuccess} />
        </Stack>

        {/* 하단 버튼 영역 */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: isMobile ? "10px" : "20px",
            paddingBottom: isMobile ? "16px" : "0"
          }}
        >
          <Button
            variant="outlined"
            onClick={handleSendGiftClick}
            sx={{
              border: isMobile ? "none" : theme.presets.createBorder(),
              color: theme.palette.etc.textBlack,
              bgcolor: isMobile ? theme.palette.gray.G12 : "transparent",
              ...theme.layouts.flexContainerCenter,
              gap: "8px",
              height: isMobile ? "44px" : "50px",
              borderRadius: isMobile ? "10px" : "4px"
            }}
          >
            <Gift strokeWidth={1.5} size={isMobile ? 20 : 24} color={theme.palette.etc.text2} />
            <span style={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "14px" : "1rem" }}>선물하기</span>
          </Button>
          <Button
            variant="outlined"
            sx={{
              border: isMobile ? "none" : theme.presets.createBorder(),
              color: theme.palette.etc.textBlack,
              bgcolor: isMobile ? theme.palette.gray.G12 : "transparent",
              ...theme.layouts.flexContainerCenter,
              gap: "8px",
              height: isMobile ? "44px" : "50px",
              borderRadius: isMobile ? "10px" : "4px"
            }}
            onClick={() => setPurchaseModalOpen(true)}
          >
            <Image
              src="/icon-prime-billing.svg"
              alt="Prime Edge 상품 구매 아이콘"
              width={isMobile ? 20 : 24}
              height={isMobile ? 20 : 24}
            />
            <span style={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "14px" : "1rem" }}>
              <span style={{ color: theme.palette.brand.primary }}>Prime Edge</span> 상품 구매하기
            </span>
          </Button>
        </Box>
      </Stack>
      <PurchaseModal open={purchaseModalOpen} onClose={() => setPurchaseModalOpen(false)} />
    </Stack>
  );
}
