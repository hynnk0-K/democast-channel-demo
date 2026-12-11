import {
  addMessageToStorage,
  deleteMessage,
  getMessageChannels,
  getMessageDetail,
  getMessages,
  removeFromStorageAPI,
  reportMessage,
  searchDisplayName,
  sendMessage
} from "@/api/message";
import { create } from "zustand";

import { devLog } from "@/utils/log";

const useMessageStore = create((set, get) => ({
  // 상태
  receivedMessages: [],
  sentMessages: [],
  storagedMessages: [],
  channels: [],
  searchResults: [],
  selectedMessage: null,

  // 받은 메시지 목록 조회
  fetchReceivedMessages: async ({ word = "", channelId = null } = {}) => {
    const data = await getMessages({ messageType: "RECEIVE", word, channelId });
    set({ receivedMessages: data });
  },

  // 보낸 메시지 목록 조회
  fetchSentMessages: async ({ word = "", channelId = null } = {}) => {
    const data = await getMessages({ messageType: "SEND", word, channelId });
    set({ sentMessages: data });
  },

  // 보관 메시지 목록 조회
  fetchStoragedMessages: async ({ word = "", channelId = null } = {}) => {
    const data = await getMessages({ messageType: "STORAGE", word, channelId });
    set({ storagedMessages: data });
  },

  // 채널 목록 조회
  fetchChannels: async (messageType = "RECEIVE") => {
    const data = await getMessageChannels(messageType);
    set({ channels: data });
  },

  // 메시지 단일 조회 (읽음 처리)
  fetchMessageDetail: async chatId => {
    const data = await getMessageDetail(chatId);
    set({ selectedMessage: data });

    // 받은 메시지 목록에서 읽음 상태 업데이트
    set(state => ({
      receivedMessages: state.receivedMessages.map(msg => (msg.chatId === chatId ? { ...msg, readYn: "Y" } : msg))
    }));

    return data;
  },

  // 메시지 전송
  sendMessage: async payload => {
    await sendMessage(payload);
    // devLog("info", " 메시지 발송 성공");

    // 발송 후 보낸 메시지 목록 갱신
    await get().fetchSentMessages();
  },

  // 메시지 보관 추가
  addToStorage: async chatId => {
    try {
      await addMessageToStorage(chatId);
      // devLog("info", "메시지 보관 성공");
      await get().fetchStoragedMessages();
      return { success: true };
    } catch (error) {
      devLog("error", "메시지 보관 실패", error);
      // 에러 응답 확인
      if (error.response?.data?.returnCode === 500) {
        return { success: false, message: "이미 보관한 메시지입니다." };
      }
      return { success: false, message: "메시지 보관에 실패했습니다." };
    }
  },

  // 보관 해제
  removeFromStorage: async chatId => {
    await removeFromStorageAPI(chatId);
    // devLog("info", " 메시지 보관 해제 성공");

    set(state => ({
      storagedMessages: state.storagedMessages.filter(m => m.chatId !== chatId)
    }));
  },

  // 메시지 삭제
  deleteMessage: async chatId => {
    await deleteMessage(chatId);
    // devLog("info", " 메시지 삭제 성공");

    set(state => ({
      receivedMessages: state.receivedMessages.filter(m => m.chatId !== chatId),
      sentMessages: state.sentMessages.filter(m => m.chatId !== chatId),
      storagedMessages: state.storagedMessages.filter(m => m.chatId !== chatId),
      selectedMessage: state.selectedMessage?.chatId === chatId ? null : state.selectedMessage
    }));
  },

  // 메시지 신고
  reportMessage: async ({ reporterId, reportType, content, chatId, channelId = 0 }) => {
    await reportMessage({
      reporterId,
      reportType,
      content,
      channelId,
      postId: 0,
      commentId: 0,
      chatId
    });
    // devLog("info", " 메시지 신고 성공");
  },

  // 필명 검색
  searchDisplayName: async displayName => {
    const results = await searchDisplayName(displayName);
    set({ searchResults: results });
    return results;
  },

  // 선택된 메시지 초기화
  clearSelectedMessage: () => {
    set({ selectedMessage: null });
  },

  // 검색 결과 초기화
  clearSearchResults: () => {
    set({ searchResults: [] });
  }
}));

export default useMessageStore;
