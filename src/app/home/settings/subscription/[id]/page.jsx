"use client";

import { useEffect, useLayoutEffect, useState } from "react";

import { useParams, useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import CancelSubscriptionModal from "@/app/home/settings/_components/CancelSubscriptionModal";

import useIsMobile from "@/hooks/useIsMobile";
import { loadTossPayments } from "@tosspayments/tosspayments-sdk";
import dayjs from "dayjs";
import { ArrowRight } from "lucide-react";
import { useSession } from "next-auth/react";

import useSettingsStore from "@/store/settingsStore";
import useSnackbarStore from "@/store/snackbarStore";

import { formatToKST } from "@/utils/date";

import { ReceiptModal } from "./_components";

const clientKey = process.env.NEXT_PUBLIC_TOSS_BILLING_CLIENT_KEY;

export default function SubscriptionManagePage() {
  const theme = useTheme();
  const { data: session, status } = useSession();
  const { id } = useParams();
  const router = useRouter();
  const isMobile = useIsMobile();

  const [receiptModal, setReceiptModal] = useState(false);
  const [receiptSrc, setReceiptSrc] = useState(null);
  const [cancelModal, setCancelModal] = useState(false);

  const { subscriptionDetail, fetchSubscriptionDetail, fetchCustomerKey, updateBillingKey, isLoading } = useSettingsStore();

  // 구독 상세 조회
  useEffect(() => {
    if (session && id) {
      fetchSubscriptionDetail(id);
    }
  }, [session, id]);

  // 결제 수단 변경 콜백 처리
  useLayoutEffect(() => {
    const hash = window.location.hash;
    if (!hash || (hash !== "#success" && hash !== "#fail")) return;

    const run = async () => {
      if (hash === "#fail") {
        useSnackbarStore.getState().showSnackbar("결제 수단 변경 실패");
        window.history.replaceState(null, "", `/home/settings/subscription/${id}`);
        return;
      }

      if (hash === "#success") {
        const params = new URLSearchParams(window.location.search);
        const customerKey = params.get("customerKey");
        const authKey = params.get("authKey");

        if (!customerKey || !authKey) return;

        try {
          await updateBillingKey({ orderId: id, customerKey, authKey });
          useSnackbarStore.getState().showSnackbar("결제 수단이 변경되었습니다.");
          window.history.replaceState(null, "", `/home/settings/subscription/${id}`);
          router.refresh();
        } catch (err) {
          // console.log(err);
          useSnackbarStore.getState().showSnackbar("결제 수단 변경 실패 다시 시도해주세요.");
        }
      }
    };

    run();
  }, [id]);

  // 비로그인시 라우트로 강제 이동했을 경우 막기
  if (status === "loading") return null;

  if (status === "unauthenticated" || !session?.user) {
    if (typeof window !== "undefined") {
      alert("접근 권한이 없습니다.");
      router.back();
    }
    return null;
  }

  const data = subscriptionDetail || {};

  const handleReceipt = src => {
    setReceiptSrc(src);
    setReceiptModal(true);
  };

  const handleCancel = () => {
    setCancelModal(true);
  };

  const handlePaymentChange = async () => {
    try {
      const customerKey = await fetchCustomerKey();
      if (!customerKey) return;

      const tossPayments = await loadTossPayments(clientKey);
      const payment = tossPayments.payment({ customerKey });

      payment.requestBillingAuth({
        method: "CARD",
        successUrl: `${window.location.origin}/home/settings/subscription/${id}#success`,
        failUrl: `${window.location.origin}/home/settings/subscription/${id}#fail`
      });
    } catch (err) {
      // console.log(err);
      useSnackbarStore.getState().showSnackbar("결제 수단 변경 실패");
    }
  };

  return (
    <Box
      sx={{
        ...theme.layouts.flexColumn,
        minHeight: "calc(100vh - 72px)",
        padding: "40px  0",
        scrollbarGutter: "stable",
        [theme.breakpoints.down("md")]: {
          padding: "0 0 45px"
        }
      }}
    >
      <Box
        sx={{
          ...theme.layouts.flexColumn,
          gap: isMobile ? "10px" : "20px",
          margin: "auto",
          maxWidth: "720px",
          width: "100%",
          flexGrow: 1
        }}
      >
        <Typography
          sx={{
            ...theme.typography.variable.xlBold100,
            color: theme.palette.etc.text2,
            p: isMobile ? "7.5px 0" : "auto",
            [theme.breakpoints.down("md")]: {
              fontSize: "15px"
            }
          }}
        >
          현재 사용중인 이용권
        </Typography>

        <Stack
          sx={{
            gap: "10px",
            backgroundColor: theme.palette.gray.G12,
            padding: "20px",
            borderRadius: "16px"
          }}
        >
          <Box sx={{ ...theme.layouts.flexAlignCenter, width: "100%" }}>
            <Typography
              sx={{
                ...theme.typography.variable.smBold100,
                [theme.breakpoints.down("md")]: {
                  fontSize: "12px"
                }
              }}
            >
              월간 정기 구독
            </Typography>
            <Box
              sx={{
                ...theme.layouts.flexContainerCenter,
                gap: isMobile ? "8px" : "20px",
                flexGrow: 1,
                marginLeft: isMobile ? 0 : "-90px",
                [theme.breakpoints.down("md")]: {
                  justifyContent: "flex-end"
                }
              }}
            >
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular100,
                  textDecoration: "line-through"
                }}
              >
                정가 {data?.originalPrice?.toLocaleString("ko-KR")}원
              </Typography>
              <ArrowRight strokeWidth={1.5} size={isMobile ? 20 : 24} color={theme.palette.etc.text2} />
              <Typography
                sx={{
                  ...theme.typography.variable.xlBold100,
                  [theme.breakpoints.down("md")]: {
                    fontSize: "14px"
                  }
                }}
              >
                {data?.discountPrice?.toLocaleString("ko-KR")}원
                <span style={{ ...theme.typography.variable.smRegular100, marginLeft: "4px" }}>/월</span>
              </Typography>
            </Box>
          </Box>
          <Box sx={{ padding: "10px 20px", backgroundColor: theme.palette.background.paper, borderRadius: "10px" }}>
            <Typography
              sx={{
                ...theme.typography.variable.smRegular150,
                [theme.breakpoints.down("md")]: {
                  fontSize: "12px"
                }
              }}
            >
              혜택
            </Typography>
            <Typography
              sx={{
                ...theme.typography.variable.smRegular140,
                color: isMobile ? theme.palette.etc.text5 : theme.palette.etc.text11,
                whiteSpace: "pre-line",
                marginTop: "4px",
                [theme.breakpoints.down("md")]: {
                  fontSize: "12px"
                }
              }}
            >
              {data?.description}
            </Typography>
          </Box>
        </Stack>

        <Stack>
          <Box sx={{ ...theme.layouts.flexContainerBetween, height: isMobile ? "24px" : "32px" }}>
            <Typography
              sx={{
                ...theme.typography.variable.smRegular140,
                color: theme.palette.etc.text8,
                [theme.breakpoints.down("md")]: { fontSize: "14px" }
              }}
            >
              구독일
            </Typography>
            <Typography
              sx={{
                ...theme.typography.variable.defaultSemiBold120,
                [theme.breakpoints.down("md")]: { fontSize: "14px", fontWeight: 400 }
              }}
            >
              {formatToKST(data?.subscribeStartAt)}
            </Typography>
          </Box>
          <Box sx={{ ...theme.layouts.flexContainerBetween, height: isMobile ? "24px" : "32px" }}>
            <Typography
              sx={{
                ...theme.typography.variable.smRegular140,
                color: theme.palette.etc.text8,
                [theme.breakpoints.down("md")]: { fontSize: "14px" }
              }}
            >
              혜택기간
            </Typography>
            <Typography
              sx={{
                ...theme.typography.variable.defaultSemiBold120,
                [theme.breakpoints.down("md")]: { fontSize: "14px", fontWeight: 400 }
              }}
            >{`${dayjs(data?.subscribeStartAt).format("YYYY.MM.DD")}~${dayjs(data?.subscribeEndAt).format("YYYY.MM.DD")}`}</Typography>
          </Box>
          <Box sx={{ ...theme.layouts.flexContainerBetween, height: isMobile ? "24px" : "32px" }}>
            <Typography
              sx={{
                ...theme.typography.variable.smRegular140,
                color: theme.palette.etc.text8,
                [theme.breakpoints.down("md")]: { fontSize: "14px" }
              }}
            >
              결제금액
            </Typography>
            <Typography
              sx={{ ...theme.typography.variable.defaultSemiBold120, [theme.breakpoints.down("md")]: { fontSize: "14px" } }}
            >
              {data?.orderAmt?.toLocaleString("ko-KR")}원
            </Typography>
          </Box>
        </Stack>

        <Stack sx={{ gap: isMobile ? "10px" : "30px" }}>
          <Typography
            sx={{
              ...theme.typography.variable.xlBold100,
              color: theme.palette.etc.text2,
              paddingBottom: "10px",
              borderBottom: theme.presets.createBorder(theme.palette.etc.textBlack, "0.5px"),
              [theme.breakpoints.down("md")]: {
                fontSize: "15px",
                marginTop: "10px"
              }
            }}
          >
            다음에 사용할 이용권
          </Typography>
          <Stack>
            <Box sx={{ ...theme.layouts.flexContainerBetween, height: isMobile ? "24px" : "32px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular140,
                  color: theme.palette.etc.text8,
                  [theme.breakpoints.down("md")]: { fontSize: "14px" }
                }}
              >
                결제예정일
              </Typography>
              <Typography
                sx={{
                  ...theme.typography.variable.defaultSemiBold120,
                  [theme.breakpoints.down("md")]: { fontSize: "14px", fontWeight: 400 }
                }}
              >
                {data.cancelYn === "Y" ? "해지된 결제 내역입니다." : dayjs(data?.nextPaymentDate).format("YYYY.MM.DD")}
              </Typography>
            </Box>
            <Box sx={{ ...theme.layouts.flexContainerBetween, height: isMobile ? "24px" : "32px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular140,
                  color: theme.palette.etc.text8,
                  [theme.breakpoints.down("md")]: { fontSize: "14px" }
                }}
              >
                결제금액
              </Typography>
              <Typography
                sx={{ ...theme.typography.variable.defaultSemiBold120, [theme.breakpoints.down("md")]: { fontSize: "14px" } }}
              >
                {data?.orderAmt?.toLocaleString("ko-KR")}원
              </Typography>
            </Box>
            <Box sx={{ ...theme.layouts.flexContainerBetween, height: isMobile ? "24px" : "32px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular140,
                  color: theme.palette.etc.text8,
                  [theme.breakpoints.down("md")]: { fontSize: "14px" }
                }}
              >
                결제수단
                <span
                  style={{
                    display: "inline-block",
                    lineHeight: 1,
                    marginLeft: "12px",
                    textAlign: "center",
                    padding: "4px 9px",
                    borderRadius: "2px",
                    maxHeight: "20px",
                    boxSizing: "border-box",
                    border: theme.presets.createBorder(),
                    color: theme.palette.etc.textBlack,
                    ...(data.cancelYn === "Y"
                      ? {
                          color: theme.palette.etc.text8,
                          cursor: "default",
                          backgroundColor: theme.palette.gray.G12,
                          pointerEvents: "none"
                        }
                      : {
                          cursor: "pointer"
                        }),
                    fontSize: isMobile ? "12px" : "14px"
                  }}
                  onClick={handlePaymentChange}
                >
                  변경
                </span>
              </Typography>
              <Typography
                sx={{ ...theme.typography.variable.defaultSemiBold120, [theme.breakpoints.down("md")]: { fontSize: "14px" } }}
              >
                카드(간편)자동결제
              </Typography>
            </Box>
          </Stack>
          <Typography
            sx={{
              marginTop: isMobile ? 0 : "-20px",
              marginLeft: "auto",
              textDecoration: "underline",
              ...theme.typography.variable.smRegular140,
              color: theme.palette.etc.text8,
              cursor: "pointer"
            }}
            onClick={() => handleReceipt(data?.receipt)}
          >
            결제내역보기
          </Typography>
        </Stack>

        <Button
          variant={data.cancelYn === "Y" ? "disabled" : "text"}
          sx={{
            backgroundColor: theme.palette.gray.G22,
            height: "50px",
            color: theme.palette.etc.text8,
            "&:hover": {
              backgroundColor: theme.palette.brand.primary,
              color: "#fff"
            },
            [theme.breakpoints.down("md")]: { marginTop: "auto", height: "40px", fontSize: "12px" }
          }}
          onClick={handleCancel}
        >
          정기 구독 해지
        </Button>
      </Box>
      <ReceiptModal open={receiptModal} onClose={() => setReceiptModal(false)} src={receiptSrc} />
      <CancelSubscriptionModal
        open={cancelModal}
        onclose={() => setCancelModal(false)}
        orderId={data?.orderId}
        channelId={data?.channelId}
      />
    </Box>
  );
}
