"use client";

import { useEffect, useState } from "react";

import { usePathname, useRouter } from "next/navigation";

import { Box, Stack } from "@mui/material";

import { SearchDialog } from "@/components/common";
import { ChannelCreateModal } from "@/components/common";
import PostModal from "@/components/common/PostModal";
import ReportModal from "@/components/common/ReportModal";
import SendMessageModal from "@/components/common/SendMessageModal";
import { TheFooter, TheHeader, TheSidebar } from "@/components/layout";

import ActivityPanel from "@/app/home/(active)/ActivityPanel";
import LoginComponent from "@/app/home/(login)/Login";
import { Intro, ToastRenderer } from "@/app/home/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useDashboardStore from "@/store/dashboardStore";
import usePageTitleStore from "@/store/pageTitleStore";

export default function HomeLayout({ children }) {
  const pathname = usePathname();
  const titleLink = usePageTitleStore(s => s.titleLink);
  const router = useRouter();
  const [intro, setIntro] = useState(false);
  const [ready, setReady] = useState(false);
  const isMobile = useIsMobile();
  const { data: session } = useSession();

  const { profileData } = useDashboardStore();
  const handle = profileData?.handle;

  const handleChannelHomeClick = () => {
    if (!handle) return;
    router.push(`/home/channel/${handle}`);
  };

  const handleHeaderTitleClick = () => {
    if (!titleLink) return;
    router.push(titleLink);
  };

  // intro 처리
  useEffect(() => {
    if (session?.user.isApp || isMobile) {
      setIntro(false);
      setReady(true);
      sessionStorage.getItem("WOW_INTRO_SEEN") === "true";
      return;
    }

    if (typeof window === "undefined") return;

    const today = new Date().toISOString().split("T")[0];

    const skipToday = localStorage.getItem("WOW_INTRO_SKIP") === today;
    const seenSession = sessionStorage.getItem("WOW_INTRO_SEEN") === "true";

    if (skipToday) {
      setIntro(false);
      setReady(true);
      return;
    }

    if (seenSession) {
      setIntro(false);
      setReady(true);
      return;
    }

    setIntro(true);
    sessionStorage.setItem("WOW_INTRO_SEEN", "true");
    setReady(true);
  }, [session?.user]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.onAndroidImageSelected = function (dataUrl) {
        // dataUrl 형식: "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
        console.log("[Web] Android에서 이미지 수신:", dataUrl.substring(0, 50) + "...");
      };
    }
  }, []);

  // 서버/클라이언트 mismatch 예방
  if (!ready) return null;

  // 인트로 화면 전용
  if (intro) return <Intro open={intro} onClose={() => setIntro(false)} />;

  const isSimpleHeaderLayout =
    /^\/home\/dashboard\/\d+$/.test(pathname) ||
    /^\/home\/dashboard\/prime\/\d+$/.test(pathname) ||
    /^\/home\/dashboard\/prime-request$/.test(pathname) ||
    /^\/home\/dashboard\/[^/]+\/prime-request$/.test(pathname) ||
    /^\/home\/dashboard\/signup$/.test(pathname);

  // simple Header+Footer 있는 대시보드 계열 페이지
  if (isSimpleHeaderLayout) {
    return (
      <Stack sx={{ minHeight: "100dvh", height: "100%", display: "flex" }}>
        <TheHeader isOnlyHeader={true} onTitleClick={handleChannelHomeClick} />
        <Box
          id="scroll-container"
          sx={{
            flex: 1,
            overflowY: "auto",
            scrollbarGutter: "stable",
            padding: isMobile ? "66px 22px 0" : "auto",
            ...(isMobile && {
              paddingBottom: "calc(22px + env(safe-area-inset-bottom, 0px))"
            })
          }}
        >
          {children}
        </Box>

        <TheFooter />
      </Stack>
    );
  }

  // 기본 레이아웃
  return (
    <Box sx={{ minHeight: "100dvh", height: "100%", display: "flex" }}>
      <Stack sx={{ width: "100svw", flexGrow: 1 }}>
        <TheHeader onTitleClick={titleLink ? handleHeaderTitleClick : undefined} />
        <TheSidebar />
        <ActivityPanel />
        <Box
          id="home-scroll-root"
          sx={{
            flex: 1,
            overflowY: "auto",
            scrollbarGutter: "stable",
            ...(isMobile && {
              padding: "66px 22px 0",
              paddingBottom: "calc(22px + env(safe-area-inset-bottom, 0px))"
            })
          }}
        >
          {children}
        </Box>
        <ToastRenderer />
        <TheFooter />
        <ChannelCreateModal />
        <LoginComponent />
        <SearchDialog />
        <PostModal />
        <ReportModal />
        <SendMessageModal />
      </Stack>
    </Box>
  );
}
