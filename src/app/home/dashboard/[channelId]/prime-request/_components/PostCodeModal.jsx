"use client";

import { useEffect, useRef, useState } from "react";

import { Box, Dialog, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

export default function PostCodeModal({ open, onClose, onComplete }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const postcodeRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        setIsReady(true);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setIsReady(false);
    }
  }, [open]);

  useEffect(() => {
    if (isReady && postcodeRef.current && window.daum?.Postcode) {
      postcodeRef.current.innerHTML = "";

      new window.daum.Postcode({
        oncomplete: data => {
          onComplete({
            zonecode: data.zonecode,
            roadAddress: data.roadAddress
          });
          onClose();
        },
        width: "100%",
        height: "100%"
      }).embed(postcodeRef.current);
    }
  }, [isReady, onComplete, onClose]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: "12px",
          width: "100%",
          height: "100%",
          maxWidth: "500px",
          maxHeight: "600px",
          overflow: "hidden",
          [theme.breakpoints.down("md")]: {
            position: "fixed",
            top: "auto",
            bottom: "10px",
            left: "10px",
            right: "10px",
            margin: 0,
            maxWidth: "calc(100% - 20px)",
            maxHeight: "70vh",
            borderRadius: "20px"
          }
        }
      }}
    >
      {/* 모바일 핸들바 */}
      {isMobile && (
        <Box sx={{ display: "flex", justifyContent: "center", pt: 1.5, pb: 1 }}>
          <Box sx={{ width: 40, height: 4, bgcolor: "grey.300", borderRadius: 2 }} />
        </Box>
      )}

      {/* 주소 검색 영역 */}
      <Box
        ref={postcodeRef}
        sx={{
          width: "100%",
          height: isMobile ? "calc(100% - 30px)" : "100%",
          minHeight: "400px",
          pt: isMobile ? "0" : "10px"
        }}
      />
    </Dialog>
  );
}
