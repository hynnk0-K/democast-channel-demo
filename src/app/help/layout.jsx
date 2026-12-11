"use client";

import { usePathname } from "next/navigation";

import { Box } from "@mui/material";

import { GuideHeader, TheHeader } from "@/components/layout";
import TheFooter from "@/components/layout/TheFooter";

import LoginComponent from "@/app/home/(login)/Login";
import { ToastRenderer } from "@/app/home/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

export default function HelpLayout({ children }) {
  const { data: session } = useSession();
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const isSubPage = pathname !== "/help";

  // 모바일 레이아웃
  if (isMobile) {
    return (
      <Box sx={{ height: "100svh", display: "flex", flexDirection: "column" }}>
        <TheHeader isBackOnly={isSubPage} />
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            ...(isSubPage && { px: "22px", py: "66px" })
          }}
        >
          {children}
        </Box>
        <ToastRenderer />
        <LoginComponent />
      </Box>
    );
  }

  // PC 레이아웃
  return (
    <Box sx={{ height: "100svh", display: "flex", flexDirection: "column" }}>
      <GuideHeader />
      <Box sx={{ flex: 1, overflowY: "auto" }}>{children}</Box>
      <TheFooter />
      <ToastRenderer />
      <LoginComponent />
    </Box>
  );
}
