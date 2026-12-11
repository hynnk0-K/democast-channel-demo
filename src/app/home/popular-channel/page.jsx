"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronLeft, Plus } from "lucide-react";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";
import useThemeStore from "@/store/useThemeStore";

import api from "@/utils/api";

export default function PopularChannelPage() {
  const theme = useTheme();
  const router = useRouter();
  const isMobile = useIsMobile();
  const isMedia = useMediaQuery(theme.breakpoints.down("md"), { noSsr: true });
  const mode = useThemeStore(state => state.mode);
  const [data, setData] = useState([]);
  const { data: session } = useSession();
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const [categories, setCategories] = useState([]);
  const homeCategoryId = useHomeStore(state => state.homeCategoryId);
  const setSelectedCategoryId = useHomeStore(state => state.setSelectedCategoryId);

  const fetchCategories = async () => {
    try {
      const res = await api.get("/category");
      if (res?.data.returnCode === 200) {
        const list = res.data.data;
        setCategories(list);

        // 고정/가변 항목 생성 (고유 ID 사용)
        const fixedCategories = [
          { categoryId: -4, categoryName: "데모캐스트TV" },
          { categoryId: -5, categoryName: "Editor's Pick" },
          { categoryId: -3, categoryName: "프라임 멤버십" },
          ...(session?.user.accessToken
            ? [
                { categoryId: 0, categoryName: "내관심" },
                { categoryId: -1, categoryName: "구독" }
              ]
            : [])
        ];

        // 데모캐스트TV(-4) -> Editor's Pick(-5) -> 내관심(0) -> 시황(3) -> 기업분석(4) -> 전략(5) -> ETF(6) -> 해외(7) -> 뉴스룸(9) -> 구독(-1) -> 프라임(-3) -> 기타(11)
        const combined = [...fixedCategories, ...list];

        const targetIdOrder = [-4, -5, 0, 3, 4, 5, 6, 7, 9, -1, -3, 11];

        const sorted = targetIdOrder.map(id => combined.find(item => item.categoryId === id)).filter(Boolean);

        setCategories(sorted);

        if (homeCategoryId !== 0) {
          setSelectedCategoryId(-4);
        }
      }
    } catch (err) {
      console.error("카테고리 불러오기 실패", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchChannelAll = async () => {
    try {
      const res = await api.get("/main/popularList");

      if (res.data.returnCode === 200) {
        setData(res.data.data);
      }
    } catch (err) {
      console.error("인기 채널 조회 실패:", err);
    }
  };

  useEffect(() => {
    fetchChannelAll();
  }, []);

  const updateSubscribeUI = (channelId, isSubscribe) => {
    setData(prev => prev.map(item => (item.channelId === channelId ? { ...item, isSubscribe } : item)));
  };

  const handleSubscribe = async (channelId, channelName, userGrade) => {
    if (!session?.user?.accessToken) {
      router.push("/home");
      return openLoginModal();
    }

    try {
      const res = await api.post(`/channel/subscribe`, {
        channelId,
        userId: session?.user.userId
      });

      if (res?.data?.returnCode === 200) {
        const message = res.data.data;

        if (message.includes("취소")) {
          useSnackbarStore.getState().showSnackbar(`${channelName}채널 구독을 취소했어요.`);
        } else if (message.includes("되었")) {
          if (userGrade === 2) {
            useSnackbarStore
              .getState()
              .showSnackbar(`${channelName}채널을 구독했어요. 유료 콘텐츠를 클릭하면, 결제 후 콘텐츠를 확인할 수 있어요.`);
          } else {
            useSnackbarStore.getState().showSnackbar(`${channelName}채널을 구독했어요.`);
          }
        }
        const nextIsSubscribe = message.includes("취소") ? "N" : "Y";
        updateSubscribeUI(channelId, nextIsSubscribe);
      }
    } catch (error) {
      console.error("구독 실패:", error);
    }
  };

  return (
    <Stack
      sx={{
        width: "100%",
        boxSizing: "border-box",
        margin: "0 auto",
        ...theme.layouts.flexColumn,
        ...(isMedia && { paddingLeft: "20px" }),
        [theme.breakpoints.down("sm")]: { paddingLeft: 0 }
      }}
    >
      <Box
        sx={{
          ...theme.layouts.flexContainerCenter,
          padding: "30px 0 30px 60px",
          gap: "8px",
          margin: "0 auto",
          width: "100%",
          overflowX: "auto",
          overflowY: "hidden",
          whiteSpace: "nowrap",
          "&::-webkit-scrollbar": {
            display: "none"
          },
          [theme.breakpoints.down(1010)]: {
            justifyContent: "flex-start",
            padding: "30px 0"
          },
          [theme.breakpoints.down("sm")]: { padding: "0 22px 18px", marginLeft: "-22px" }
        }}
      >
        {categories &&
          categories.map((category, i) => {
            const isSelected = homeCategoryId === category.categoryId;

            return (
              <Button
                variant="text"
                key={i}
                onClick={() => {
                  router.push("/home");
                  setSelectedCategoryId(category.categoryId);
                }}
                sx={{
                  minWidth: "50px",
                  padding: "9px 15px",
                  borderRadius: "5px",
                  flexShrink: 0,
                  backgroundColor: isSelected
                    ? theme.palette.etc.textBlack
                    : mode === "DARK"
                      ? theme.palette.background.dashboard
                      : theme.palette.gray.G20,
                  ...theme.typography.variable.fix13Regular100,
                  color: isSelected ? theme.palette.etc.textWhite : theme.palette.etc.text9,
                  "&:hover": isSelected
                    ? {}
                    : {
                        backgroundColor: "#d4d4d4b3",
                        color: theme.palette.etc.text5
                      },
                  ...(isMobile && {
                    ...theme.typography.variable.xsRegular100,
                    height: "28px",
                    borderRadius: "10px"
                  })
                }}
              >
                {category.categoryName}
              </Button>
            );
          })}
      </Box>

      <Box sx={{ width: "100%", maxWidth: "930px", margin: "0 auto", position: "relative" }}>
        <Button
          variant="text"
          onClick={() => {
            router.push("/home");
            setSelectedCategoryId(0);
          }}
          sx={{
            position: "absolute",
            left: 0,
            minWidth: "32px",
            width: "32px",
            height: "32px",
            p: 0,
            borderRadius: "6px",
            ...theme.layouts.flexContainerCenter,
            backgroundColor: theme.palette.gray.G33,
            ...(isMobile && {
              minWidth: "24px",
              width: "24px",
              height: "24px"
            })
          }}
        >
          <ChevronLeft size={26} strokeWidth={1} color={theme.palette.etc.textBlack} />
        </Button>

        <Typography
          sx={{
            ...theme.typography.variable.xlBold120,
            textAlign: "center",
            paddingBottom: "18px",
            ...(isMobile && {
              fontSize: "16px"
            })
          }}
        >
          인기 채널입니다.
        </Typography>
      </Box>
      <Stack
        sx={{
          width: "100%",
          maxWidth: "600px",
          padding: "0 20px",
          margin: "0 auto",
          position: "relative",
          ...(isMobile && {
            padding: 0
          })
        }}
      >
        <Stack sx={{ gap: "8px" }}>
          {data.map((item, idx) => {
            return (
              <Box
                key={idx}
                sx={{
                  ...theme.layouts.flexAlignCenter,
                  gap: "8px",
                  padding: isMobile ? "8px 0" : "10px 0",
                  minHeight: isMobile ? "48px" : "58px",
                  maxHeight: isMobile ? "48px" : "58px",
                  boxSizing: "border-box"
                }}
              >
                <Typography
                  sx={{
                    minWidth: "20px",
                    flexShrink: 0,
                    ...theme.layouts.flexContainerStart,
                    color: theme.palette.etc.text5,
                    ...theme.typography.variable.xsRegular120
                  }}
                >
                  {idx + 1}
                </Typography>
                <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px", flex: 1 }}>
                  <Box
                    sx={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "100%",
                      overflow: "hidden",
                      position: "relative",
                      flexShrink: 0,
                      cursor: "pointer",
                      ...(isMobile && {
                        width: "30px",
                        height: "30px"
                      })
                    }}
                    onClick={() => router.push(`/home/channel/${item.handle}`)}
                  >
                    <Image
                      src={item.channelImage || "/img-channel-default.png"}
                      alt="프로필이미지"
                      fill
                      priority
                      style={{ objectFit: "cover" }}
                    />
                  </Box>

                  <Box sx={{ ...theme.layouts.flexColumn, gap: isMobile ? "4px" : "8px", marginRight: "24px" }}>
                    <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                      <Typography
                        className="text-max-1line"
                        sx={{ ...theme.typography.variable.smMedium100, cursor: "pointer" }}
                        onClick={() => router.push(`/home/channel/${item.handle}`)}
                      >
                        {item.channelName}
                      </Typography>

                      {item.userGrade === 2 && (
                        <Image src="/icon-premium-badge.svg" alt="프리미엄 아이콘" width={14} height={14} />
                      )}
                    </Box>

                    <Typography
                      className="text-max-1line"
                      sx={{
                        ...theme.typography.variable.smRegular120,
                        color: theme.palette.etc.text8,
                        ...(isMobile && {
                          fontSize: "12px"
                        })
                      }}
                    >
                      {item.introduce === "string" ? "-" : item.introduce || item.introMessage || "-"}
                    </Typography>
                  </Box>
                </Box>

                <Button
                  variant="text"
                  onClick={() => handleSubscribe(item.channelId, item.channelName, item.userGrade)}
                  sx={{
                    minWidth: "auto",
                    width: "32px",
                    height: "32px",
                    borderRadius: "6px",
                    height: isMobile ? "30px" : "32px",
                    transition: "all 0.2s ease",

                    ...(item.isSubscribe === "Y"
                      ? {
                          backgroundColor: theme.palette.gray.G8,
                          "&:hover": {
                            backgroundColor: theme.palette.gray.G30
                          }
                        }
                      : {
                          backgroundColor: theme.palette.brand.primary,
                          "&:hover": {
                            backgroundColor: "#E64D00"
                          }
                        }),
                    ...(isMobile && {
                      width: "24px",
                      height: "24px"
                    })
                  }}
                >
                  <Plus
                    strokeWidth={1.25}
                    color={item.isSubscribe === "Y" ? theme.palette.gray.G70 : "#fff"}
                    size={isMobile ? 20 : 24}
                  />
                </Button>
              </Box>
            );
          })}
        </Stack>
      </Stack>
    </Stack>
  );
}
