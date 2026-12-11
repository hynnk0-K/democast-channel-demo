"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { Box, InputAdornment, Stack, TextField, Typography, useTheme } from "@mui/material";

import { CommonSelect, CommonTabs, SendMessageModal } from "@/components/common";

import { MessageItem, SelectedMessageDetail } from "@/app/home/chatroom/_components";
import useIsMobile from "@/hooks/useIsMobile";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useMessageStore from "@/store/messageStore";
import usePageTitleStore from "@/store/pageTitleStore";
import useThemeStore from "@/store/useThemeStore";

export default function Chatroom() {
  const {
    receivedMessages,
    sentMessages,
    storagedMessages,
    channels,
    selectedMessage,
    fetchReceivedMessages,
    fetchSentMessages,
    fetchStoragedMessages,
    fetchChannels,
    fetchMessageDetail,
    addToStorage,
    clearSelectedMessage
  } = useMessageStore();

  const theme = useTheme();
  const mode = useThemeStore(state => state.mode);
  const isMobile = useIsMobile();
  const openSendPostModal = useHomeStore(state => state.openSendPostModal);
  const setPageTitle = usePageTitleStore(state => state.setPageTitle);
  const channelList = useAuthStore(state => state.channelList);

  const [selectedTab, setSelectedTab] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedChannelId, setSelectedChannelId] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  // 탭에 따른 messageType 매핑
  const getMessageType = tab => {
    switch (tab) {
      case 0:
        return "RECEIVE";
      case 1:
        return "SEND";
      case 2:
        return "STORAGE";
      default:
        return "RECEIVE";
    }
  };

  // 초기 데이터 로드
  useEffect(() => {
    setPageTitle("받은 메시지");
    fetchReceivedMessages();
    fetchChannels("RECEIVE");
  }, []);

  // 탭 변경 시 데이터 로드
  useEffect(() => {
    const messageType = getMessageType(selectedTab);
    clearSelectedMessage();
    setSelectedChannelId(null);
    setShowDetail(false);

    switch (selectedTab) {
      case 0:
        fetchReceivedMessages({ word: searchKeyword });
        break;
      case 1:
        fetchSentMessages({ word: searchKeyword });
        break;
      case 2:
        fetchStoragedMessages({ word: searchKeyword });
        break;
    }

    fetchChannels(messageType);
  }, [selectedTab]);

  // 검색어 변경 시 데이터 로드
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = { word: searchKeyword, channelId: selectedChannelId || null };

      switch (selectedTab) {
        case 0:
          fetchReceivedMessages(params);
          break;
        case 1:
          fetchSentMessages(params);
          break;
        case 2:
          fetchStoragedMessages(params);
          break;
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchKeyword, selectedChannelId]);

  // 채널 선택 시 데이터 로드
  useEffect(() => {
    if (selectedChannelId === null) return;

    const params = { channelId: selectedChannelId || undefined };

    switch (selectedTab) {
      case 0:
        fetchReceivedMessages(params);
        break;
      case 1:
        fetchSentMessages(params);
        break;
      case 2:
        fetchStoragedMessages(params);
        break;
    }
  }, [selectedChannelId]);

  // 메시지 클릭 핸들러
  const handleMessageClick = async chatId => {
    await fetchMessageDetail(chatId);
    if (isMobile) {
      setShowDetail(true);
    }
  };

  // 모바일 뒤로가기 핸들러
  const handleBack = () => {
    setShowDetail(false);
    clearSelectedMessage();
  };

  // 채널 선택 핸들러
  const handleChannelChange = value => {
    if (value === "전체") {
      setSelectedChannelId(null);
      // 전체 선택 시 다시 조회
      const params = { word: searchKeyword };
      switch (selectedTab) {
        case 0:
          fetchReceivedMessages(params);
          break;
        case 1:
          fetchSentMessages(params);
          break;
        case 2:
          fetchStoragedMessages(params);
          break;
      }
    } else {
      const channel = channels.find(ch => ch.channelName === value);
      setSelectedChannelId(channel?.channelId || null);
    }
  };

  // 현재 탭에 따른 메시지 목록
  const currentMessages = (() => {
    switch (selectedTab) {
      case 0:
        return receivedMessages;
      case 1:
        return sentMessages;
      case 2:
        return storagedMessages;
      default:
        return [];
    }
  })();

  // 채널 옵션 생성
  const channelOptions = ["전체", ...channels.map(ch => ch.channelName)];

  // 모바일 상세 화면
  if (isMobile && showDetail && selectedMessage) {
    return (
      <Stack
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1300,
          backgroundColor: theme.palette.background.default
        }}
      >
        <SelectedMessageDetail
          message={selectedMessage}
          messageType={getMessageType(selectedTab).toLowerCase()}
          onBack={handleBack}
          isMobile={isMobile}
        />
      </Stack>
    );
  }

  return (
    <>
      <Stack
        direction={isMobile ? "column" : "row"}
        sx={{ height: "calc(100vh - 73px)", width: "100%", paddingLeft: isMobile ? 0 : "36px" }}
      >
        {/* 좌측 리스트 */}
        <Stack
          sx={theme => ({
            maxWidth: isMobile ? "100%" : "487px",
            width: "100%",
            pt: isMobile ? "0" : "30px",
            height: "100%",
            overflowY: "auto",
            scrollbarGutter: "stable",
            borderRight: isMobile ? "none" : `1px solid ${theme.palette.border.line3}`
          })}
        >
          <Stack spacing={2.5}>
            {/* 검색 + 메시지 작성 버튼 */}
            {!isMobile && (
              <Stack direction="row" justifyContent="center" alignItems="center" spacing={1.25} px="2.5rem">
                <TextField
                  size="small"
                  placeholder="메시지 검색"
                  value={searchKeyword}
                  onChange={e => setSearchKeyword(e.target.value)}
                  sx={{
                    maxWidth: "720px",
                    width: "100%",
                    "& .MuiOutlinedInput-root": {
                      height: "2rem",
                      borderRadius: "20px",
                      backgroundColor: theme.palette.gray.G12,
                      color: theme.palette.etc.text9,
                      "& fieldset": {
                        borderColor: theme.palette.border.line3
                      },
                      "&:hover fieldset": {
                        borderColor: theme.palette.border.line3
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: theme.palette.border.line3,
                        borderWidth: "1px"
                      }
                    },
                    "& .MuiOutlinedInput-input": {
                      ...theme.typography.variable.smRegular120,
                      "&::placeholder": {
                        color: theme.palette.etc.text9,
                        opacity: 1
                      }
                    }
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Image alt="검색" src={`/icon-search-${mode === "DARK" ? "white" : "gray"}.svg`} width={18} height={18} />
                      </InputAdornment>
                    )
                  }}
                />
                <Box
                  onClick={() => openSendPostModal({ userDisplayName: "", channelId: "", userId: "" })}
                  sx={{ cursor: "pointer" }}
                >
                  <Image src="/icon-chatRoom.svg" width={28} height={28} alt="메시지 작성" />
                </Box>
              </Stack>
            )}

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={theme => ({ borderBottom: `1px solid ${theme.palette.border.line3}` })}
            >
              {/* 탭 */}
              <CommonTabs
                tabItems={[{ title: "받은 메시지" }, { title: "보낸 메시지" }, { title: "메시지 보관함" }]}
                selectedTab={selectedTab}
                onChange={(e, value) => setSelectedTab(value)}
                width={isMobile ? "3.75rem" : "7.5em"}
                forceFullWidth={isMobile}
                labelSx={{ fontSize: "0.875rem" }}
              />
              {!isMobile && (
                <CommonSelect
                  label=""
                  items={channelOptions}
                  defaultValue="전체"
                  width="5rem"
                  maxWidth="8rem"
                  onChange={handleChannelChange}
                  menuProps={{
                    anchorOrigin: {
                      vertical: "bottom",
                      horizontal: "center"
                    },
                    transformOrigin: {
                      vertical: "top",
                      horizontal: "center"
                    }
                  }}
                />
              )}
            </Stack>
          </Stack>

          {/* 모바일 채널 필터 */}
          {isMobile && (
            <Stack direction="row" justifyContent="space-between" alignItems="center" px="1rem" mt="18px">
              <CommonSelect
                label=""
                items={channelOptions}
                defaultValue="전체"
                width="5rem"
                maxWidth="8rem"
                onChange={handleChannelChange}
                sx={{
                  "& .MuiTypography-root": { fontSize: "13px" }
                }}
                hasTitleItem
                menuProps={{
                  anchorOrigin: {
                    vertical: "bottom",
                    horizontal: "center"
                  },
                  transformOrigin: {
                    vertical: "top",
                    horizontal: "center"
                  }
                }}
              />
            </Stack>
          )}

          {/* 메시지 목록 */}
          <Stack
            pt={isMobile ? "0" : "1.6em"}
            sx={{
              width: "100%",
              overflowY: "auto",
              overflowX: "hidden",
              height: "100%",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": { display: "none" }
            }}
          >
            {currentMessages?.length > 0 ? (
              currentMessages.map(message => (
                <MessageItem
                  key={message.chatId}
                  message={message}
                  messageType={getMessageType(selectedTab).toLowerCase()}
                  selected={selectedMessage?.chatId === message.chatId}
                  onClick={() => handleMessageClick(message.chatId)}
                  onStored={() => addToStorage(message.chatId)}
                />
              ))
            ) : (
              <Box
                sx={theme => ({
                  marginTop: "40px",
                  textAlign: "center",
                  ...theme.typography.variable.defaultRegular160,
                  ...(isMobile && { fontSize: "14px" })
                })}
              >
                메시지가 없습니다.
              </Box>
            )}
          </Stack>
        </Stack>

        {/* 우측 상세 보기 */}
        {!isMobile && (
          <Stack sx={{ width: "100%", height: "100%", overflowY: "auto" }}>
            {selectedMessage ? (
              <SelectedMessageDetail message={selectedMessage} messageType={getMessageType(selectedTab).toLowerCase()} />
            ) : (
              <Stack mt="11rem" alignItems="center" justifyContent="center">
                <Typography sx={{ ...theme.typography.variable.xl2Bold120, color: theme.palette.etc.text5 }}>
                  선택한 메시지가 없습니다.
                </Typography>
                <Typography sx={{ ...theme.typography.variable.defaultRegular180, color: theme.palette.etc.text9 }}>
                  여기서 보려면 메시지를 선택하세요.
                </Typography>
              </Stack>
            )}
          </Stack>
        )}
      </Stack>

      {/* 메시지 작성 모달 */}
      <SendMessageModal />
    </>
  );
}
