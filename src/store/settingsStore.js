// store/settingsStore.js
import {
  cancelOrder,
  confirmBillingOrder,
  confirmGiftOrder,
  confirmOrder,
  createBillingPreorder,
  createGiftPreorder,
  createPreorder,
  getCustomerKey,
  getGiftDetail,
  getGiftProducts,
  getPrimeOrders,
  getPrimeProducts,
  getProductDetail,
  getReceivedGifts,
  getSellerInfo,
  getSentGifts,
  getSubscriptionDetail,
  updateBillingKey,
  useGift,
  usePrimeOrder
} from "@/api/settings";
import { create } from "zustand";

import { devLog } from "@/utils/log";

const useSettingsStore = create((set, get) => ({
  // ==================== 상태 ====================
  primeProducts: [],
  primeSubscribeOrders: [],
  primeChannelOrders: [],
  primeAppPushOrders: [],
  preorderData: null,
  subscriptionDetail: null,
  customerKey: null,
  isLoading: false,

  // 정기결제 관련
  productDetail: null,
  sellerInfo: null,
  billingPreorderData: null,

  // 선물 관련
  giftProducts: [],
  myGiftProducts: [],
  receivedGifts: [],
  sentGifts: [],
  giftDetail: null,
  createGiftPreorder: [],
  confirmGiftOrder: [],

  // ==================== 프라임엣지 상품 ====================

  // 프라임엣지 상품 목록 조회
  fetchPrimeProducts: async () => {
    set({ isLoading: true });
    try {
      const data = await getPrimeProducts();
      set({ primeProducts: data || [] });
      return data;
    } finally {
      set({ isLoading: false });
    }
  },

  // 프라임엣지 결제 목록 조회 (카테고리별)
  fetchPrimeOrders: async productCategory => {
    set({ isLoading: true });
    try {
      const data = await getPrimeOrders(productCategory);

      switch (productCategory) {
        case "PRIME_SUBSCRIBE":
          set({ primeSubscribeOrders: data || [] });
          break;
        case "PRIME_CHANNEL":
          set({ primeChannelOrders: data || [] });
          break;
        case "PRIME_APP_PUSH":
          set({ primeAppPushOrders: data || [] });
          break;
        default:
          break;
      }

      return data;
    } finally {
      set({ isLoading: false });
    }
  },

  // 모든 프라임엣지 결제 목록 조회
  fetchAllPrimeOrders: async () => {
    set({ isLoading: true });
    try {
      const [subscribeOrders, channelOrders, appPushOrders] = await Promise.all([
        getPrimeOrders("PRIME_SUBSCRIBE"),
        getPrimeOrders("PRIME_CHANNEL"),
        getPrimeOrders("PRIME_APP_PUSH")
      ]);

      set({
        primeSubscribeOrders: subscribeOrders || [],
        primeChannelOrders: channelOrders || [],
        primeAppPushOrders: appPushOrders || []
      });

      return { subscribeOrders, channelOrders, appPushOrders };
    } finally {
      set({ isLoading: false });
    }
  },

  // 프라임엣지 사용하기
  usePrimeOrder: async ({ orderId, channelId = null }) => {
    try {
      const data = await usePrimeOrder({ orderId, channelId });
      // devLog("info", "프라임엣지 사용 성공");
      await get().fetchAllPrimeOrders();
      return data;
    } catch (error) {
      devLog("error", "프라임엣지 사용 실패", error);
      throw error;
    }
  },

  // ==================== 선물 상품 ====================

  // 내 선물 상품 목록 조회 (categoryId 없이 호출)
  fetchMyGiftProducts: async () => {
    set({ isLoading: true });
    try {
      const data = await getGiftProducts();
      set({ myGiftProducts: data || [] });
      return data;
    } catch (error) {
      devLog("error", "내 선물 상품 목록 조회 실패", error);
      return [];
    } finally {
      set({ isLoading: false });
    }
  },

  // 선물 상품 목록 조회 (카테고리별 타 사용자 상품)
  fetchGiftProducts: async categoryId => {
    set({ isLoading: true });
    try {
      const data = await getGiftProducts(categoryId);
      set({ giftProducts: data || [] });
      return data;
    } catch (error) {
      devLog("error", "선물 상품 목록 조회 실패", error);
      return [];
    } finally {
      set({ isLoading: false });
    }
  },

  // 받은 선물 목록 조회
  fetchReceivedGifts: async (useYn = null) => {
    set({ isLoading: true });
    try {
      const data = await getReceivedGifts(useYn);
      set({ receivedGifts: data || [] });
      return data;
    } catch (error) {
      devLog("error", "받은 선물 목록 조회 실패", error);
      return [];
    } finally {
      set({ isLoading: false });
    }
  },

  // 나의 선물하기 목록 조회
  fetchSentGifts: async (params = {}) => {
    set({ isLoading: true });
    try {
      const data = await getSentGifts(params);
      set({ sentGifts: data || [] });
      return data;
    } catch (error) {
      devLog("error", "나의 선물하기 목록 조회 실패", error);
      return [];
    } finally {
      set({ isLoading: false });
    }
  },

  // 선물 상세 조회
  fetchGiftDetail: async orderId => {
    set({ isLoading: true });
    try {
      const data = await getGiftDetail(orderId);
      set({ giftDetail: data });
      return data;
    } catch (error) {
      devLog("error", "선물 상세 조회 실패", error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  // 선물 사용하기
  useGift: async orderId => {
    try {
      const data = await useGift(orderId);
      // devLog("info", "선물 사용 성공");
      // 받은 선물 목록 갱신
      await get().fetchReceivedGifts();
      return data;
    } catch (error) {
      devLog("error", "선물 사용 실패", error);
      throw error;
    }
  },

  // ==================== 주문/결제 (프라임 상품) ====================

  // 사전 주문 등록 (프라임 상품)
  createPreorder: async ({ productId, orderQty }) => {
    try {
      const data = await createPreorder({ productId, orderQty });
      set({ preorderData: data });
      // devLog("info", "사전 주문 등록 성공");
      return data;
    } catch (error) {
      devLog("error", "사전 주문 등록 실패", error);
      throw error;
    }
  },

  // 주문 완료 처리 (프라임 상품)
  confirmOrder: async ({ orderId, orderAmt, paymentKey }) => {
    try {
      const data = await confirmOrder({ orderId, orderAmt, paymentKey });
      // devLog("info", "주문 완료 처리 성공");
      set({ preorderData: null });
      await get().fetchAllPrimeOrders();
      return data;
    } catch (error) {
      devLog("error", "주문 완료 처리 실패", error);
      throw error;
    }
  },

  // 주문 취소 (환불)
  cancelOrder: async ({ orderId, cancelReason }) => {
    try {
      const data = await cancelOrder({ orderId, cancelReason });
      // devLog("info", "주문 취소 성공");
      await get().fetchAllPrimeOrders();
      return data;
    } catch (error) {
      devLog("error", "주문 취소 실패", error);
      throw error;
    }
  },

  // ==================== 주문/결제 (선물 상품) ====================

  // 선물 사전 주문 생성
  createGiftPreorder: async ({ productId, orderQty, receiverId }) => {
    try {
      const data = await createGiftPreorder({ productId, orderQty, receiverId });
      // devLog("info", "선물 사전 주문 생성 성공");
      return data; // ← 이 부분이 빠져있었음
    } catch (error) {
      console.error("선물 사전 주문 생성 실패:", error);
      throw error;
    }
  },
  // 선물 결제 확인
  confirmGiftOrder: async ({ orderId, orderAmt, paymentKey }) => {
    try {
      const data = await confirmGiftOrder({ orderId, orderAmt, paymentKey });
      // devLog("info", "선물 사전 주문 생성 성공");
      return data;
    } catch (error) {
      console.error("선물 결제 확인 실패:", error);
      throw error;
    }
  },

  // ==================== 정기결제 (구독 상품) ====================

  // 상품 상세 조회
  fetchProductDetail: async productId => {
    set({ isLoading: true });
    try {
      const data = await getProductDetail(productId);
      set({ productDetail: data });
      return data;
    } catch (error) {
      devLog("error", "상품 상세 조회 실패", error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  // 판매자 정보 조회
  fetchSellerInfo: async channelId => {
    try {
      const data = await getSellerInfo(channelId);
      set({ sellerInfo: data });
      return data;
    } catch (error) {
      devLog("error", "판매자 정보 조회 실패", error);
      throw error;
    }
  },

  // 사전 주문 등록 (정기결제)
  createBillingPreorder: async productId => {
    try {
      const data = await createBillingPreorder(productId);
      set({ billingPreorderData: data });
      // devLog("info", "정기결제 사전 주문 등록 성공");
      return data;
    } catch (error) {
      devLog("error", "정기결제 사전 주문 등록 실패", error);
      throw error;
    }
  },

  // 정기결제 주문 완료 처리
  confirmBillingOrder: async ({ orderId, customerKey, authKey }) => {
    try {
      const data = await confirmBillingOrder({ orderId, customerKey, authKey });
      // devLog("info", "정기결제 주문 완료 처리 성공");
      set({ billingPreorderData: null });
      return data;
    } catch (error) {
      devLog("error", "정기결제 주문 완료 처리 실패", error);
      throw error;
    }
  },

  // ==================== 구독 관리 ====================

  // 구독 결제 상세 내역 조회
  fetchSubscriptionDetail: async orderId => {
    set({ isLoading: true });
    try {
      const data = await getSubscriptionDetail(orderId);
      set({ subscriptionDetail: data });
      return data;
    } catch (error) {
      devLog("error", "구독 결제 상세 내역 조회 실패", error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  // 고객 키 조회 (토스 결제용)
  fetchCustomerKey: async () => {
    try {
      const data = await getCustomerKey();
      set({ customerKey: data });
      return data;
    } catch (error) {
      devLog("error", "고객 키 조회 실패", error);
      throw error;
    }
  },

  // 빌링 키 변경 (결제 수단 변경)
  updateBillingKey: async ({ orderId, customerKey, authKey }) => {
    try {
      const data = await updateBillingKey({ orderId, customerKey, authKey });
      // devLog("info", "빌링 키 변경 성공");
      await get().fetchSubscriptionDetail(orderId);
      return data;
    } catch (error) {
      devLog("error", "빌링 키 변경 실패", error);
      throw error;
    }
  },

  // ==================== 유틸리티 ====================

  // 사전 주문 데이터 초기화
  clearPreorderData: () => {
    set({ preorderData: null });
  },

  // 정기결제 사전 주문 데이터 초기화
  clearBillingPreorderData: () => {
    set({ billingPreorderData: null });
  },

  // 구독 상세 초기화
  clearSubscriptionDetail: () => {
    set({ subscriptionDetail: null });
  },

  // 상품 상세 초기화
  clearProductDetail: () => {
    set({ productDetail: null, sellerInfo: null });
  },

  // 선물 상세 초기화
  clearGiftDetail: () => {
    set({ giftDetail: null });
  },

  // 선물 관련 상태 초기화
  clearGiftData: () => {
    set({
      giftProducts: [],
      myGiftProducts: [],
      receivedGifts: [],
      sentGifts: [],
      giftDetail: null
    });
  },

  // 전체 상태 초기화
  resetStore: () => {
    set({
      primeProducts: [],
      primeSubscribeOrders: [],
      primeChannelOrders: [],
      primeAppPushOrders: [],
      preorderData: null,
      subscriptionDetail: null,
      customerKey: null,
      isLoading: false,
      productDetail: null,
      sellerInfo: null,
      billingPreorderData: null,
      giftProducts: [],
      myGiftProducts: [],
      receivedGifts: [],
      sentGifts: [],
      giftDetail: null
    });
  }
}));

export default useSettingsStore;
