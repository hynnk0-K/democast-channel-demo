"use client";

import { useState } from "react";

import Image from "next/image";

import { Box, Checkbox, Stack, TextField, Typography, useTheme } from "@mui/material";

import { CommonButton } from "@/components/common";
import { Check, ChevronLeft } from "lucide-react";
import { useSession } from "next-auth/react";

import useMessageStore from "@/store/messageStore";
import useSnackbarStore from "@/store/snackbarStore";

import { formatToKST, timeAgo } from "@/utils/date";

export default function SelectedMessageDetail({ message, messageType = "receive", onBack, isMobile }) {
  const theme = useTheme();
  const { data: session } = useSession();
  const showSnackbar = useSnackbarStore(state => state.showSnackbar);
  const { sendMessage, fetchSentMessages } = useMessageStore();

  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [saveToSent, setSaveToSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  if (!message) return null;

  // 받은 메시지일 때만 답장하기 버튼 표시
  const showReplyButton = messageType === "receive";

  const isToday = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  // 프로필 이미지 경로
  const getProfileImage = () => {
    if (!message.senderImagePath) return "/img-channel-default.png";
    if (message.senderImagePath.startsWith("http")) {
      return message.senderImagePath;
    }
    return `${process.env.NEXT_PUBLIC_API_URL}${message.senderImagePath}`;
  };

  // 답장 보내기
  const handleSendReply = async () => {
    if (!replyText.trim()) {
      showSnackbar("메시지 내용을 입력해주세요.");
      return;
    }

    setIsSending(true);

    try {
      await sendMessage({
        receiverType: "NORMAL",
        receiverId: message.sender,
        channelId: message.receiverChannelId || 0,
        message: replyText,
        storageYn: saveToSent ? "Y" : "N"
      });

      showSnackbar("메시지가 전송되었습니다.");
      setReplyText("");
      setReplyOpen(false);
      setSaveToSent(false);

      if (saveToSent) {
        await fetchSentMessages();
      }
    } catch (error) {
      console.error("답장 실패", error);
      showSnackbar("답장 전송에 실패했습니다.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Stack sx={{ height: "100%" }}>
      {/* 모바일 헤더 (뒤로가기) */}
      {isMobile && (
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{
            p: "4px 22px",
            minHeight: "56px",
            backgroundColor: theme.palette.background.default
          }}
        >
          <Box onClick={onBack} sx={{ cursor: "pointer", display: "flex", alignItems: "center" }}>
            <ChevronLeft size={24} color={theme.palette.etc.textBlack} />
          </Box>
        </Stack>
      )}    
      {/* 헤더 영역 */}
      <Box
        sx={theme => ({
          py: isMobile ? "10px" :"24px",
          px: isMobile ? "22px" : "30px",
          borderBottom: isMobile ? "none" : `1px solid ${theme.palette.border.line3}`
        })}
      >
        <Stack direction={isMobile ? "column" : "row"} alignItems={isMobile ? "flex-start" : "center"} justifyContent="space-between" maxWidth={"720px"}>
          <Stack direction="row" spacing="15px" alignItems={"space-between"}>
            {getProfileImage() === "/img-channel-default.png" ? (
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: isMobile ? "6px" : "50%",
                  overflow: "hidden",       
                }}
              >
                <Image
                  src="/img-channel-default.png"
                  alt="프로필"
                  width={40}
                  height={40}
                  style={{ objectFit: "cover" }}   
                />
              </Box>
            ) : (
              <img
                src={getProfileImage()}
                alt="프로필"
                width={40}
                height={40}
                style={{ objectFit: "cover", borderRadius: isMobile ? "6px !important" : "50%" }}
              />
            )}
            <Stack spacing="4px">
              <Stack direction="row" alignItems="center" spacing="6px">
                <Typography sx={theme => ({ ...theme.typography.variable.defaultBold100, color: theme.palette.etc.text5 })}>
                  {`${message.channelName || message.channelId || "채널명"}, ${message.senderDisplayName || message.sender || "-"}`}
                </Typography>
                {/* 프리미엄 뱃지 */}
                <Image src="/icon-premium-badge.svg" alt="프리미엄" width={14} height={14} />
              </Stack>
              <Typography
                sx={theme => ({
                  fontSize: "0.75rem",
                  fontWeight: 400,
                  lineHeight: "150%",
                  color: theme.palette.etc.text9
                })}
              >
                {isToday(message.sendAt) ? timeAgo(message.sendAt) : message.sendAt}
              </Typography>
            </Stack>
          </Stack>

          {/* 답장하기 버튼 */}
          {showReplyButton && (
            <CommonButton
              onClick={() => setReplyOpen((prev) => !prev)}
              disabled={isSending}
              sx={theme => ({
                p: "10px 12px",
                maxWidth: "81px",
                maxHeight: "32px", 
                alignSelf: isMobile ? "flex-end" : "auto",
                background: theme.palette.etc.textWhite,
                border: `1px solid ${
                  replyOpen ? theme.palette.brand.primary : theme.palette.gray.G22
                }`,
                borderRadius: "8px",
                color: replyOpen ? theme.palette.brand.primary : theme.palette.etc.text8,
                ...theme.typography.variable.smMedium100
              })}
            >
            답장쓰기
            </CommonButton>
          )}
        </Stack>
      </Box>

      {/* 메시지 본문 */}
      <Stack 
        width={isMobile ? "100%" : "auto"} 
        sx={{ 
          boxSizing: "border-box", 
          px: isMobile ? "22px" : "1.25rem",
          py: isMobile ? 0 : "1.25rem",
          flex: 1, 
          overflow: "auto" 
        }}
      >
        <Box sx={{ width: "100%", maxWidth: "720px", minHeight: "200px", mb: "1.5rem" }}>
          <Typography
            sx={theme => ({
              fontSize: "1rem",
              fontWeight: 400,
              lineHeight: "180%",
              color: theme.palette.etc.text5,
              whiteSpace: "pre-wrap"
            })}
          >
            {message.message}
          </Typography>
        </Box>

        {/* 답장 영역  */}
        {showReplyButton && replyOpen && (
          <Stack
            sx={theme => ({
              width: "100%",
              maxWidth: "720px",
              overflow: "hidden",
              boxSizing: "border-box"
            })}
            >
            {/* 답장 입력 영역 */}
            <Box
              sx={{
                width: "100%",
                maxWidth: "720px",
                height: "130px",
                minHeight: "130px",
                borderTop: `0.5px solid ${theme.palette.border.line3}`,
                borderBottom: `0.5px solid ${theme.palette.border.line3}`,
                boxSizing: "border-box"
              }}
            >
              <TextField
                placeholder="답장쓰기"
                multiline
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                disabled={isSending}
                inputProps={{ maxLength: 1000 }}
                sx={{
                  width: "100%",
                  height: "100%",
                  px: "1.25rem",
                  py: "1rem",
                  boxSizing: "border-box",

                  "& .MuiInputBase-root": {
                    height: "100%",
                    overflowY: "auto",
                    alignItems: "flex-start",
                    padding: 0,
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    "&::-webkit-scrollbar": {
                      display: "none"
                    }
                  },

                  "& .MuiInputBase-input": {
                    ...theme.typography.variable.defaultRegular150,
                    color: theme.palette.etc.textBlack,
                    padding: 0,
                    resize: "none",
                    height: "100%",
                  },

                  "& .MuiInputBase-input::placeholder": {
                    color: theme.palette.etc.text8,
                    opacity: 1,
                  },

                  "& fieldset": { border: "none" },
                }}
              />
            </Box>
            {/* 하단 옵션 영역 */}
            <Stack
              direction="column"
              height={isMobile ? "100%" : 82}
              justifyContent={"space-between"}
              sx={{ py: "0.75rem", boxSizing: "border-box" }}
            >
              {/* 보낸 메시지함에 저장 체크박스 +  글자수 */}
              <Stack direction="row" spacing={0.5} mb={isMobile ? "30px" : "none"} alignItems="center" justifyContent={"space-between"}>
                <Stack direction="row" gap={"0.5rem"}>
                  <Checkbox
                    checked={saveToSent}
                    onChange={(e) => setSaveToSent(e.target.checked)}
                    disabled={isSending}
                    sx={{ p: 0 }}
                    icon={
                      <Box
                        sx={{
                          width: "18px",
                          height: "18px",
                          border: `1px solid ${theme.palette.gray.G22}`,
                          borderRadius: "4px"
                        }}
                      />
                    }
                    checkedIcon={
                      <Box
                        sx={{
                          backgroundColor: theme.palette.brand.primary,
                          width: "18px",
                          height: "18px",
                          borderRadius: "4px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        <Check color="#fff" size={14} />
                      </Box>
                    }
                  />
                  <Typography
                    sx={theme => ({
                      ...theme.typography.variable.xsMedium150,
                      color: theme.palette.etc.text8
                    })}
                  >
                    보낸 메세지함에 저장
                  </Typography>
                </Stack>
                  <Typography
                    sx={theme => ({
                      ...theme.typography.variable.xsRegular100,
                      color: theme.palette.etc.text8
                    })}
                  >
                    {replyText.length}/1000
                  </Typography>
              </Stack>

              {/* 보내기 버튼 */}
              <Stack direction="column" spacing={2} alignItems={"flex-end"}>
                <CommonButton
                  onClick={handleSendReply}
                  disabled={isSending || !replyText.trim()}
                  sx={theme => ({
                    maxWidth: "70px",
                    maxHeight: "32px",
                    py: isMobile ? "1rem" : "0.5rem",
                    background: theme.palette.brand.primary,
                    borderRadius: "8px",
                    color: "#fff",
                    ...theme.typography.variable.smMedium100,
                    "&:hover": {
                      background: theme.palette.brand.primary
                    },
                    "&:disabled": {
                      background: theme.palette.gray.G9,
                      color: theme.palette.etc.text8
                    }
                  })}
                >
                  {isSending ? "전송중..." : "보내기"}
                </CommonButton>
              </Stack>
            </Stack>
          </Stack>
        )}
      </Stack>
    </Stack>
  );
}