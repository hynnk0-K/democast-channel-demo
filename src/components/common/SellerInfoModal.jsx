"use client";

import { useEffect, useState } from "react";

import { Box, Dialog, DialogContent, DialogTitle, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { X } from "lucide-react";

import api from "@/utils/api";

export default function SellerInfoModal({ open, onClose, channelId, sellerItem = null }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [data, setData] = useState();

  useEffect(() => {
    if (!channelId) return;
    const fetchSellerInfo = async () => {
      try {
        const res = await api.get(`/product/seller-info?channelId=${channelId}`);
        if (res?.data.returnCode === 200) {
          setData(res?.data.data);
        }
      } catch (err) {
        console.error("판매자 정보 조회 실패", err);
      }
    };

    fetchSellerInfo();
  }, [channelId]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      fullWidth={false}
      PaperProps={{
        sx: {
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          margin: 0,
          borderRadius: "16px",
          width: "434px",
          ...theme.layouts.flexColumn,
          overflow: "hidden",
          zIndex: 100,
          padding: "20px",
          boxSizing: "border-box",
          ...(isMobile && {
            padding: 0,
            top: "auto",
            left: "10px",
            right: "10px",
            bottom: "10px",
            transform: "none",
            width: "auto",
            maxWidth: "100%"
          })
        }
      }}
    >
      <DialogTitle
        sx={{
          borderBottom: theme.presets.createBorder(),
          ...theme.layouts.flexContainerBetween,
          padding: isMobile ? "12px 20px" : "0 0 14px"
        }}
      >
        <Typography
          sx={{
            ...theme.typography.variable.xlSemiBold100,
            ...(isMobile && {
              fontSize: "15px"
            })
          }}
        >
          판매자 정보 확인
        </Typography>
        <X size={20} color={theme.palette.border.line5} strokeWidth={1.5} onClick={onClose} style={{ cursor: "pointer" }} />
      </DialogTitle>

      <DialogContent
        sx={{
          padding: 0,
          backgroundColor: theme.palette.gray.G12,
          borderRadius: "8px",
          mt: "16px",
          ...(isMobile && {
            margin: "20px"
          })
        }}
      >
        <Stack
          sx={{
            padding: isMobile ? "10px" : "20px",
            gap: "10px",
            borderBottom: theme.presets.createBorder(),
            "& .seller-info-layout": {
              display: "grid",
              gridTemplateColumns: "120px 1fr",
              gap: "30px",
              "& .seller-info-layout-text": {
                ...theme.typography.variable.defaultRegularFxied22,
                ...(isMobile && {
                  fontSize: "15px"
                })
              },
              "& .seller-info-layout-text.tit": { color: theme.palette.etc.text9 },
              "& .seller-info-layout-text.content": { color: theme.palette.etc.text5 },
              ...(isMobile && {
                fontSize: "14px"
              })
            }
          }}
        >
          <Box className="seller-info-layout">
            <Typography className="seller-info-layout-text tit">상호명</Typography>
            <Typography className="seller-info-layout-text content">
              {sellerItem ? sellerItem?.businessName : data?.businessName}
            </Typography>
          </Box>
          <Box className="seller-info-layout">
            <Typography className="seller-info-layout-text tit">대표자</Typography>
            <Typography className="seller-info-layout-text content">
              {sellerItem ? sellerItem?.representative : data?.representative}
            </Typography>
          </Box>
          <Box className="seller-info-layout">
            <Typography className="seller-info-layout-text tit">사업자등록번호</Typography>
            <Typography className="seller-info-layout-text content">
              {sellerItem ? sellerItem?.businessRegistrationNumber : data?.businessRegistrationNumber}
            </Typography>
          </Box>
          <Box className="seller-info-layout">
            <Typography className="seller-info-layout-text tit">사업장 주소</Typography>
            <Typography className="seller-info-layout-text content">
              {sellerItem ? sellerItem?.businessAddress : data?.businessAddress}
            </Typography>
          </Box>
          <Box className="seller-info-layout">
            <Typography className="seller-info-layout-text tit">이메일</Typography>
            <Typography className="seller-info-layout-text content">{sellerItem ? sellerItem?.email : data?.email}</Typography>
          </Box>
          <Box className="seller-info-layout">
            <Typography className="seller-info-layout-text tit">전화번호</Typography>
            <Typography className="seller-info-layout-text content">
              {sellerItem ? sellerItem?.phoneNumber : data?.phoneNumber}
            </Typography>
          </Box>
        </Stack>

        <Stack sx={{ gap: isMobile ? "10px" : "20px", padding: isMobile ? "10px 20px" : "20px" }}>
          <Typography
            sx={{
              ...theme.typography.variable.smRegularFixed22,
              color: theme.palette.brand.primary,
              ...(isMobile && {
                fontSize: "12px"
              })
            }}
          >
            판매자정보(전화번호, 이메일, 주소 등)는 해당 판매자의 명시적 동의 없이 영리 목적인 마케팅. 광고 등 용도로 활용할 수
            없습니다.
          </Typography>
          <Typography
            sx={{
              ...theme.typography.variable.smRegularFixed22,
              color: theme.palette.etc.text8,
              ...(isMobile && {
                fontSize: "12px"
              })
            }}
          >
            판매자의 명시적 동의 없이 판매자의 정보를 수집 및 활용하여 영리 목적인 마케팅. 광고 등 용도로 활용하는 경우
            정보통신망법 등 관련 법령에 의거하여 과태료 부과 및 형사처벌의 대상이 될 수 있습니다.
          </Typography>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
