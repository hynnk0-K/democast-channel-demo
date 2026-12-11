"use client";

import { Box, Button, Dialog, DialogContent, DialogTitle, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { X } from "lucide-react";

export default function OriginalModal({ open, onClose, text, title }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  if (!text) return;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      fullWidth={isMobile}
      PaperProps={{
        sx: {
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          ...theme.layouts.flexColumn,
          margin: 0,
          overflow: "hidden",
          zIndex: 60,
          width: "100%",
          height: "100%",
          maxWidth: "700px",
          maxHeight: "800px",
          borderRadius: "20px",
          boxSizing: "border-box",
          ...(isMobile && {
            top: "auto",
            left: "10px",
            right: "10px",
            bottom: "10px",
            transform: "none",
            maxWidth: "none",
            maxHeight: "640px",
            borderRadius: "14px",
            width: "calc(100svw - 20px)"
          })
        }
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "26px",
          padding: 0,
          margin: "30px 35px 0",
          paddingBottom: "20px",
          borderBottom: theme.presets.createBorder(),
          ...(isMobile && {
            alignItems: "flex-start",
            gap: "20px",
            margin: 0,
            padding: "20px 30px"
          })
        }}
      >
        <Button
          onClick={onClose}
          variant="text"
          sx={{
            width: "38px",
            height: "38px",
            boxSizing: "border-box",
            ...theme.layouts.flexContainerCenter,
            flexShrink: 0,
            backgroundColor: theme.palette.gray.G20,
            ...(isMobile && {
              width: "34px",
              height: "34px"
            })
          }}
        >
          <X size={22} color={theme.palette.etc.textBlack} strokeWidth={1} />
        </Button>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "40px",
            ...(isMobile && {
              gap: "7px",
              flexDirection: "column",
              alignItems: "flex-start"
            })
          }}
        >
          <Typography
            sx={{
              fontFamily: "Inter",
              color: theme.palette.etc.textBlack,
              ...theme.typography.variable.defaultBold100
            }}
          >
            onAir 원문 보기
          </Typography>
          <Typography
            sx={{
              fontFamily: "Inter",
              ...theme.typography.variable.xxsRegular140,
              color: theme.palette.etc.text8,
              ...(isMobile && {
                letterSpacing: "-0.02em"
              })
            }}
          >
            데모캐스트TV, 네이버클라우드, 팀벨 3사가 공동 연구 개발한 {!isMobile && <br />}
            인공지능(AI) 모델을 통해생방송을 실시간으로 텍스트화한 내용입니다.
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent
        sx={{
          padding: "40px 35px 0 !important",
          marginBottom: "35px",
          ...(isMobile && {
            padding: "30px  !important"
          })
        }}
      >
        <Typography
          sx={{
            fontFamily: "Inter",
            ...theme.typography.variable.xxxxlBold150,
            whiteSpace: "pre-line",
            color: theme.palette.etc.textBlack,
            paddingBottom: "40px",
            ...(isMobile && {
              paddingBottom: "30px"
            })
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Inter",
            whiteSpace: "pre-line",
            fontSize: "16px",
            lineHeight: "180%",
            fontWeight: 500,
            color: theme.palette.etc.textBlack,
            ...(isMobile && {
              fontSize: "15px"
            })
          }}
        >
          {text}
        </Typography>
      </DialogContent>
    </Dialog>
  );
}
