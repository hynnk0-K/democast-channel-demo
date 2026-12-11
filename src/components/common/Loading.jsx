"use client";

import { useEffect, useState } from "react";

import { Box } from "@mui/material";

import useThemeStore from "@/store/useThemeStore";

export default function Loading({ size = "lg" }) {
  //size: 'sm' | 'lg';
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
        ...(size === "lg" && {
          width: "100svw",
          height: "100svh"
        }),
        backgroundColor: mode === "DARK" ? "rgba(0,0,0,1)" : "rgba(255,255,255,1)",
        zIndex: 9999
      }}
    >
      <img src={gifSrc} alt="로딩중" style={{ width: size === "lg" ? "240px" : "140px" }} />
      <span style={{ fontSize: "20px", lineHeight: "30px", fontWeight: 500 }}>페이지 로딩중...</span>
    </Box>
  );
}
