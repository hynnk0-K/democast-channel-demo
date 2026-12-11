"use client";

import api from "@/utils/api";
import { devLog } from "@/utils/log";

// 공통 응답 체크
const verifyResponse = res => {
  if (res?.data?.returnCode === 200) return res.data.data;
  devLog("error", "API 응답 오류", res);
  throw new Error("API error");
};

// 프라임엣지 상품 목록 조회
export const getPrimeProducts = async () => {
  try {
    const res = await api.get("/product/prime");
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "프라임엣지 상품 목록 조회 실패", e);
    return [];
  }
};

// 프라임엣지 결제 목록 조회
export const getPrimeOrders = async productCategory => {
  try {
    const res = await api.get("/my/order/prime", {
      params: { productCategory }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "프라임엣지 결제 목록 조회 실패", e);
    return [];
  }
};

// 프라임엣지 사용하기
export const usePrimeOrder = async ({ orderId, channelId = null }) => {
  try {
    const params = { orderId };
    if (channelId) params.channelId = channelId;

    const res = await api.patch("/my/order/prime-use", null, { params });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "프라임엣지 사용 실패", e);
    throw e;
  }
};

//  선물 상품

// 선물 상품 목록 조회 (내 상품 또는 카테고리별 타 사용자 상품)
export const getGiftProducts = async (categoryId = null) => {
  try {
    const params = {};
    if (categoryId) params.categoryId = categoryId;

    const res = await api.get("/product/gift", { params });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "선물 상품 목록 조회 실패", e);
    return [];
  }
};

// 받은 선물 목록 조회
export const getReceivedGifts = async (useYn = null) => {
  try {
    const params = {};
    if (useYn) params.useYn = useYn;

    const res = await api.get("/my/gift/receive", { params });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "받은 선물 목록 조회 실패", e);
    return [];
  }
};

// 나의 선물하기 목록 조회
export const getSentGifts = async ({
  detailYn = null,
  orderStartDate = null,
  orderEndDate = null,
  subscriptionType = null,
  cancelYn = null
} = {}) => {
  try {
    const params = {};
    if (detailYn) params.detailYn = detailYn;
    if (orderStartDate) params.orderStartDate = orderStartDate;
    if (orderEndDate) params.orderEndDate = orderEndDate;
    if (subscriptionType) params.subscriptionType = subscriptionType;
    if (cancelYn) params.cancelYn = cancelYn;

    const res = await api.get("/my/gift/send", { params });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "나의 선물하기 목록 조회 실패", e);
    return [];
  }
};

// 선물 사용하기
export const useGift = async orderId => {
  try {
    const res = await api.patch("/my/gift/use", null, {
      params: { orderId }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "선물 사용 실패", e);
    throw e;
  }
};

// 선물 사전 주문 생성
export const createGiftPreorder = async ({ productId, orderQty, receiverId }) => {
  try {
    const res = await api.post("/order/preorder", {
      productId,
      orderQty,
      giftYn: "Y",
      giftReceiverId: receiverId
    });

    return verifyResponse(res);
  } catch (e) {
    devLog("error", "선물 사전 주문 생성 실패", e);
    throw e;
  }
};

// 선물 결제 확인
export const confirmGiftOrder = async ({ orderId, orderAmt, paymentKey }) => {
  try {
    const res = await api.post("/order/confirm", {
      orderId,
      orderAmt,
      paymentKey
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "선물 결제 확인 실패", e);
    throw e;
  }
};

//  주문/결제 (프라임 상품)

// 사전 주문 등록 (프라임 상품)
export const createPreorder = async ({ productId, orderQty }) => {
  try {
    const res = await api.post("/order/preorder", {
      productId,
      orderQty
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "사전 주문 등록 실패", e);
    throw e;
  }
};

// 주문 완료 처리 (프라임 상품)
export const confirmOrder = async ({ orderId, orderAmt, paymentKey }) => {
  try {
    const res = await api.post("/order/confirm", {
      orderId,
      orderAmt,
      paymentKey
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "주문 완료 처리 실패", e);
    throw e;
  }
};

// 주문 취소 (환불)
export const cancelOrder = async ({ orderId, cancelReason }) => {
  try {
    const res = await api.post("/order/cancel", {
      orderId,
      cancelReason
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "주문 취소 실패", e);
    throw e;
  }
};

//  정기결제 (구독 상품)

// 상품 상세 조회
export const getProductDetail = async productId => {
  try {
    const res = await api.get(`/product/${productId}`);
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "상품 상세 조회 실패", e);
    throw e;
  }
};

// 판매자 정보 조회
export const getSellerInfo = async channelId => {
  try {
    const res = await api.get(`/product/seller-info`, {
      params: { channelId }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "판매자 정보 조회 실패", e);
    throw e;
  }
};

// 사전 주문 등록 (정기결제)
export const createBillingPreorder = async productId => {
  try {
    const res = await api.post("/order/preorder", { productId });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "정기결제 사전 주문 등록 실패", e);
    throw e;
  }
};

// 정기결제 주문 완료 처리
export const confirmBillingOrder = async ({ orderId, customerKey, authKey }) => {
  try {
    const res = await api.post("/order/confirm-billing", {
      orderId,
      customerKey,
      authKey
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "정기결제 주문 완료 처리 실패", e);
    throw e;
  }
};

//  구독 관리

// 구독 결제 상세 내역 조회 (선물 상세 조회와 동일)
export const getSubscriptionDetail = async orderId => {
  try {
    const res = await api.get(`/my/order/${orderId}`);
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "구독 결제 상세 내역 조회 실패", e);
    throw e;
  }
};

// 선물 상세 조회 (getSubscriptionDetail과 동일한 엔드포인트)
export const getGiftDetail = async orderId => {
  try {
    const res = await api.get(`/my/order/${orderId}`);
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "선물 상세 조회 실패", e);
    throw e;
  }
};

// 고객 키 조회 (토스 결제용)
export const getCustomerKey = async () => {
  try {
    const res = await api.get("/order/customer-key");
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "고객 키 조회 실패", e);
    throw e;
  }
};

// 빌링 키 변경 (결제 수단 변경)
export const updateBillingKey = async ({ orderId, customerKey, authKey }) => {
  try {
    const res = await api.patch("/order/billing-key", {
      orderId,
      customerKey,
      authKey
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", "빌링 키 변경 실패", e);
    throw e;
  }
};

export default {
  getPrimeProducts,
  getPrimeOrders,
  usePrimeOrder,
  getGiftProducts,
  getReceivedGifts,
  getSentGifts,
  useGift,
  getGiftDetail,
  createPreorder,
  confirmOrder,
  cancelOrder,
  getProductDetail,
  getSellerInfo,
  createBillingPreorder,
  confirmBillingOrder,
  getSubscriptionDetail,
  getCustomerKey,
  updateBillingKey
};
