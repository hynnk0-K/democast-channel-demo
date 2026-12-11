"use client";

import { CssBaseline, GlobalStyles, ThemeProvider } from "@mui/material";

import { GlobalSnackbar } from "@/components/layout";

import theme from "@/theme/theme";
import { SessionProvider } from "next-auth/react";

import AppLoginDetector from "./AppLoginDetector";
import ThemeController from "./ThemeController";

export default function Providers({ children }) {
  return (
    <SessionProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            "*": {
              userSelect: "none",
              WebkitUserSelect: "none",
              MozUserSelect: "none",
              msUserSelect: "none"
            }
          }}
        />
        {/* <AuthProvider> */}
        {/* 인증 Context 적용 */}
        <AppLoginDetector />
        <ThemeController />
        {children} {/* 각 페이지 레이아웃이 여기에 들어감 */}
        <GlobalSnackbar />
        {/* </AuthProvider> */}
      </ThemeProvider>
    </SessionProvider>
  );
}
