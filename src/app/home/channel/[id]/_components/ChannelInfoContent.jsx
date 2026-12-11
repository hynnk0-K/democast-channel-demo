"use client";

import { useEffect, useState } from "react";

import { Box, Stack, Typography, useTheme } from "@mui/material";

import { SellerInfoModal } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronRight } from "lucide-react";

import api from "@/utils/api";

export default function ChannelInfoContent({ infoList, channelId }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [sellerItem, setSellerItem] = useState(false);

  useEffect(() => {
    if (infoList.channelGrade === 1) return;
    const fetchSellerInfo = async () => {
      try {
        const res = await api.get(`/product/seller-info?channelId=${channelId}`);
        if (res?.data.returnCode === 200) {
          setSellerItem(res?.data.data);
        }
      } catch (err) {
        console.error("판매자 정보 조회 실패", err);
      }
    };

    fetchSellerInfo();
  }, [channelId]);

  return (
    <Stack sx={{ width: "100%" }}>
      {infoList.channelGrade === 2 && (
        <Stack sx={{ gap: "4px", padding: "10px 20px", backgroundColor: theme.palette.gray.G12, borderRadius: "10px" }}>
          <Box sx={{ ...theme.layouts.flexContainerBetween }}>
            <Typography
              sx={{
                ...theme.typography.variable.smMedium130,
                ...(isMobile && {
                  fontSize: "12px"
                })
              }}
            >
              판매자 정보
            </Typography>
            <Box
              sx={{
                ...theme.layouts.flexAlignCenter,
                gap: "4px",
                ...theme.typography.variable.fix13Regular100,
                cursor: "pointer",
                ...(isMobile && {
                  fontSize: "12px"
                })
              }}
              onClick={() => setOpen(true)}
            >
              <span>상세정보확인</span>
              <ChevronRight strokeWidth={1} size={16} color={theme.palette.etc.textBlack} />
            </Box>
          </Box>

          <Typography
            sx={{
              ...theme.typography.variable.fix13Regular150,
              color: theme.palette.etc.text8,
              ...theme.layouts.flexAlignCenter,
              gap: "6px",
              ...(isMobile && {
                fontSize: "12px"
              })
            }}
          >
            <span>상호명</span>
            <span>{sellerItem?.businessName}</span>
            <span style={{ fontSize: "10px" }}>|</span>
            <span>대표자</span>
            <span>{sellerItem?.representative}</span>
          </Typography>
        </Stack>
      )}
      <Stack sx={{ ...theme.layouts.flexColumn, gap: "18px", paddingBottom: "40px", borderBottom: theme.presets.createBorder() }}>
        <Typography sx={{ ...theme.typography.variable.defaultBold150, color: theme.palette.etc.textBlack, marginTop: "30px" }}>
          채널소개
        </Typography>

        <Typography sx={{ ...theme.typography.variable.defaultRegular180, color: theme.palette.etc.textBlack }}>
          {infoList?.introduce ?? ""}
        </Typography>
      </Stack>
      <Stack sx={{ ...theme.layouts.flexColumn, gap: "18px", padding: "40px 0" }}>
        <Typography sx={{ ...theme.typography.variable.defaultBold150, color: theme.palette.etc.textBlack }}>
          채널운영자 경력사항
        </Typography>

        <Typography sx={{ ...theme.typography.variable.defaultRegular180, color: theme.palette.etc.textBlack }}>
          {infoList?.careerDetails ?? ""}
        </Typography>
      </Stack>

      <SellerInfoModal open={open} onClose={() => setOpen(false)} sellerItem={sellerItem} />
    </Stack>
  );
}
