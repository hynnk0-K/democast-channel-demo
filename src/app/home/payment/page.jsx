"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Stack, Tab, Tabs, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useHomeStore from "@/store/homeStore";
import usePageTitleStore from "@/store/pageTitleStore";

import api from "@/utils/api";

import { ProductItem } from "./_components";

const tabList = [
  { code: "personal", label: "Standard • 개인" },
  { code: "corporate", label: "Standard • 법인" },
  { code: "student", label: "University • 대학생" }
];
export default function PaymentPage() {
  const theme = useTheme();
  const { data: session, status } = useSession();
  const router = useRouter();
  const isMobile = useIsMobile();
  const [tabValue, setTabValue] = useState("personal"); //'personal(개인)','corporate(법인)','student(대학생)'
  const [paymentData, setPaymentData] = useState({
    channel: {},
    product: []
  });
  const [selProduct, setSelProduct] = useState(null);
  const homeChannelId = useHomeStore(state => state.homeChannelId);
  const setPageTitle = usePageTitleStore(state => state.setPageTitle);
  const setTitleLink = usePageTitleStore(state => state.setTitleLink);

  // 탭 코드와 productType 매핑
  const tabToProductType = {
    personal: "INDIVIDUAL",
    corporate: "CORPORATION",
    student: "UNIVERSITY"
  };

  const filteredProducts = paymentData.product.filter(item => item.productType === tabToProductType[tabValue]);
  useEffect(() => {
    const fetchProductList = async () => {
      try {
        const results = await Promise.allSettled([
          // 채널 소개
          // 채널 콘텐츠 활동 분석
          api.get(`/product/seller-analysis?channelId=${homeChannelId}`),
          // 상품 리스트
          api.get(`/product?channelId=${homeChannelId}`)
        ]);

        const safeGet = result => {
          if (result.status !== "fulfilled") return [];
          const value = result.value?.data;
          if (!value || value.returnCode !== 200) return [];
          return value.data ?? [];
        };

        const channel = safeGet(results[0]);
        setPageTitle(`${channel.channelName}, ${channel.displayName}`);
        setTitleLink(channel?.handle ? `/home/channel/${channel.handle}` : null);
        const product = safeGet(results[1]);

        setPaymentData({ channel, product });
      } catch (err) {
        console.error("상품 데이터 병렬 패치 실패", err);
      }
    };

    if (homeChannelId) fetchProductList();
  }, [homeChannelId]);

  const handleMobileChannelBoxClick = () => {
    const handle = paymentData?.channel?.handle;
    if (!handle) return;
    router.push(`/home/channel/${handle}`);
  };

  // 비로그인시 라우트로 강제 이동했을 경우 막기
  if (status === "loading") return null;

  if (status === "unauthenticated" || !session?.user) {
    if (typeof window !== "undefined") {
      alert("접근 권한이 없습니다.");
      router.back();
    }
    return null;
  }

  const getDateRange = () => {
    const today = new Date();
    const end = new Date(today);
    const start = new Date(today);
    start.setDate(start.getDate() - 30);

    const format = d => `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;

    return `${format(start)}~${format(end)}`;
  };

  const last30Days = getDateRange();

  return (
    <Box
      sx={{
        ...theme.layouts.flexColumn,
        padding: "40px 0",
        overflowY: "auto",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": {
          display: "none"
        },
        [theme.breakpoints.down("md")]: {
          padding: 0,
          paddingBottom: "35px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "&::-webkit-scrollbar": {
            display: "none"
          }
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
              src={paymentData?.channel?.channelImage ? paymentData?.channel?.channelImage : "/img-channel-default.png"}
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
                {paymentData.channel?.channelName}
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
              {paymentData.channel?.handle}
              {/* {data?.profile?.handle} */}
              {/* @핸들 */}
            </Typography>
          </Box>
        </Box>
      )}
      <Box sx={{ margin: "auto", maxWidth: "720px", width: "100%" }}>
        <Stack sx={{ gap: "10px", paddingBottom: "20px", borderBottom: theme.presets.createBorder() }}>
          <Typography sx={{ ...theme.typography.variable.defaultBold150 }}>채널 소개</Typography>
          <Typography
            sx={{
              ...theme.typography.variable.defaultRegular130,
              whiteSpace: "pre-line",
              [theme.breakpoints.down("md")]: {
                ...theme.typography.variable.fix15Regular140
              }
            }}
          >
            {paymentData.channel.introduce}
          </Typography>
        </Stack>
        <Stack sx={{ gap: "10px", padding: "20px 0 30px" }}>
          <Typography sx={{ ...theme.typography.variable.defaultBold150 }}>콘텐츠 활동 분석</Typography>
          <Typography
            sx={{
              ...theme.typography.variable.defaultRegular130,
              whiteSpace: "pre-line",
              lineHeight: "1.6",
              [theme.breakpoints.down("md")]: {
                ...theme.typography.variable.fix15Regular140
              }
            }}
          >
            채널운영자는 최근 30일 간 ({last30Days}){"\n"}• 총 {paymentData.channel.postCount ?? 0}건의 콘텐츠를 발행했습니다.
            {"\n"}• {paymentData.channel.categoryName ?? ""} 콘텐츠를 가장 많이 발행했습니다.
          </Typography>
        </Stack>

        <Box sx={{ width: "100%", borderBottom: theme.presets.createBorder() }}>
          <Tabs
            value={tabValue}
            onChange={(e, newValue) => {
              setTabValue(newValue);
              setSelProduct(null);
            }}
          >
            {tabList.map(v => {
              let disabled = false;

              if (v.code === "corporate" || v.code === "student") {
                disabled = false;
              }

              if (v.code === "personal" && paymentData.product.length === 0) {
                disabled = false;
              }

              return (
                <Tab
                  key={v.code}
                  label={v.label}
                  value={v.code}
                  disabled={disabled}
                  sx={{
                    padding: 0,
                    textTransform: "none",
                    flex: 1,
                    ...theme.typography.variable.defaultMedium140,
                    color: theme.palette.etc.text8,
                    [theme.breakpoints.down("md")]: {
                      ...theme.typography.variable.xsBold100
                    },

                    "&.Mui-selected": {
                      ...theme.typography.variable.defaultBold140,
                      borderColor: disabled ? `${theme.palette.etc.text8} !important` : theme.palette.brand.primary,
                      [theme.breakpoints.down("md")]: {
                        ...theme.typography.variable.xsBold100
                      }
                    },
                    "&.Mui-disabled": {
                      ...theme.typography.variable.defaultMedium140,
                      color: theme.palette.etc.text8,
                      borderColor: `${theme.palette.etc.text8} !important`,
                      [theme.breakpoints.down("md")]: {
                        ...theme.typography.variable.xsBold100
                      }
                    }
                  }}
                />
              );
            })}
          </Tabs>
        </Box>

        <Stack sx={{ marginTop: "30px", gap: "30px" }}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map(v => (
              <ProductItem key={v.productId} item={v} selProduct={selProduct} setSelProduct={setSelProduct} />
            ))
          ) : (
            <Typography sx={{ textAlign: "center", color: theme.palette.etc.text7, padding: "40px 0" }}>
              해당 상품이 없습니다.
            </Typography>
          )}
          <Button
            variant="default"
            sx={{
              height: "50px",
              [theme.breakpoints.down("md")]: {
                height: "40px",
                borderRadius: "10px"
              }
            }}
            onClick={() => {
              if (selProduct) {
                router.push("/home/payment/agree");
              }
            }}
          >
            {selProduct ? "결제하기" : "선택하기"}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
