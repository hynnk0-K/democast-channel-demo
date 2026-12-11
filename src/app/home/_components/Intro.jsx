"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { Box, Button, Checkbox, Stack, Typography, useTheme } from "@mui/material";

export default function Intro({ open, onClose }) {
  const theme = useTheme();
  const [toDaySkip, setToDaySkip] = useState(false);
  const [showFirstText, setShowFirstText] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setShowFirstText(false);
      setTimeout(() => onClose(), 5000);
    }, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  if (!open) return;
  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        margin: 0,
        width: "100svw",
        height: "100svh",
        ...theme.layouts.flexColumn,
        overflow: "hidden",
        zIndex: 500,
        backgroundImage: "url(/img-intro.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <Box
        sx={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%,-50%)",
          ...theme.layouts.flexColumnCenter,
          gap: "40px",
          minWidth: "250px"
        }}
      >
        <Box sx={{ position: "relative", width: "90px", height: "90px" }}>
          <Image
            src="/icon-logo-square.svg"
            alt="Logo"
            layout="fill"
            style={{ objectFit: "cover", filter: "drop-shadow(0px 0px 10px rgba(0, 0, 0, 0.2))" }}
          />
        </Box>

        <Box sx={{ height: "90px" }}>
          <Typography
            sx={{
              position: "absolute",
              top: 130,
              left: 0,
              right: 0,
              opacity: showFirstText ? 1 : 0,
              transition: "opacity 0.5s ease",
              fontFamily: "Inter",
              ...theme.typography.variable.defaultBoldFixed30,
              color: theme.palette.brand.primary,
              textAlign: "center"
            }}
          >
            데모캐스트TV 생방송을 텍스트로
            <br />
            <span
              style={{
                fontFamily: "Inter",
                ...theme.typography.variable.defaultRegularFixed30,
                color: theme.palette.etc.textBlack
              }}
            >
              언제 어디서나
            </span>
          </Typography>

          <Typography
            sx={{
              position: "absolute",
              top: 130,
              left: 0,
              right: 0,
              opacity: showFirstText ? 0 : 1,
              transition: "opacity 0.5s ease",
              fontFamily: "Inter",
              ...theme.typography.variable.defaultMediumFixed30,
              color: theme.palette.etc.textBlack,
              textAlign: "center"
            }}
          >
            투자전략과 종목별 대응,
            <br />
            차별화된 전문가의 엄선된 투자정보는
            <br />
            <span
              style={{
                fontFamily: "Inter",
                ...theme.typography.variable.defaultBoldFixed30,
                color: theme.palette.brand.primary
              }}
            >
              데모캐스트 프라임
            </span>
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          ...theme.layouts.flexColumnCenter,
          gap: "30px",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: "60px"
        }}
      >
        <Typography
          sx={{
            fontFamily: "Inter",
            ...theme.typography.variable.smMediumFixed24,
            color: theme.palette.etc.text7,
            textAlign: "center"
          }}
        >
          성공투자의 동반자
          <br />
          투자포털의 새로운 지평을 열어갑니다.
        </Typography>
        <Typography
          sx={{
            fontFamily: "Inter",
            ...theme.typography.variable.smMedium100,
            color: theme.palette.etc.textBlack,
            textAlign: "center"
          }}
        >
          내 손안의 투자정보 서비스 <span style={{ color: theme.palette.brand.primary }}>데모캐스트</span>
        </Typography>
      </Box>

      <Box
        sx={{
          ...theme.layouts.flexAlignCenter,
          gap: "10px",
          position: "absolute",
          right: "75px",
          bottom: "60px"
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center", gap: "5px" }}>
          <Checkbox
            checked={toDaySkip}
            onChange={(_, checked) => {
              setToDaySkip(checked);

              if (typeof window !== "undefined") {
                const today = new Date().toISOString().split("T")[0];

                if (checked) {
                  localStorage.setItem("WOW_INTRO_SKIP", today);
                } else {
                  localStorage.removeItem("WOW_INTRO_SKIP");
                }
              }
            }}
            name="WOW_INTRO_SKIP"
          />
          <Box sx={{ fontFamily: "Inter", ...theme.typography.variable.smMedium100, color: "#808080" }}>오늘은 그만보기</Box>
        </Stack>
        <Button
          variant="text"
          onClick={() => onClose()}
          sx={{
            fontFamily: "Inter",
            width: "50px",
            height: "22px",
            padding: "3px",
            boxSizing: "border-box",
            borderRadius: "2px",
            ...theme.typography.variable.xsMedium100,
            backgroundColor: "#808080",
            color: "#fff"
          }}
        >
          확인
        </Button>
      </Box>
    </Box>
  );
}
