"use client";

import { useEffect, useLayoutEffect, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { loadTossPayments } from "@tosspayments/tosspayments-sdk";
import { useSession } from "next-auth/react";

import useHomeStore from "@/store/homeStore";
import usePageTitleStore from "@/store/pageTitleStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

import { AgreementSection, ProductCard, TossPaySuccessModal } from "./_components";

const clientKey = process.env.NEXT_PUBLIC_TOSS_BILLING_CLIENT_KEY;

export default function AgreePage() {
  const theme = useTheme();
  const { data: session } = useSession();
  const isMobile = useIsMobile();
  const setPayInfo = useHomeStore(state => state.setPayInfo);
  const payInfo = useHomeStore(state => state.payInfo);
  const productId = useHomeStore(state => state.productId);
  const router = useRouter();
  const [data, setData] = useState();
  const [sellerData, setSellerData] = useState();
  const [successModal, setSuccessModal] = useState(false);
  const [checks, setChecks] = useState({
    all: false,
    items: {
      item1: false,
      item2: false,
      item3: false,
      item4: false,
      item5: false
    }
  });
  const [loadingModal, setLoadingModal] = useState(false);
  const homeChannelId = useHomeStore(state => state.homeChannelId);
  const pageTitle = usePageTitleStore(state => state.pageTitle);
  const setPageTitle = usePageTitleStore(state => state.setPageTitle);
  const setTitleLink = usePageTitleStore(state => state.setTitleLink);
  const clearTitleLink = usePageTitleStore(state => state.clearTitleLink);

  useEffect(() => {
    if (!productId) return;

    const fetchProductDetail = async () => {
      try {
        const res = await api.get(`/product/${productId}`);
        if (res?.data?.returnCode === 200) {
          const product = res.data.data;

          setData(product);

          if (product?.handle) {
            setTitleLink(`/home/channel/${product.handle}`);
          } else {
            setTitleLink(null);
          }
        }
      } catch (err) {
        // console.error("상품 상세 조회 실패", err);
      }
    };

    fetchProductDetail();
  }, [productId]);

  const handleMobileChannelBoxClick = () => {
    const handle = data?.handle;
    if (!handle) return;

    router.push(`/home/channel/${handle}`);
  };

  useEffect(() => {
    if (!productId) return;
    const fetchSellerInfo = async () => {
      try {
        const res = await api.get(`/product/seller-info?channelId=${homeChannelId}`, {
          headers: { Authorization: `Bearer ${session?.user.accessToken}` }
        });
        if (res?.data.returnCode === 200) {
          setSellerData(res?.data.data);
        }
      } catch (err) {
        // console.error("판매자 정보 조회 실패", err);
      }
    };

    fetchSellerInfo();
  }, [session, productId]);

  // 결제하기
  const handlePayment = async () => {
    if (!productId) return;
    const required = checks.items;
    if (!required.item2 || !required.item3 || !required.item4) {
      useSnackbarStore.getState().showSnackbar("필수약관을 동의 해주세요.");
      return;
    }

    try {
      const res = await api.post(
        "/order/preorder",
        { productId },
        {
          headers: {
            Authorization: `Bearer ${session?.user.accessToken}`
          }
        }
      );
      if (res?.data.returnCode === 200) {
        const { customerKey } = res?.data.data;
        if (!customerKey) return;
        const tossPayments = await loadTossPayments(clientKey);
        const payment = tossPayments.payment({ customerKey });
        payment.requestBillingAuth({
          method: "CARD",
          successUrl: `${window.location.origin}/home/payment/agree#success`,
          failUrl: `${window.location.origin}/home/payment/agree#fail`
        });
        setPayInfo(res?.data.data);
      }
    } catch (err) {
      // console.log(err);
      useSnackbarStore.getState().showSnackbar("결제 요청 실패");
    }
  };

  useLayoutEffect(() => {
    const hash = window.location.hash;
    if (!hash || (hash !== "#success" && hash !== "#fail")) return;

    const run = async () => {
      if (window.location.hash.startsWith("#fail")) {
        useSnackbarStore.getState().showSnackbar("결제 요청 실패");
        return;
      }

      if (window.location.hash === "#success") {
        const params = new URLSearchParams(window.location.search);

        const customerKey = params.get("customerKey");
        const authKey = params.get("authKey");

        if (!payInfo?.orderId || !customerKey || !authKey) return;

        setLoadingModal(true);
        try {
          const res = await api.post(
            "/order/confirm-billing ",
            {
              orderId: payInfo?.orderId,
              customerKey,
              authKey
            },
            {
              headers: {
                Authorization: `Bearer ${session?.user.accessToken}`
              }
            }
          );

          if (res?.data.returnCode === 200) {
            setLoadingModal(false);
            setSuccessModal(true);
            useSnackbarStore.getState().showSnackbar("정기결제가 설정되었습니다.");
          }
        } catch (err) {
          setLoadingModal(false);
          console.log(err);
          useSnackbarStore.getState().showSnackbar("결제 실패 다시 시도해주세요.");
        }
      }
    };

    run();
  }, []);

  return (
    <Box
      sx={{
        ...theme.layouts.flexColumn,
        padding: "40px 0",
        height: isMobile ? "calc(100vh - 66px)" : "calc(100vh - 72px)",
        boxSizing: "border-box",
        [theme.breakpoints.down("md")]: {
          padding: 0,
          paddingBottom: "100px"
        }
      }}
    >
      {isMobile && (
        <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "10px", margin: "0 auto 20px" }}>
          <Box
            onClick={handleMobileChannelBoxClick}
            sx={{
              width: "50px",
              height: "50px",
              borderRadius: "10px",
              overflow: "hidden",
              position: "relative",
              backgroundColor: "#ddd",
              [theme.breakpoints.down("md")]: {
                borderRadius: "8px",
                width: "50px",
                height: "50px"
              }
            }}
          >
            <Image
              src={sellerData?.channelImage ? sellerData?.channelImage : "/img-channel-default.png"}
              alt="프로필이미지"
              fill
              priority
              style={{ objectFit: "cover" }}
            />
          </Box>

          <Box sx={{ ...theme.layouts.flexColumn, gap: "6px" }}>
            <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.xxlBold100,
                  [theme.breakpoints.down("md")]: {
                    fontSize: "18px"
                  }
                }}
              >
                {data?.channelName ?? "채널 이름"}
              </Typography>
            </Box>
            <Typography
              sx={{
                ...theme.typography.variable.defaultRegular100,
                color: theme.palette.etc.text7,
                [theme.breakpoints.down("md")]: {
                  fontSize: "14px"
                }
              }}
            >
              {data?.handle ?? "@핸들"}
            </Typography>
          </Box>
        </Box>
      )}
      {loadingModal && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "rgba(255,255,255,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 8000,
            textAlign: "center"
          }}
        >
          결제 확인중입니다...
        </Box>
      )}
      <Stack
        sx={{
          maxWidth: "720px",
          width: "100%",
          margin: "auto",
          ...theme.layouts.flexColumn,
          gap: isMobile ? "20px" : "30px",
          height: "100%"
        }}
      >
        <ProductCard item={data} />
        <AgreementSection item={data} sellerItem={sellerData} checks={checks} setChecks={setChecks} />

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", height: isMobile ? "40px" : "50px" }}>
          <Button
            variant="secondary"
            sx={{
              backgroundColor: theme.palette.gray.G22,
              ...theme.typography.variable.defaultMedium100,
              color: theme.palette.etc.text3,
              [theme.breakpoints.down("md")]: {
                borderRadius: "10px"
              }
            }}
            onClick={() => router.push("/home/payment")}
          >
            취소
          </Button>
          <Button
            variant="default"
            sx={{
              ...theme.typography.variable.defaultMedium100,
              [theme.breakpoints.down("md")]: {
                borderRadius: "10px"
              }
            }}
            onClick={handlePayment}
          >
            결제하기
          </Button>
        </Box>
      </Stack>
      <TossPaySuccessModal open={successModal} onClose={() => setSuccessModal(false)} />
    </Box>
  );
}
