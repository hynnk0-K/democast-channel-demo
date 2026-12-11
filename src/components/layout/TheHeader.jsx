"use client";

import { useState } from "react";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { Box, Button, InputAdornment, Stack, Typography, useTheme } from "@mui/material";

import MobileProfileMenu from "@/components/common/MobileProfileMenu";
import ProfileDropdownMenu from "@/components/common/ProfileDropdownMenu";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronLeft } from "lucide-react";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import usePageTitleStore from "@/store/pageTitleStore";
import useThemeStore from "@/store/useThemeStore";

export default function TheHeader({ isOnlyHeader = false, onTitleClick, isBackOnly = false }) {
  const { data: session, status } = useSession();
  const theme = useTheme();
  const isMobile = useIsMobile();
  const router = useRouter();
  const pathname = usePathname();
  const pageTitle = usePageTitleStore(state => state.pageTitle);
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const openSearchModal = useHomeStore(state => state.openSearchModal);
  const mode = useThemeStore(state => state.mode);
  const titleMap = {
    "/home/inbox": "받은 게시물",
    "/home/chatroom": "받은 메세지"
  };
  const mobileTitleMap = {
    "/home/inbox": "받은 게시물",
    "/home/channel": "채널 홈",
    "/home/chatroom": "받은 메세지",
    "/home/write": "새 게시물 쓰기",
    "/home/active": "활동",
    "/home/notification": "알림",
    "/home/dashboard": "채널 대시보드",
    "/home/settings": "설정",
    "/support": "고객지원",
    "/help": "가이드"
  };
  const backPaths = ["/home/channel", "/home/notification", "/home/dashboard", "/home/settings", "/home/payment"];

  const [anchorEl, setAnchorEl] = useState(null);
  const [profileMenu, setProfileMenu] = useState(false);
  const dropMenuState = Boolean(anchorEl);

  const isBackPage = isMobile && (isBackOnly || backPaths.some(p => pathname.startsWith(p)));

  const getTitle = () => {
    if (isMobile) {
      if (pathname.includes("/payment")) {
        return " ";
      }

      if (pathname.includes("subscription")) {
        return "구독관리";
      }

      if (pathname.includes("/prime-request")) {
        return "데모캐스트 Prime 신청";
      }

      const match = Object.keys(mobileTitleMap).find(key => pathname.startsWith(key));
      return mobileTitleMap[match] || "DEMOCAST";
    }
    if (!isMobile && pathname.startsWith("/home/settings")) return "설정";

    return titleMap[pathname] || "DEMOCAST";
  };

  const handleToggleMenu = e => {
    if (dropMenuState) {
      setAnchorEl(null);
    } else {
      setAnchorEl(e.currentTarget);
    }
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const renderAuthHeader = () => {
    if (status === "loading") {
      return <Box sx={{ width: 80 }} />;
    }

    if (status === "authenticated" && session?.user) {
      return (
        <>
          <Box
            sx={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              overflow: "hidden",
              cursor: "pointer",
              position: "relative",
              ...(isMobile && {
                width: "28px",
                height: "28px"
              })
            }}
            onClick={e => {
              if (isMobile) {
                setProfileMenu(true);
              } else {
                handleToggleMenu(e);
              }
            }}
          >
            <Image src={session?.user.imagePath || "/icon-profile.svg"} alt="프로필이미지" fill style={{ objectFit: "cover" }} />
          </Box>
          <ProfileDropdownMenu anchorEl={anchorEl} open={dropMenuState} onClose={handleCloseMenu} />
          <MobileProfileMenu open={profileMenu} onClose={() => setProfileMenu(false)} />
        </>
      );
    }

    return (
      <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "12px", display: isMobile ? "none" : "flex" }}>
        <Button
          variant="secondary"
          sx={{ width: "110px", ...(mode === "dark" ? { border: theme.presets.createBorder() } : {}) }}
          onClick={() => openLoginModal()}
        >
          로그인
        </Button>
        <Button
          variant="default"
          sx={{ width: "110px" }}
          component="a"
          href="https://member.demotv.example.com/Join/RegistMain"
          target="_blank"
          rel="noopener noreferrer"
        >
          회원가입
        </Button>
      </Box>
    );
  };

  return (
    <Stack
      direction="row"
      sx={{
        height: "72px",
        flexShrink: 0,
        borderBottom: theme.presets.createBorder(),
        padding: "0 20px",
        boxSizing: "border-box",
        ...(isMobile && {
          position: "fixed",
          right: 0,
          top: 0,
          left: 0,
          border: "none",
          height: "66px",
          zIndex: 150,
          backgroundColor: mode === "DARK" ? "rgba(0,0,0,.9)" : "rgba(255,255,255,.9)"
        }),
        ...(!isMobile && pathname.includes("write") && { display: "none" })
      }}
    >
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start"
        }}
      >
        {isMobile ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {isBackPage ? (
              <Box
                sx={{
                  ...theme.layouts.flexContainerCenter,
                  cursor: "pointer"
                }}
                onClick={() => router.back()}
              >
                <ChevronLeft size={28} color={theme.palette.etc.textBlack} />
              </Box>
            ) : (
              <Box
                sx={{
                  height: "28px",
                  ...theme.layouts.flexContainerCenter
                }}
                onClick={() => {
                  if (pathname === "/home") {
                    window.location.reload();
                  } else {
                    router.replace("/home");
                  }
                }}
              >
                <Image src="/icon-logo-square.svg" alt="Logo" width={28} height={28} />
              </Box>
            )}
            <Typography
              sx={{
                ...theme.typography.variable.xxlExtraBold100Caros,
                fontSize: "20px",
                display: "inline-block",
                flexShrink: 0,
                fontFamily: "'caros', sans-serif !important"
              }}
            >
              {getTitle() || "DEMOCAST"}
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              height: "72px",
              ...theme.layouts.flexContainerCenter,
              cursor: "pointer",
              marginRight: "44px"
            }}
            onClick={() => {
              if (pathname === "/home") {
                window.location.reload();
              } else {
                router.replace("/home");
              }
            }}
          >
            <Image src="/icon-logo-square.svg" alt="Logo" width={28} height={28} />
          </Box>
        )}

        {!isMobile && !isOnlyHeader && !pathname.includes("payment") && (
          <Typography
            sx={{
              display: "inline-block",
              flexShrink: 0,
              color: theme.palette.etc.textBlack,
              ...(isMobile && {
                fontSize: "20px"
              }),
              ...theme.typography.variable.xxlExtraBold100Caros,
              fontFamily: "'caros', sans-serif !important"
            }}
          >
            {getTitle() || "DEMOCAST"}
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          flex: 1,
          ...theme.layouts.flexContainerCenter,
          ...(isMobile ? { display: "none" } : {})
        }}
      >
        {isOnlyHeader || pathname.includes("payment") ? (
          <Typography
            onClick={onTitleClick}
            sx={{
              ...theme.typography.variable.xxlExtraBold100,
              textAlign: "center",
              color: theme.palette.text.primary,
              cursor: "pointer",
              userSelect: "none"
            }}
          >
            {pageTitle}
          </Typography>
        ) : (
          <Box
            onClick={() => openSearchModal()}
            sx={{
              maxWidth: "650px",
              width: "100%",
              height: "40px",
              display: "flex",
              alignItems: "center",
              padding: "0 20px",
              borderRadius: "20px",
              border: theme.presets.createBorder(),
              cursor: "pointer",
              backgroundColor: mode === "DARK" ? "#303030" : "#F8F8F8"
            }}
          >
            <InputAdornment position="start" sx={{ marginRight: "8px" }}>
              <Image alt="검색" src={`/icon-search-${mode === "DARK" ? "white" : "gray"}.svg`} width={18} height={18} />
            </InputAdornment>
            <Typography sx={{ ...theme.typography.variable.fix13Regular120, color: theme.palette.etc.text8 }}>
              채널과 콘텐츠를 검색해보세요.
            </Typography>
          </Box>
        )}
      </Box>

      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          ...(isMobile && isBackOnly ? { display: "none" } : {})
        }}
      >
        {isMobile && (
          <>
            {(pathname.includes("/support") || pathname.includes("/help")) && (
              <Box
                onClick={() => router.push(pathname.includes("/support") ? "/help" : "/support")}
                sx={{
                  position: "relative",
                  height: "28px",
                  padding: "1.2px",
                  borderRadius: "70px",
                  background: "linear-gradient(90deg, #FB7F31 0%, #FE46B8 100%)",
                  boxShadow: "0px 0px 5.6px 0px rgba(0, 0, 0, 0.1)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "12px",
                  flexShrink: 0
                }}
              >
                <Box
                  sx={{
                    height: "100%",
                    borderRadius: "70px",
                    padding: "10px",
                    backgroundColor: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    whiteSpace: "nowrap"
                  }}
                >
                  <Typography
                    sx={theme => ({
                      ...theme.typography.variable.smBold100,
                      background: "linear-gradient(90deg, #FB7F31 0%, #FE46B8 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      color: "transparent",
                      display: "inline-block"
                    })}
                  >
                    {pathname.includes("/support") ? "가이드" : "고객지원"}
                  </Typography>
                </Box>
              </Box>
            )}
            <Image
              alt="검색"
              src={"/icon-search-gray.svg"}
              width={22}
              height={22}
              onClick={() => openSearchModal()}
              style={{ marginRight: "8px", cursor: "pointer" }}
            />
          </>
        )}
        {renderAuthHeader()}
      </Box>
    </Stack>
  );
}
