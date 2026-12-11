"use client";

import {
  deleteComments,
  deletePosts,
  getChannelComments,
  getChannelPosts,
  getChannelSubscribers,
  getDashboard,
  getPrimeNoti,
  getPrimeRegister,
  getProducts,
  getPushHistories,
  getPushStock,
  getStatistics30Days,
  registerProduct,
  sendPush,
  updatePrimeNoti,
  updateProduct
} from "@/api/dashboard";
import { create } from "zustand";

import useAuthStore from "@/store/authStore";

import { devLog } from "@/utils/log";

const useDashboardStore = create((set, get) => ({
  // ==================== 상태 ====================

  // 기본 대시보드
  channelNoticeList: [],
  channelPost: [],
  myHomeData: {},
  profileData: {},
  recentChannelPost: null,
  showChannelId: null,
  isLoading: false,

  // 게시물 관리
  posts: [],
  postPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },

  // 댓글 관리
  channelComments: [],
  commentPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },

  // 구독자 관리
  channelSubscribers: [],
  subscriberPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },

  // 푸시 알림
  pushHistories: [],
  pushPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },
  pushRemain: 0,

  // Prime 관련
  primeRegisterResult: null,
  primeNotiYn: false,

  // 상품 관리 (Prime 채널)
  products: [],
  productPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },

  // 매출 분석 (Prime 채널)
  statistics30Days: null,

  // ==================== Setter ====================

  setShowChannelId: showChannelId => set({ showChannelId }),

  setDashboardData: ({
    channelNoticeList = [],
    channelPost = [],
    myHomeData = {},
    recentChannelPost = null,
    profileData = {}
  } = {}) =>
    set({
      channelNoticeList: Array.isArray(channelNoticeList)
        ? channelNoticeList.length > 10
          ? channelNoticeList.slice(-10)
          : channelNoticeList
        : [],
      channelPost: Array.isArray(channelPost) ? channelPost : [],
      myHomeData: myHomeData || {},
      profileData: profileData || {},
      recentChannelPost
    }),

  setAlarmList: channelNoticeList =>
    set({
      channelNoticeList: Array.isArray(channelNoticeList)
        ? channelNoticeList.length > 100
          ? channelNoticeList.slice(-100)
          : channelNoticeList
        : []
    }),

  setChannelPost: channelPost => set({ channelPost: Array.isArray(channelPost) ? channelPost : [] }),
  setMyHomeData: myHomeData => set({ myHomeData: myHomeData || {} }),
  setRecentChannelPost: recentChannelPost => set({ recentChannelPost: recentChannelPost || null }),
  setChannelComments: comments => set({ channelComments: comments }),
  setCommentPageMeta: meta => set({ commentPageMeta: { ...get().commentPageMeta, ...meta } }),
  setPrimeRegisterResult: data => set({ primeRegisterResult: data }),

  // ==================== 대시보드 기본 ====================

  // 채널 대시보드 조회
  fetchDashboard: async channelId => {
    const { userId, channelList } = useAuthStore.getState();
    const { setDashboardData, setShowChannelId, setAlarmList } = get();

    if (!userId || !channelList?.length) {
      devLog("warn", "userId 또는 channelList가 없습니다.");
      return null;
    }
    if (!channelId) {
      devLog("warn", "channelId가 없습니다.");
      return null;
    }

    set({ isLoading: true });
    setShowChannelId(channelId);

    try {
      const data = await getDashboard({ channelId, userId });

      const alarms = (data.channelNoticeList ?? []).slice().sort((a, b) => new Date(b.createAt) - new Date(a.createAt));

      const sortedPosts = (data.channelPost ?? []).slice().sort((a, b) => new Date(b.createAt) - new Date(a.createAt));

      const mappedMyHome = {
        ...(data.myHomeData ?? {}),
        periodPublish: data.myHomeData?.periodPublishRate ?? 0
      };

      const dashboardData = {
        ...data,
        channelNoticeList: alarms,
        channelPost: sortedPosts,
        myHomeData: mappedMyHome
      };

      setDashboardData(dashboardData);
      if (alarms.length > 10) {
        setAlarmList(alarms);
      }

      // devLog("info", "채널 대시보드 조회 성공", dashboardData);
      return dashboardData;
    } catch (error) {
      devLog("error", "채널 대시보드 조회 실패", error);
      return null;
    } finally {
      set({ isLoading: false });
    }
  },

  // ==================== 게시물 관리 ====================

  // 게시물 목록 조회
  fetchPosts: async ({ channelId, page = 0, size = 10, sort = "createAt,DESC", mediaYn = null, membershipType = null }) => {
    set({ isLoading: true });
    try {
      const data = await getChannelPosts({
        channelId,
        page,
        size,
        sort,
        mediaYn,
        membershipType
      });

      const content = data?.content ?? [];
      const pageInfo = data?.page ?? {};

      set({
        posts: content,
        postPageMeta: {
          page: pageInfo.number ?? page,
          size: pageInfo.size ?? size,
          totalPages: pageInfo.totalPages ?? 1,
          totalElements: pageInfo.totalElements ?? 0
        }
      });

      return data;
    } catch (error) {
      devLog("error", "게시물 목록 조회 실패", error);
      set({
        posts: [],
        postPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 }
      });
      return null;
    } finally {
      set({ isLoading: false });
    }
  },

  // 게시물 삭제
  deletePosts: async postIds => {
    try {
      const data = await deletePosts(postIds);
      // devLog("info", "게시물 삭제 성공");
      return data;
    } catch (error) {
      devLog("error", "게시물 삭제 실패", error);
      throw error;
    }
  },

  // 게시물 단건 업데이트 (수정 저장 후 리스트 동기화)
  updatePostItem: updatedPost =>
    set(state => ({
      channelPost: state.channelPost.map(post => (post.postId === updatedPost.postId ? { ...post, ...updatedPost } : post)),
      posts: state.posts.map(post => (post.postId === updatedPost.postId ? { ...post, ...updatedPost } : post))
    })),

  // ==================== 댓글 관리 ====================

  // 댓글 목록 조회
  fetchComments: async ({ channelId, page = 0, size = 10, sort = "createAt,DESC" } = {}) => {
    const cid = channelId ?? get().showChannelId ?? useAuthStore.getState().channelId;
    if (!cid && cid !== 0) {
      devLog("warn", "channelId가 없습니다.");
      return null;
    }

    set({ isLoading: true });
    try {
      const data = await getChannelComments({ channelId: cid, page, size, sort });
      const pageInfo = data?.page ?? {};

      set({
        channelComments: data?.content ?? [],
        commentPageMeta: {
          page: pageInfo.number ?? page,
          size: pageInfo.size ?? size,
          totalPages: pageInfo.totalPages ?? 1,
          totalElements: pageInfo.totalElements ?? 0
        }
      });

      return data;
    } catch (error) {
      devLog("error", "댓글 목록 조회 실패", error);
      return null;
    } finally {
      set({ isLoading: false });
    }
  },

  // 댓글 삭제
  deleteComments: async ({ channelId, commentIds }) => {
    try {
      const data = await deleteComments({ channelId, commentIds });
      // devLog("info", "댓글 삭제 성공");

      // 목록 갱신
      const { commentPageMeta } = get();
      await get().fetchComments({
        channelId,
        page: commentPageMeta.page,
        size: commentPageMeta.size
      });

      return data;
    } catch (error) {
      devLog("error", "댓글 삭제 실패", error);
      throw error;
    }
  },

  // ==================== 구독자 관리 ====================

  // 구독자 목록 조회
  fetchSubscribers: async (params = {}) => {
    const cid = params.channelId ?? get().showChannelId ?? useAuthStore.getState().channelId;
    if (!cid && cid !== 0) {
      devLog("warn", "channelId가 없습니다.");
      return null;
    }

    set({ isLoading: true });
    try {
      const data = await getChannelSubscribers({ ...params, channelId: cid });
      const pageInfo = data?.page ?? {};

      set({
        channelSubscribers: data?.content ?? [],
        subscriberPageMeta: {
          page: pageInfo.number ?? params.page ?? 0,
          size: pageInfo.size ?? params.size ?? 10,
          totalPages: pageInfo.totalPages ?? 1,
          totalElements: pageInfo.totalElements ?? 0
        }
      });

      return data;
    } catch (error) {
      devLog("error", "구독자 목록 조회 실패", error);
      return null;
    } finally {
      set({ isLoading: false });
    }
  },

  // ==================== 푸시 알림 ====================

  // 푸시 발송 내역 조회
  fetchPushHistories: async ({ page = 0, size = 10, sort = "a,DESC" } = {}) => {
    try {
      const data = await getPushHistories({ page, size, sort });
      const pageInfo = data?.page ?? {};

      set({
        pushHistories: data?.content ?? [],
        pushPageMeta: {
          page: pageInfo.number ?? page,
          size: pageInfo.size ?? size,
          totalPages: pageInfo.totalPages ?? 1,
          totalElements: pageInfo.totalElements ?? 0
        }
      });

      return data;
    } catch (error) {
      devLog("error", "푸시 발송 내역 조회 실패", error);
      set({
        pushHistories: [],
        pushPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 }
      });
      return null;
    }
  },

  // 푸시 잔여량 조회
  fetchPushStock: async channelId => {
    try {
      const data = await getPushStock(channelId);
      set({ pushRemain: data ?? 0 });
      return data;
    } catch (error) {
      devLog("error", "푸시 잔여량 조회 실패", error);
      set({ pushRemain: 0 });
      return 0;
    }
  },

  // 푸시 발송
  sendPush: async postIds => {
    try {
      const data = await sendPush(postIds);
      // devLog("info", "푸시 발송 성공");

      // 발송 내역 및 잔여량 갱신
      const { pushPageMeta, showChannelId } = get();
      await get().fetchPushHistories({
        page: pushPageMeta.page,
        size: pushPageMeta.size
      });
      if (showChannelId) {
        await get().fetchPushStock(showChannelId);
      }

      return data;
    } catch (error) {
      devLog("error", "푸시 발송 실패", error);
      throw error;
    }
  },

  // ==================== Prime 관련 ====================

  // Prime 등록 가능 여부 조회
  fetchPrimeRegister: async channelId => {
    try {
      const data = await getPrimeRegister(channelId);
      set({ primeRegisterResult: data });
      return data;
    } catch (error) {
      devLog("error", "Prime 등록 가능 여부 조회 실패", error);
      return null;
    }
  },

  // Prime 알림 신청 여부 조회
  fetchPrimeNoti: async () => {
    try {
      const data = await getPrimeNoti();
      const yn = String(data).toUpperCase() === "Y";
      set({ primeNotiYn: yn });
      return yn;
    } catch (error) {
      devLog("error", "Prime 알림 신청 여부 조회 실패", error);
      set({ primeNotiYn: false });
      return false;
    }
  },

  // Prime 알림 신청
  updatePrimeNoti: async (primeNotiYn = "Y") => {
    try {
      const data = await updatePrimeNoti(primeNotiYn);
      // devLog("info", "Prime 알림 신청 성공");

      // 상태 갱신
      await get().fetchPrimeNoti();
      return data;
    } catch (error) {
      devLog("error", "Prime 알림 신청 실패", error);
      throw error;
    }
  },

  // ==================== 상품 관리 (Prime 채널) ====================

  // 상품 목록 조회
  fetchProducts: async ({ channelId, saleYn = "", page = 0, size = 10 }) => {
    set({ isLoading: true });
    try {
      const data = await getProducts({ channelId, saleYn, page, size });

      const mapped = (data ?? []).map(p => ({
        productId: p.productId,
        periodStart: p.saleStartDate,
        periodEnd: p.saleEndDate,
        productType: p.productType,
        productTypeName: p.productType === "INDIVIDUAL" ? "Standard(개인)" : p.productType || "-",
        subscriptionType: p.subscriptionType,
        subscribeTypeName: p.subscriptionType === "MONTHLY" ? "월간 정기" : p.subscriptionType || "-",
        basePrice: p.originalPrice,
        salePrice: p.discountPrice,
        soldCount: p.saleQuantity,
        saleYn: p.saleYn,
        descriptionList: p.description ? p.description.split("\n").filter(Boolean) : []
      }));

      set({
        products: mapped,
        productPageMeta: {
          page,
          size,
          totalPages: 1,
          totalElements: mapped.length
        }
      });

      return mapped;
    } catch (error) {
      devLog("error", "상품 목록 조회 실패", error);
      set({
        products: [],
        productPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 }
      });
      return [];
    } finally {
      set({ isLoading: false });
    }
  },

  // 상품 등록
  registerProduct: async formData => {
    try {
      const data = await registerProduct(formData);
      // devLog("info", "상품 등록 성공");
      return data;
    } catch (error) {
      devLog("error", "상품 등록 실패", error);
      throw error;
    }
  },

  // 상품 수정 (판매 여부 변경 포함)
  updateProduct: async formData => {
    try {
      const data = await updateProduct(formData);
      // devLog("info", "상품 수정 성공");
      return data;
    } catch (error) {
      devLog("error", "상품 수정 실패", error);
      throw error;
    }
  },

  // 판매 여부 변경 (간편)
  updateSaleYn: async (productId, nextSaleYn) => {
    const { products, showChannelId } = get();
    const target = products.find(p => p.productId === productId);
    if (!target) return;

    try {
      await updateProduct({
        productId,
        channelId: showChannelId,
        productType: target.productType || "INDIVIDUAL",
        subscriptionType: target.subscriptionType || "MONTHLY",
        originalPrice: target.basePrice ?? 0,
        discountPrice: target.salePrice ?? 0,
        saleStartDate: target.periodStart,
        saleEndDate: target.periodEnd,
        saleQuantity: target.soldCount ?? 0,
        saleYn: nextSaleYn,
        description: Array.isArray(target.descriptionList) ? target.descriptionList.join("\n") : ""
      });

      // devLog("info", "판매 여부 변경 성공");
      return true;
    } catch (error) {
      devLog("error", "판매 여부 변경 실패", error);
      throw error;
    }
  },

  // ==================== 매출 분석 (Prime 채널) ====================

  // 30일 통계 조회
  fetchStatistics30Days: async channelId => {
    set({ isLoading: true });
    try {
      const data = await getStatistics30Days(channelId);
      set({ statistics30Days: data });
      // devLog("info", "30일 통계 조회 성공", data);
      return data;
    } catch (error) {
      devLog("error", "30일 통계 조회 실패", error);
      set({ statistics30Days: null });
      return null;
    } finally {
      set({ isLoading: false });
    }
  },

  // ==================== 유틸리티 ====================

  // 전체 상태 초기화
  resetStore: () => {
    set({
      channelNoticeList: [],
      channelPost: [],
      myHomeData: {},
      profileData: {},
      recentChannelPost: null,
      showChannelId: null,
      isLoading: false,
      posts: [],
      postPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },
      channelComments: [],
      commentPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },
      channelSubscribers: [],
      subscriberPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },
      pushHistories: [],
      pushPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },
      pushRemain: 0,
      primeRegisterResult: null,
      primeNotiYn: false,
      products: [],
      productPageMeta: { page: 0, size: 10, totalPages: 1, totalElements: 0 },
      statistics30Days: null
    });
  }
}));

export default useDashboardStore;
