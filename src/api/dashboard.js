"use client";

import api from "@/utils/api";
import { devLog } from "@/utils/log";

// 공통 응답 체크
const verifyResponse = res => {
  if (res?.data?.returnCode === 200 || res?.status === 200) return res.data.data;
  devLog("error", "API 응답 오류", res);
  throw new Error("API error");
};

//  대시보드 기본

// 채널 대시보드 조회
export const getDashboard = async ({ channelId, userId }) => {
  try {
    const res = await api.get("/channel/dashboard", {
      params: { channelId, userId }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "채널 대시보드 조회 실패", e);
    throw e;
  }
};

//  게시물 관리

// 게시물 목록 조회
export const getChannelPosts = async ({
  channelId,
  page = 0,
  size = 10,
  sort = "createAt,DESC",
  mediaYn = null,
  membershipType = null
}) => {
  try {
    const params = { channelId, page, size, sort };
    if (mediaYn) params.mediaYn = mediaYn;
    if (membershipType) params.membershipType = membershipType;

    const res = await api.get("/channel/channel-post", { params });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "게시물 목록 조회 실패", e);
    throw e;
  }
};

// 게시물 삭제 (복수)
export const deletePosts = async postIds => {
  try {
    const res = await api.patch("/post/list", { postIds });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "게시물 삭제 실패", e);
    throw e;
  }
};

//  댓글 관리

// 댓글 목록 조회
export const getChannelComments = async ({ channelId, page = 0, size = 10, sort = "createAt,DESC" }) => {
  try {
    const res = await api.get("/channel/channel-comment", {
      params: { channelId, page, size, sort }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "댓글 목록 조회 실패", e);
    throw e;
  }
};

// 댓글 삭제 (복수)
export const deleteComments = async ({ channelId, commentIds }) => {
  try {
    const res = await api.patch("/channel/channel-comment/delete", {
      channelId,
      commentIds
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "댓글 삭제 실패", e);
    throw e;
  }
};

//  구독자 관리

// 구독자 목록 조회
export const getChannelSubscribers = async ({
  channelId,
  page = 0,
  size = 10,
  sort = "createAt,DESC",
  subscriber = "",
  subscriptionType = null,
  productType = null,
  isPay = null,
  subscribeStartAt = null,
  subscribeEndAt = null,
  cancelYn = null,
  refundYn = null
} = {}) => {
  try {
    const params = {
      channelId,
      page,
      size,
      sort
    };
    if (subscriber) params.subscriber = subscriber;
    if (subscriptionType) params.subscriptionType = subscriptionType;
    if (productType) params.productType = productType;
    if (isPay) params.isPay = isPay;
    if (subscribeStartAt) params.subscribeStartAt = subscribeStartAt;
    if (subscribeEndAt) params.subscribeEndAt = subscribeEndAt;
    if (cancelYn) params.cancelYn = cancelYn;
    if (refundYn) params.refundYn = refundYn;

    const res = await api.get("/channel/channel-subscriber", {
      params,
      paramsSerializer: params => {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (value !== null && value !== undefined && value !== "") {
            searchParams.append(key, value);
          }
        });
        return searchParams.toString();
      }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "구독자 목록 조회 실패", e);
    throw e;
  }
};

//  푸시 알림

// 푸시 발송 내역 조회
export const getPushHistories = async ({ page = 0, size = 10, sort = "a,DESC" } = {}) => {
  try {
    const res = await api.get("/app-push", {
      params: { page, size, sort }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "푸시 발송 내역 조회 실패", e);
    throw e;
  }
};

// 푸시 잔여량 조회
export const getPushStock = async channelId => {
  try {
    const res = await api.get("/app-push/stock", {
      params: { channelId }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "푸시 잔여량 조회 실패", e);
    throw e;
  }
};

// 푸시 발송
export const sendPush = async postIds => {
  try {
    const res = await api.post("/app-push/send", { postIds });

    if (res?.data?.returnCode === 902) {
      const error = new Error(res.data.returnMessage);
      error.code = 902;
      error.message = res.data.returnMessage;
      throw error;
    }

    return verifyResponse(res);
  } catch (e) {
    devLog("error", "푸시 발송 실패", e);
    throw e;
  }
};

//  Prime 관련

// Prime 등록 가능 여부 조회
export const getPrimeRegister = async channelId => {
  try {
    const res = await api.get("/channel/prime-register", {
      params: { channelId }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "Prime 등록 가능 여부 조회 실패", e);
    throw e;
  }
};

// Prime 알림 신청 여부 조회
export const getPrimeNoti = async () => {
  try {
    const res = await api.get("/channel/prime-noti");
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "Prime 알림 신청 여부 조회 실패", e);
    throw e;
  }
};

// Prime 알림 신청
export const updatePrimeNoti = async (primeNotiYn = "Y") => {
  try {
    const res = await api.patch("/channel/prime-noti", null, {
      params: { primeNotiYn }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "Prime 알림 신청 실패", e);
    throw e;
  }
};

//  상품 관리 (Prime 채널)

// 상품 목록 조회
export const getProducts = async ({ channelId, saleYn = "", page = 0, size = 10 }) => {
  try {
    const res = await api.get("/product-management/list", {
      params: { channelId, saleYn, page, size }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "상품 목록 조회 실패", e);
    throw e;
  }
};

// 상품 등록
export const registerProduct = async ({
  channelId,
  productType,
  subscriptionType,
  originalPrice,
  discountPrice,
  saleStartDate,
  saleEndDate,
  saleQuantity,
  saleYn,
  description
}) => {
  try {
    const res = await api.post("/product-management/register", {
      channelId,
      productType,
      subscriptionType,
      originalPrice,
      discountPrice,
      saleStartDate,
      saleEndDate,
      saleQuantity,
      saleYn,
      description
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "상품 등록 실패", e);
    throw e;
  }
};

// 상품 수정 (판매 여부 변경 포함)
export const updateProduct = async ({
  productId,
  channelId,
  productType,
  subscriptionType,
  originalPrice,
  discountPrice,
  saleStartDate,
  saleEndDate,
  saleQuantity,
  saleYn,
  description
}) => {
  try {
    const res = await api.patch("/product-management/update", {
      productId,
      channelId,
      productType,
      subscriptionType,
      originalPrice,
      discountPrice,
      saleStartDate,
      saleEndDate,
      saleQuantity,
      saleYn,
      description
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "상품 수정 실패", e);
    throw e;
  }
};

//  매출 분석 (Prime 채널)

// 30일 통계 조회
export const getStatistics30Days = async channelId => {
  try {
    const res = await api.get("/statistics/channel-order/30days", {
      params: { channelId }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "30일 통계 조회 실패", e);
    throw e;
  }
};

export default {
  // 대시보드 기본
  getDashboard,
  // 게시물 관리
  getChannelPosts,
  deletePosts,
  // 댓글 관리
  getChannelComments,
  deleteComments,
  // 구독자 관리
  getChannelSubscribers,
  // 푸시 알림
  getPushHistories,
  getPushStock,
  sendPush,
  // Prime 관련
  getPrimeRegister,
  getPrimeNoti,
  updatePrimeNoti,
  // 상품 관리
  getProducts,
  registerProduct,
  updateProduct,
  // 매출 분석
  getStatistics30Days
};
