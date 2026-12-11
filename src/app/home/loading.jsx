"use client";

import { useEffect, useState } from "react";

import { Box } from "@mui/material";

import useThemeStore from "@/store/useThemeStore";

export default function Loading() {
  const mode = useThemeStore(state => state.mode);
  const [gifSrc, setGifSrc] = useState("/loading_light.gif");

  useEffect(() => {
    if (mode) {
      setGifSrc(mode === "DARK" ? "/loading_dark.gif" : "/loading_light.gif");
    }
  }, [mode]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "14px",
        position: "absolute",
        inset: 0,
        backgroundColor: mode === "DARK" ? "rgba(0,0,0,0.8)" : "rgba(255,255,255,0.8)",
        zIndex: 9999
      }}
    >
      <img src={gifSrc} alt="로딩중" />
      <span style={{ fontSize: "20px", lineHeight: "30px", fontWeight: 500 }}>페이지 로딩중...</span>
    </Box>
  );
}
