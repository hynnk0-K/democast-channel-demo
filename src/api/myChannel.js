"use client";

import { authApi } from "@/api/index";

import { formatToKST, timeAgo } from "@/utils/date";
import { devLog } from "@/utils/log";

//채널 생성
const postMyChannel = async userId => {
  try {
    const res = await authApi.post(`/channel`, {
      channelId: 0,
      userId: userId,
      careerDetails: "string",
      channelName: "string",
      introMessage: "string",
      introduce: "string"
    });
    // devLog("info", "res", res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
  }
};
//채널 홈 조회
const getChannelHome = async (channelId, userId) => {
  try {
    const res = await authApi.get(`/channel?channelId=${channelId}&userId=${userId}`);
    return res;
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
  }
};
//채널 홈 조회
const getChannelHomeOther = async (channelId, userId) => {
  try {
    const res = await authApi.get(`/channel?channelId=${channelId}&userId=${userId}`);
    return res;
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
  }
};
//채널 프로필 편집
const patchChannelProfile = async profileData => {
  try {
    const res = await authApi.patch("/channel/profile", profileData);
    // devLog("info", "프로필 수정 완료:", res);
  } catch (error) {
    devLog("warn", "프로필 수정 실패", error);
    throw error;
  }
};
//채널 구독하기
const postChannelSubscribe = async channelId => {
  try {
    const res = await authApi.post("/channel/subscribe", { channelId: channelId, userId: "" });
    // devLog("info", "구독 완료:", res);
  } catch (error) {
    devLog("warn", "프로필 수정 실패", error);
    throw error;
  }
};
const myChannelApis = {
  // postMyChannel,
  // getChannelHome,
  // getChannelHomeOther,
  // patchChannelProfile,
  // postChannelSubscribe,
};

export default myChannelApis;
