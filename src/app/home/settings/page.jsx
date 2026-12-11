// app/home/settings/page.jsx
"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useHomeStore from "@/store/homeStore";
import useSettingsStore from "@/store/settingsStore";
import useSnackbarStore from "@/store/snackbarStore";
import useThemeStore from "@/store/useThemeStore";

import { BillingSection } from "./(billing)";
import { ConfirmModal } from "./(billing)/_components";
import { NotificationSection } from "./(notification)";
import { SubscriptionSection } from "./(subscription)";

// app/home/settings/page.jsx

// app/home/settings/page.jsx

// app/home/settings/page.jsx

export default function SettingsPage() {
  const theme = useTheme();
  const { data: session, status } = useSession();
  const isMobile = useIsMobile();
  const closeFooter = useHomeStore(state => state.closeFooter);
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = useThemeStore(state => state.mode);

  const { confirmOrder, fetchAllPrimeOrders } = useSettingsStore();

  // 모달 상태
  const [paymentSuccessModal, setPaymentSuccessModal] = useState(false);
  const [useSuccessModal, setUseSuccessModal] = useState(false);
  const [useSuccessLabel, setUseSuccessLabel] = useState("");
  const [refundSuccessModal, setRefundSuccessModal] = useState(false);

  useEffect(() => {
    closeFooter();
  }, [session]);

  // 토스 결제 콜백 처리
  useEffect(() => {
    const payment = searchParams.get("payment");
    if (!payment) return;

    const handlePaymentCallback = async () => {
      if (payment === "fail") {
        useSnackbarStore.getState().showSnackbar("결제에 실패했습니다.");
        router.replace("/home/settings");
        return;
      }

      if (payment === "success") {
        const orderId = searchParams.get("orderId");
        const amount = searchParams.get("amount");
        const paymentKey = searchParams.get("paymentKey");

        if (!orderId || !amount || !paymentKey) {
          console.error("누락된 파라미터:", { orderId, amount, paymentKey });
          useSnackbarStore.getState().showSnackbar("결제 정보가 올바르지 않습니다.");
          router.replace("/home/settings");
          return;
        }

        try {
          await confirmOrder({
            orderId,
            orderAmt: Number(amount),
            paymentKey
          });

          setPaymentSuccessModal(true);
          await fetchAllPrimeOrders();
        } catch (error) {
          console.error("결제 확인 실패:", error);
          if (error.response) {
            console.error("에러 응답:", error.response.data);
          }
          useSnackbarStore.getState().showSnackbar("결제 확인에 실패했습니다.");
        } finally {
          router.replace("/home/settings");
        }
      }
    };

    handlePaymentCallback();
  }, [searchParams, confirmOrder, fetchAllPrimeOrders]);

  // 사용하기 성공 핸들러
  const handleUseSuccess = label => {
    setUseSuccessLabel(label);
    setUseSuccessModal(true);
    fetchAllPrimeOrders();
  };

  // 환불하기 성공 핸들러
  const handleRefundSuccess = () => {
    setRefundSuccessModal(true);
    fetchAllPrimeOrders();
  };

  if (status === "loading") return null;

  if (status === "unauthenticated" || !session?.user) {
    if (typeof window !== "undefined") {
      alert("접근 권한이 없습니다.");
      router.back();
    }
    return null;
  }

  return (
    <Box
      sx={{
        display: "flex",
        scrollbarGutter: "stable",
        overflowY: isMobile ? "visible" : "auto",
        maxHeight: isMobile ? "none" : "calc(100vh - 72px)",
        padding: isMobile ? "0 0 60px 0" : "40px 0"
      }}
    >
      <Stack sx={{ gap: isMobile ? "20px" : "50px", maxWidth: "720px", width: "100%", margin: "auto" }}>
        <Stack sx={{ gap: "10px" }}>
          <Typography
            sx={{
              ...theme.typography.variable.xlBold100,
              fontSize: isMobile ? "1rem" : "1.25rem",
              color: theme.palette.etc.text2
            }}
          >
            MY
          </Typography>
          <Box
            sx={{
              border: theme.presets.createBorder(),
              borderRadius: isMobile ? "16px" : "10px",
              ...theme.layouts.flexContainerBetween,
              padding: isMobile ? "10px" : "20px 30px",
              gap: "10px",
              backgroundColor: theme.palette.background.default
            }}
          >
            <Box
              sx={{
                width: isMobile ? "40px" : "60px",
                height: isMobile ? "40px" : "60px",
                borderRadius: "50%",
                overflow: "hidden",
                position: "relative",
                flexShrink: 0
              }}
            >
              <Image
                src={session?.user.imagePath ?? "/img-channel-default.png"}
                alt="프로필이미지"
                fill
                style={{ objectFit: "cover" }}
              />
            </Box>
            <Typography
              sx={{
                ...theme.typography.variable.lgMedium100,
                fontSize: isMobile ? "15px" : "1.125rem",
                color: theme.palette.etc.text2
              }}
            >
              {session?.user.displayName}
            </Typography>
            <Button
              variant="secondary"
              sx={{
                marginLeft: "auto",
                ...theme.typography.variable.defaultMedium100,
                fontSize: isMobile ? "0.75rem" : "1rem",
                backgroundColor: mode === "DARK" ? "#212121" : theme.palette.gray.G22,
                color: theme.palette.etc.text8,
                padding: isMobile ? "14px 18px" : "12px 18px",
                "&:hover": {
                  backgroundColor: theme.palette.brand.primary,
                  color: "#fff"
                }
              }}
              onClick={() => router.push("/home/settings/profile")}
            >
              편집하기
            </Button>
          </Box>
        </Stack>

        <BillingSection onUseSuccess={handleUseSuccess} onRefundSuccess={handleRefundSuccess} />
        <SubscriptionSection />
        <NotificationSection />
      </Stack>

      {/* 결제 완료 모달 */}
      <ConfirmModal
        open={paymentSuccessModal}
        onClose={() => setPaymentSuccessModal(false)}
        title="상품이 결제되었습니다."
        message={
          isMobile ? (
            <>
              설정 {">"} 결제 {">"} Prime Edge 상품 구매/
              <br />
              결제내역에서 확인하실 수 있습니다.
            </>
          ) : (
            <>
              설정 {">"} 결제 {">"} Prime Edge 상품 구매/결제내역에서
              <br />
              확인하실 수 있습니다.
            </>
          )
        }
      />

      {/* 사용 완료 모달 */}
      <ConfirmModal
        open={useSuccessModal}
        onClose={() => setUseSuccessModal(false)}
        title="[Prime Edge]"
        message={<>&apos;{useSuccessLabel}&apos; 상품이 적용되었습니다.</>}
      />

      {/* 환불 완료 모달 */}
      <ConfirmModal
        open={refundSuccessModal}
        onClose={() => setRefundSuccessModal(false)}
        title={isMobile ? "환불신청 완료" : "환불신청이 완료되었습니다."}
        message={
          isMobile ? (
            <>
              요청하신 내용이 접수되었습니다.
              <br />
              최대 5영업일 이내에 결과를 안내드립니다.
              <br />
              <br />
              고객센터 : 00-0000-0000
            </>
          ) : (
            <>
              요청 내역은 안전하게 접수되었으며, 최대 5영업일 이내
              <br />
              처리 후 결과를 안내드리겠습니다.
              <br />
              문의 사항은 고객센터로 언제든지 연락 주세요.
              <br />
              (고객센터 안내 : 0000-0000)
            </>
          )
        }
      />
    </Box>
  );
}
