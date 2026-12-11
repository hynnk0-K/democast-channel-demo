// app/home/settings/(billing)/_components/giftsection/ReceivedGiftsSection.jsx
"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { Box, Collapse, Tab, Tabs, Typography, useTheme } from "@mui/material";
import { ChevronDown, ChevronUp } from "lucide-react";

import useIsMobile from "@/hooks/useIsMobile";
import useSettingsStore from "@/store/settingsStore";

import GiftCard from "./GiftCard";
import GiftDetailModal from "./GiftDetailModal";
import UseConfirmModal from "./UseConfirmModal";

const ReceivedGiftsSection = ({ onUseSuccess }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const { receivedGifts, fetchReceivedGifts, useGift } = useSettingsStore();

  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedGift, setSelectedGift] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [usedGiftResult, setUsedGiftResult] = useState(null);

  useEffect(() => {
    fetchReceivedGifts();
  }, []);

  // 사용가능/사용완료 필터링
  const availableGifts = receivedGifts.filter((gift) => gift.useYn !== "Y");
  const usedGifts = receivedGifts.filter((gift) => gift.useYn === "Y");

  const handleGiftClick = (gift) => {
    setSelectedGift(gift);
    setDetailModalOpen(true);
  };

  const handleUseGift = async (gift) => {
    try {
      const result = await useGift(gift.orderId);
      setDetailModalOpen(false);
      setUsedGiftResult(result);
      setConfirmModalOpen(true);
      // if (onUseSuccess) onUseSuccess();
    } catch (error) {
      console.error("선물 사용 실패", error);
    }
  };

  const handleConfirmClose = () => {
    setConfirmModalOpen(false);
    fetchReceivedGifts();
  };

  return (
    <Box sx={{ mb: "10px" }}>
      {/* 헤더 */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          padding: isMobile ? "10px 0" : "14px 20px",
          cursor: "pointer",
          borderRadius: "8px",
          "&:hover": { backgroundColor: theme.palette.gray.G12 }
        }}
        onClick={() => setOpen(!open)}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
          {/* 아이콘 */}
          <Box
            sx={{
              width: isMobile ? "28px" : "32px",
              height: isMobile ? "28px" : "32px",
              borderRadius: "6px",
              overflow: "hidden",
              position: "relative",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: theme.palette.accent.color7
            }}
          >
            <Image src={"/icon-gift.svg"} alt={"받은선물"} width={isMobile ? 16 : 20} height={isMobile ? 16 : 20} />
          </Box>
          <Typography 
            sx={{ 
              ...theme.typography.variable.lgBold100,
              fontSize: isMobile ? "13px" : "1.125rem"
            }}
          >
            받은 선물
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: isMobile ? "4px" : "8px" }}>
          <Typography 
            sx={{ 
              ...theme.typography.variable.smRegular100, 
              fontSize: isMobile ? "12px" : "0.875rem",
              color: theme.palette.etc.textBlack 
            }}
          >
            상세보기
          </Typography>
          {open ? (
            <ChevronUp strokeWidth={1.5} size={isMobile ? 16 : 20} color={theme.palette.etc.textBlack} />
          ) : (
            <ChevronDown strokeWidth={1.5} size={isMobile ? 16 : 20} color={theme.palette.etc.textBlack} />
          )}
        </Box>
      </Box>

      {/* 펼침 내용 */}
      <Collapse in={open}>
        <Box sx={{ gap: "10px", padding: isMobile ? "8px 0 16px" : "10px 0 20px 50px" }}>
          {/* 안내 메시지 */}
          {availableGifts.length > 0 && (
            <Typography
              sx={{
                ...theme.typography.variable.xlBold140,
                fontSize: isMobile ? "15px" : "1.25rem",
                fontWeight: isMobile ? "400" : "700",
                color: theme.palette.etc.textBlack,
                pb: isMobile ? "12px" : "20px",
                textAlign: "left"
              }}
            >
              사용가능한 선물이 <span style={{ color: theme.palette.etc.textBlack }}>{availableGifts.length}개</span>{" "}
              남아있어요.
            </Typography>
          )}

          {/* 탭 */}
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            sx={{
              borderBottom: theme.presets.createBorder(),
              mb: isMobile ? "16px" : "30px",
              minHeight: isMobile ? "36px" : "48px",
              display: 'flex',
              overflowX: 'auto',
              '& .MuiTab-root': {
                ...theme.typography.variable.defaultMedium100,
                fontSize: isMobile ? "13px" : "1rem",
                color: theme.palette.etc.text8,
                justifyContent: isMobile ? "flex-start" : "center",
                minWidth: isMobile ? "50%" : "0px",
                minHeight: isMobile ? "36px" : "48px",
                flex: isMobile ? "0 0 auto" : 1,
                padding: isMobile ? "12px 6rem 12px 0" : "12px 16px",
                color: theme.palette.etc.textBlack
              },
              '& .Mui-selected': {
                ...theme.typography.variable.defaultBold100,
                fontSize: isMobile ? "13px" : "1rem",
                color: theme.palette.etc.textBlack
              },
              '& .MuiTabs-indicator': {
                backgroundColor: theme.palette.brand.primary
              }
            }}
          >
            {isMobile &&<Tab label={`사용가능 ${availableGifts.length}`} />}
            {!isMobile && <Tab label={`사용가능 (${availableGifts.length})`} />}
            <Tab label={`사용완료 ${usedGifts.length}`} />
          </Tabs>

          {/* 선물 목록 */}
          {activeTab === 0 ? (
            availableGifts.length === 0 ? (
              <Typography
                sx={{ 
                  ...theme.typography.variable.defaultRegular100, 
                  fontSize: isMobile ? "13px" : "1rem",
                  color: theme.palette.etc.text8, 
                  padding: "10px",
                  textAlign: "center"
                }}
              >
                받은 선물이 없습니다.
              </Typography>
            ) : (
              availableGifts.map((gift, idx) => (
                <GiftCard key={gift.orderId || idx} gift={gift} onClick={() => handleGiftClick(gift)} />
              ))
            )
          ) : usedGifts.length === 0 ? (
            <Typography
              sx={{ 
                ...theme.typography.variable.defaultRegular100, 
                fontSize: isMobile ? "13px" : "1rem",
                color: theme.palette.etc.text8, 
                padding: "10px",
                textAlign: "center"
              }}
            >
              사용완료된 선물이 없습니다.
            </Typography>
          ) : (
            usedGifts.map((gift, idx) => (
              <GiftCard key={gift.orderId || idx} gift={gift} used onClick={() => handleGiftClick(gift)} />
            ))
          )}
        </Box>
      </Collapse>

      {/* 모달들 */}
      <GiftDetailModal
        open={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        gift={selectedGift}
        onUse={handleUseGift}
      />
      {/* <UseConfirmModal open={confirmModalOpen} onClose={() => setConfirmModalOpen(false)} gift={usedGiftResult} /> */}
      <UseConfirmModal open={confirmModalOpen} onClose={handleConfirmClose} gift={usedGiftResult} />
    </Box>
  );
};

export default ReceivedGiftsSection;