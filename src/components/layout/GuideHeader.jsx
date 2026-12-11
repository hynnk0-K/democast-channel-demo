"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import { ChannelCreateModal } from "@/components/common";

import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useThemeStore from "@/store/useThemeStore";

import ProfileDropdownMenu from "../common/ProfileDropdownMenu";

export default function GuideHeader() {
  const theme = useTheme();
  const { data: session, status } = useSession();
  const openLoginModal = useAuthStore(state => state.openLoginModal);

  const [anchorEl, setAnchorEl] = useState(null);
  const dropMenuState = Boolean(anchorEl);
  const mode = useThemeStore(state => state.mode);

  const router = useRouter();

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
              position: "relative"
            }}
            onClick={handleToggleMenu}
          >
            <Image src={session?.user.imagePath || "/icon-profile.svg"} alt="프로필이미지" fill style={{ objectFit: "cover" }} />
          </Box>
          <ProfileDropdownMenu anchorEl={anchorEl} open={dropMenuState} onClose={handleCloseMenu} />
        </>
      );
    }

    return (
      <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "12px" }}>
        <Button
          variant="secondary"
          sx={{ width: "110px", ...(mode === "DARK" ? { border: theme.presets.createBorder() } : {}) }}
          onClick={() => openLoginModal()}
        >
          로그인
        </Button>
        <Button
          variant="default"
          sx={{ width: "110px" }}
          component="a"
          href="https://www.demotv.example.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          회원가입
        </Button>
      </Box>
    );
  };

  return (
    <>
      <Stack
        direction="row"
        sx={{
          height: "72px",
          flexShrink: 0,
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: theme.presets.createBorder(),
          padding: "0 20px",
          boxSizing: "border-box",
          backgroundColor: theme.palette.background.default
        }}
      >
        <Box sx={{ flex: 1, flexGrow: 1, display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
          <Link href="/home">
            <Box
              sx={{
                height: "72px",
                ...theme.layouts.flexContainerCenter
              }}
            >
              <Image src="/icon-logo-square.svg" alt="Logo" width={28} height={28} />
            </Box>
          </Link>
        </Box>

        <Box sx={{ flex: 1, ...theme.layouts.flexContainerCenter }}>
          <Typography
            sx={{
              ...theme.typography.variable.xxlExtraBold100Caros,
              textAlign: "center",
              color: theme.palette.text.primary
            }}
          >
            DEMOCAST
          </Typography>
        </Box>
        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
          <Button
            sx={{
              borderRadius: "100px",
              border: "none",
              backgroundColor: "#fff",
              flexShrink: 0
            }}
            onClick={() => router.push("/support")}
          >
            <Typography
              sx={theme => ({
                ...theme.typography.variable.defaultBold100,
                display: "inline-block",
                padding: "12px 10px",
                borderRadius: "100px",
                background: "linear-gradient(90deg, #FB7F31 0%, #FE46B8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
                zIndex: 1,
                flexShrink: 0,
                boxShadow: "0px 0px 8px 0px #0000001A",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  padding: "2px",
                  borderRadius: "100px",

                  background: "linear-gradient(90deg, #FB7F31 0%, #FE46B8 100%)",

                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",

                  pointerEvents: "none",
                  zIndex: -1
                }
              })}
            >
              DEMOCAST 고객지원
            </Typography>
          </Button>
          {renderAuthHeader()}
        </Box>
      </Stack>

      <ChannelCreateModal />
    </>
  );
}
