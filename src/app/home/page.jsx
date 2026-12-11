"use client";

import { useEffect, useRef, useState } from "react";

import { Box, Button, Stack, useTheme } from "@mui/material";

import { CompanyContent, EditorContent, HomeContent, WelcomeSetupModal } from "@/app/home/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { useSessionUpdater } from "@/hooks/useSessionUpdater";
import { ChevronUp } from "lucide-react";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useThemeStore from "@/store/useThemeStore";

import api from "@/utils/api";

import "./_components";

export default function Page() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const mode = useThemeStore(state => state.mode);
  const [categories, setCategories] = useState([]);
  const setCategoryList = useHomeStore(state => state.setCategoryList);
  const scrollContainerRef = useRef(null);
  const [showFloating, setShowFloating] = useState(false);

  const homeCategoryId = useHomeStore(state => state.homeCategoryId);
  const setSelectedCategoryId = useHomeStore(state => state.setSelectedCategoryId);
  const initialized = useAuthStore(state => state.initialized);
  const openWelcomeModal = useAuthStore(state => state.openWelcomeModal);
  const { data: session, status } = useSession();
  const { updateFirstLogin } = useSessionUpdater();
  const isLoginModalState = useAuthStore(state => state.isLoginModalState);

  useEffect(() => {
    // 로그아웃 감지
    if (status === "unauthenticated" && initialized) {
      useAuthStore.getState().setInitialized(false);
      useAuthStore.getState().logout();
      return;
    }

    if (isLoginModalState || status !== "authenticated" || !session?.user) return;
    if (initialized) return;

    const process = async () => {
      // 첫 로그인 처리
      if (session?.user.firstLogin && status === "authenticated") {
        openWelcomeModal();
        await updateFirstLogin();
      }

      // 유저 설정 호출
      const settingRes = await api.get("/my/setting", {
        headers: { Authorization: `Bearer ${session?.user.accessToken}` }
      });

      useAuthStore.getState().login({
        userId: session.user.userId,
        token: session.user.accessToken,
        userName: session.user.userName,
        displayName: session.user.displayName,
        channelList: session.user.channelList,
        imagePath: session.user.imagePath,
        firstLogin: session.user.firstLogin,
        isApp: session.user.isApp
      });

      useAuthStore.getState().setUserSetting(settingRes.data.data);

      useAuthStore.getState().setInitialized(true);
    };

    process();
  }, [isLoginModalState, session, status, initialized]);

  const fetchCategories = async () => {
    try {
      const res = await api.get("/category");
      if (res?.data.returnCode === 200) {
        const list = res.data.data;
        setCategoryList(list);

        // 1. 고정/가변 항목 생성 (고유 ID 사용)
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
  }, [session?.user.accessToken]);

  useEffect(() => {
    const el = document.getElementById("home-scroll-root");
    if (!el) return;

    const handleScroll = () => {
      setShowFloating(el.scrollTop > 150);
    };

    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => {
    const el = document.getElementById("home-scroll-root");
    if (!el) return;

    el.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <Stack ref={scrollContainerRef} sx={{ ...theme.layouts.flexColumn }}>
      <Box
        sx={{
          display: mode === "DARK" ? "none" : "block",
          position: "fixed",
          inset: 0,
          backgroundImage: "url('/img-main-background1.png')",
          backgroundSize: "80% 70%",
          backgroundPosition: "bottom left",
          backgroundRepeat: "no-repeat",
          pointerEvents: "none",
          zIndex: -1
        }}
      />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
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
          [theme.breakpoints.down("sm")]: {
            padding: "0 22px 18px",
            marginLeft: "-22px",
            marginRight: "-22px",
            width: "calc(100% + 44px)"
          }
        }}
      >
        {categories &&
          categories.map((category, i) => {
            const isSelected = homeCategoryId === category.categoryId;

            return (
              <Button
                variant="text"
                key={i}
                onClick={() => setSelectedCategoryId(category.categoryId)}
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
      {homeCategoryId === 0 || homeCategoryId === -4 ? (
        <HomeContent />
      ) : homeCategoryId === -5 ? (
        <EditorContent />
      ) : (
        <CompanyContent />
      )}

      <Button
        variant="text"
        onClick={e => scrollTop(e)}
        sx={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: theme.palette.gray.G50,
          width: "24px",
          height: "24px",
          zIndex: 60,
          borderRadius: "100%",
          opacity: showFloating ? 1 : 0,
          pointerEvents: showFloating ? "auto" : "none",
          ...(isMobile && {
            bottom: "70px"
          })
        }}
      >
        <ChevronUp size={20} color={theme.palette.background.paper} />
      </Button>
      <WelcomeSetupModal />
    </Stack>
  );
}
