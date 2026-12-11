"use client";

import { Box, Dialog, DialogContent, IconButton, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { X } from "lucide-react";

export default function ReceiptModal({ open, onClose, src }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  if (!src) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          position: "absolute",
          backgroundColor: theme.palette.etc.textWhite,
          zIndex: 110,
          overflow: "hidden",

          // 데스크탑: 중앙
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "16px",
          maxWidth: "600px",
          width: "100%",
          maxHeight: "700px",
          margin: 0,

          // 모바일
          [theme.breakpoints.down("md")]: {
            top: "auto",
            bottom: 10,
            left: "50%",
            right: "auto",
            transform: "translateX(-50%)",
            width: "calc(100% - 20px)",
            maxWidth: "calc(100% - 20px)",
            maxHeight: "calc(100vh - 140px)",
            borderRadius: "20px"
          }
        }
      }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(0, 0, 0, 0.5)"
          }
        }
      }}
    >
      {/* 헤더 */}
      {isMobile && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: isMobile ? "12px 20px" : "16px 20px",
            borderBottom: isMobile ? theme.presets.createBorder() : "none",
            flexShrink: 0
          }}
        >
          <Typography sx={{ ...theme.typography.variable.lgBold100, fontSize: isMobile ? "15px" : "18px" }}>
            결제내역 보기
          </Typography>
          <IconButton onClick={onClose} sx={{ padding: "4px" }}>
            <X size={isMobile ? 20 : 24} color={theme.palette.etc.textBlack} />
          </IconButton>
        </Box>
      )}

      {/* 컨텐츠 */}
      <DialogContent
        sx={{
          flex: 1,
          padding: 0,
          overflow: "hidden",
          "&.MuiDialogContent-root": {
            padding: 0
          }
        }}
      >
        <iframe
          src={src}
          style={{
            width: "100%",
            height: isMobile ? "calc(100vh - 220px)" : "600px",
            border: "none",
            display: "block",
            overflowX: "hidden",
            overflowY: "auto"
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
