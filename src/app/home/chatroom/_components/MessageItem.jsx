"use client";

import { useState } from "react";

import Image from "next/image";

import { Box, ClickAwayListener, Stack, Typography, useTheme } from "@mui/material";

import { MessagePopper } from "@/app/home/chatroom/_components";

import useMessageStore from "@/store/messageStore";
import useIsMobile from "@/hooks/useIsMobile";

import { formatToKST, timeAgo } from "@/utils/date";

export default function MessageItem({ message, onClick, selected, messageType }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const {
    fetchReceivedMessages,
    fetchSentMessages,
    fetchStoragedMessages,
    addToStorage,
    removeFromStorage,
    deleteMessage
  } = useMessageStore();

  const [anchorEl, setAnchorEl] = useState(null);
  const openTooltip = Boolean(anchorEl);

  const isRead = message.readYn === "Y";
  const isStored = message.storageYn === "Y";

  // 메뉴 클릭 핸들러
  const handleMenuClick = (e) => {
    e.stopPropagation();
    setAnchorEl(prev => (prev ? null : e.currentTarget));
  };

  // 메시지 보관 핸들러
  const handleStoreMessage = async (e) => {
    e?.stopPropagation();
    try {
      await addToStorage(message.chatId);
      setAnchorEl(null);
    } catch (error) {
      console.error("메시지 보관 실패", error);
    }
  };

  // 보관 해제 핸들러
  const handleRemoveFromStorage = async (e) => {
    e?.stopPropagation();
    try {
      await removeFromStorage(message.chatId);
      setAnchorEl(null);
    } catch (error) {
      console.error("보관 해제 실패", error);
    }
  };

  // 메시지 삭제 핸들러
  const handleDeleteMessage = async (e) => {
    e?.stopPropagation();
    try {
      await deleteMessage(message.chatId);
      setAnchorEl(null);
    } catch (error) {
      console.error("메시지 삭제 실패", error);
    }
  };

  // refetch 함수 결정
  const getRefetchFn = () => {
    switch (messageType) {
      case "receive": return fetchReceivedMessages;
      case "send": return fetchSentMessages;
      case "storage": return fetchStoragedMessages;
      default: return fetchReceivedMessages;
    }
  };

  // 오늘 날짜인지 확인
  const isToday = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  // 발신자 정보 표시
  const getSenderInfo = () => {
    const channelName = message.channelName || "채널명";
    const senderName = message.senderDisplayName || message.sender || "-";
    return `${channelName}, ${senderName}`;
  };

  // 프로필 이미지 경로
  const getProfileImage = () => {
    if (!message.senderImagePath) return "/img-channel-default.png";
    
    if (message.senderImagePath.startsWith("http")) {
      return message.senderImagePath;
    }
    
    return `${process.env.NEXT_PUBLIC_API_URL}${message.senderImagePath}`;
  };

const profileImage = getProfileImage();

  return (
    <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
      <Stack
        direction="row"
        onClick={onClick}
        justifyContent="space-between"
        alignItems="flex-start"
        sx={{
          width: "100%",
          minWidth: isMobile ? "346px" : "auto",
          maxWidth: "100%",
          backgroundColor: selected ? theme.palette.gray.G11 : "transparent",
          "&:hover": { backgroundColor: theme.palette.gray.G12 },
          transition: "background-color 0.3s ease",
          py: isMobile ? "16px" :"20px",
          pl: isMobile ? "0" : "2.5rem",
          pr: isMobile ? "0" : "0.4rem",
          position: "relative",
        boxSizing: "border-box",
          cursor: "pointer"
        }}
      >
        {/* 아바타 + 읽지 않음 표시 */}
        <Stack direction="row" pl={isMobile ? "10px" : 0} spacing="12px" alignItems="center" sx={{ flex: 1, minWidth: 0}}>
          <Box sx={{ height: "40px", position: "relative", flexShrink: 0 }}>
            <Image
              src={profileImage}
              alt="프로필 이미지"
              width={40}
              height={40}
              style={{ objectFit: "cover", borderRadius: "50%" }}
            />

            {/* 읽지 않음 표시 */}
            {!isRead && messageType === "receive" && (
              <Box
                sx={{
                  width: "8px",
                  height: "8px",
                  backgroundColor: theme.palette.brand.primary,
                  borderRadius: "50%",
                  position: "absolute",
                  left: isMobile ? "-10px" :"-12px",
                  top: "16px",
                }}
              />
            )}

            {/* 보관됨 표시 */}
            {isStored && messageType !== "storage" && (
              <Box
                sx={{
                  position: "absolute",
                  right: "-4px",
                  bottom: "-4px"
                }}
              >
                <Image src="/icon-bookmark-filled.svg" alt="보관됨" width={12} height={12} />
              </Box>
            )}
          </Box>

          {/* 메시지 텍스트 영역 */}
          <Stack spacing="4px" sx={{ 
            // maxWidth: "260px", 
            // overflow: "hidden"
            flex: 1,
            minWidth: 0,
            overflow: "hidden" 
            }}>
            <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.defaultMedium100,
                  color: theme.palette.etc.text5,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}
              >
                {getSenderInfo()}
              </Typography>
            </Box>

            <Typography
              sx={{
                ...theme.typography.variable.smRegular100,
                color: theme.palette.etc.text5,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis"
              }}
            >
              {message.message}
            </Typography>

            <Typography
              sx={{
                ...theme.typography.variable.xsRegular100,
                color: isRead ? theme.palette.etc.text8 : theme.palette.etc.text5
              }}
            >
              {isToday(message.sendAt) ? timeAgo(message.sendAt) : message.sendAt}
            </Typography>
          </Stack>
        </Stack>

        {/* 메뉴 버튼 */}
        <Stack onClick={handleMenuClick} sx={{ cursor: "pointer", p: "4px", flexShrink: 0, ml: "8px" }}>
          <Image src="/icon-upload-gray.svg" alt="메뉴" width={16} height={16} />
        </Stack>

        {/* Popper 메뉴 */}
        <MessagePopper
          anchorEl={anchorEl}
          open={openTooltip}
          onClose={() => setAnchorEl(null)}
          messageType={messageType}
          isStored={isStored}
          onStore={handleStoreMessage}
          onRemoveFromStorage={handleRemoveFromStorage}
          onDelete={handleDeleteMessage}
          refetch={getRefetchFn()}
          message={message}
        />
      </Stack>
    </ClickAwayListener>
  );
}