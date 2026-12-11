"use client";

import api from "@/utils/api";
import { formatToKST } from "@/utils/date";
import { devLog } from "@/utils/log";

// 공통 응답 체크
const verifyResponse = res => {
  if (res?.data?.returnCode === 200) return res.data.data;
  devLog("error", " API 응답 오류", res);
  throw new Error("API error");
};

// 날짜 변환 포함
const convertMessageList = (list = []) =>
  list.map(item => ({
    ...item,
    sendAt: item.sendAt ? formatToKST(item.sendAt) : null
  }));

// 메시지 목록 조회
export const getMessages = async ({ messageType = "RECEIVE", word = "", channelId = null } = {}) => {
  try {
    const params = { messageType };

    if (word) params.word = word;
    if (channelId) params.channelId = channelId;

    const res = await api.get("/message", { params });
    const data = verifyResponse(res);
    return convertMessageList(data);
  } catch (e) {
    devLog("error", "메시지 조회 실패", e);
    return [];
  }
};

// 메시지 발송
export const sendMessage = async ({ receiverType = "ALL", receiverId = 0, channelId = 0, message = "", storageYn = "N" }) => {
  try {
    const res = await api.post("/message", {
      receiverType,
      receiverId: Number(receiverId),
      channelId: Number(channelId),
      message,
      storageYn
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "메시지 발송 실패", e);
    throw e;
  }
};

// 메시지 보관 기능
export const addMessageToStorage = async chatId => {
  try {
    const res = await api.post("/message/storage", null, {
      params: { chatId }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "메시지 보관 실패", e);
    throw e;
  }
};

// 메시지 삭제
export const deleteMessage = async chatId => {
  try {
    const res = await api.patch("/message/delete", null, {
      params: { chatId }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", " 메시지 삭제 실패", e);
    throw e;
  }
};

// 메시지 단일 조회 (읽음 처리)
export const getMessageDetail = async chatId => {
  try {
    const res = await api.get(`/message/${chatId}`);
    const data = verifyResponse(res);
    return {
      ...data,
      sendAt: data.sendAt ? formatToKST(data.sendAt) : null
    };
  } catch (e) {
    devLog("error", "메시지 단일 조회 실패", e);
    throw e;
  }
};

// 필명 검색
export const searchDisplayName = async displayName => {
  try {
    const res = await api.get("/message/search-displayname", {
      params: { displayName }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", " 필명 검색 실패", e);
    return [];
  }
};

// 메시지 채널 목록 조회
export const getMessageChannels = async (messageType = "RECEIVE") => {
  try {
    const res = await api.get("/message/channels", {
      params: { messageType }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "메시지 채널 목록 조회 실패", e);
    return [];
  }
};

// 메시지 보관 해제
export const removeFromStorageAPI = async chatId => {
  try {
    const res = await api.delete("/message/storage-out", {
      params: { chatId }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "메시지 보관 해제 실패", e);
    throw e;
  }
};

// 메시지 신고
export const reportMessage = async ({
  reporterId,
  reportType = "SPAM",
  content = "",
  channelId = 0,
  postId = 0,
  commentId = 0,
  chatId = 0
}) => {
  try {
    const res = await api.post("/report", {
      reporterId,
      reportType,
      content,
      channelId,
      postId,
      commentId,
      chatId
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "신고 실패", e);
    throw e;
  }
};

export default {
  getMessages,
  sendMessage,
  addMessageToStorage,
  deleteMessage,
  getMessageDetail,
  searchDisplayName,
  getMessageChannels,
  removeFromStorageAPI,
  reportMessage
};
