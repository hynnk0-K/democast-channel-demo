import {
  fetchCommentNotifications as fetchCommentApi,
  fetchImportantNotices as fetchImportantApi,
  fetchLikeNotifications as fetchLikeApi,
  fetchNoticeDetail,
  fetchPostDetail,
  fetchReportDetail,
  fetchReports as fetchReportsApi,
  readAllCommentNotifications,
  readAllImportantNotices,
  readAllLikeNotifications,
  readAllReports
} from "@/api/notification";
import { create } from "zustand";

import useSnackbarStore from "@/store/snackbarStore";

import { devLog } from "@/utils/log";

const DEFAULT_PAGE_META = { page: 0, size: 10, totalPages: 1, totalElements: 0 };

export const useNotificationStore = create((set, get) => ({
  // ============ Toast 알림 (ToastRenderer용) - 기존 기능 유지 ============
  notifications: [],
  addNotification: notif =>
    set(state => ({
      notifications: [...state.notifications, notif]
    })),
  clearNotifications: () => set({ notifications: [] }),

  // ============ 탭 상태 ============
  selectedTab: 0,
  setSelectedTab: tab => set({ selectedTab: tab }),

  // ============ 좋아요 알림 ============
  likeNotis: [],
  likePageMeta: { ...DEFAULT_PAGE_META },
  likeLoading: false,
  likeChannelId: "all",
  likeRecent: "최신순",
  likePage: 1,
  likeRowsPerPage: 10,

  setLikeChannelId: id => set({ likeChannelId: id, likePage: 1 }),
  setLikeRecent: v => set({ likeRecent: v, likePage: 1 }),
  setLikePage: p => set({ likePage: p }),
  setLikeRowsPerPage: n => set({ likeRowsPerPage: n, likePage: 1 }),

  fetchLikeNotifications: async () => {
    const { selectedTab, likePage, likeRowsPerPage, likeRecent, likeChannelId } = get();
    if (selectedTab !== 0) return;

    const sort = likeRecent === "최신순" ? "sentAt,DESC" : likeRecent === "과거순" ? "sentAt,ASC" : "sentAt,DESC";

    set({ likeLoading: true });
    try {
      const result = await fetchLikeApi({
        page: likePage,
        size: likeRowsPerPage,
        sort,
        channelId: likeChannelId
      });
      set({ likeNotis: result.content, likePageMeta: result.pageMeta });
    } catch (e) {
      devLog("error", "LIKE 알림 조회 실패", e);
      set({ likeNotis: [] });
    } finally {
      set({ likeLoading: false });
    }
  },

  handleReadAllLike: async () => {
    try {
      await readAllLikeNotifications();
      await get().fetchLikeNotifications();
      useSnackbarStore.getState().showSnackbar("전체 읽음 처리되었습니다.", "success");
    } catch (e) {
      devLog("error", "LIKE 전체 읽음 실패", e);
      useSnackbarStore.getState().showSnackbar("전체 읽음 처리 중 오류가 발생했습니다.", "error");
    }
  },

  // ============ 댓글 알림 ============
  commentNotis: [],
  commentPageMeta: { ...DEFAULT_PAGE_META },
  commentLoading: false,
  commentChannelId: "all",
  commentRecent: "최신순",
  commentPage: 1,
  commentRowsPerPage: 10,

  setCommentChannelId: id => set({ commentChannelId: id, commentPage: 1 }),
  setCommentRecent: v => set({ commentRecent: v, commentPage: 1 }),
  setCommentPage: p => set({ commentPage: p }),
  setCommentRowsPerPage: n => set({ commentRowsPerPage: n, commentPage: 1 }),

  fetchCommentNotifications: async () => {
    const { selectedTab, commentPage, commentRowsPerPage, commentRecent, commentChannelId } = get();
    if (selectedTab !== 1) return;

    const sort = commentRecent === "최신순" ? "sentAt,DESC" : commentRecent === "과거순" ? "sentAt,ASC" : "sentAt,DESC";

    set({ commentLoading: true });
    try {
      const result = await fetchCommentApi({
        page: commentPage,
        size: commentRowsPerPage,
        sort,
        channelId: commentChannelId
      });
      set({ commentNotis: result.content, commentPageMeta: result.pageMeta });
    } catch (e) {
      devLog("error", "COMMENT 알림 조회 실패", e);
      set({ commentNotis: [] });
    } finally {
      set({ commentLoading: false });
    }
  },

  handleReadAllComment: async () => {
    try {
      await readAllCommentNotifications();
      await get().fetchCommentNotifications();
      useSnackbarStore.getState().showSnackbar("전체 읽음 처리되었습니다.", "success");
    } catch (e) {
      devLog("error", "COMMENT 전체 읽음 실패", e);
      useSnackbarStore.getState().showSnackbar("전체 읽음 처리 중 오류가 발생했습니다.", "error");
    }
  },

  // ============ 신고 ============
  reportList: [],
  reportPageMeta: { ...DEFAULT_PAGE_META },
  reportLoading: false,
  reportType: "ALL",
  reportRecent: "최신순",
  reportPage: 1,
  reportRowsPerPage: 10,
  reportDetailOpen: false,
  selectedReportNotice: null,

  setReportType: v => set({ reportType: v, reportPage: 1 }),
  setReportRecent: v => set({ reportRecent: v, reportPage: 1 }),
  setReportPage: p => set({ reportPage: p }),
  setReportRowsPerPage: n => set({ reportRowsPerPage: n, reportPage: 1 }),
  setReportDetailOpen: open => set({ reportDetailOpen: open }),

  fetchReports: async () => {
    const { selectedTab, reportPage, reportRowsPerPage, reportRecent, reportType } = get();
    if (selectedTab !== 2) return;

    const sort = reportRecent === "최신순" ? "createdAt,DESC" : reportRecent === "과거순" ? "createdAt,ASC" : "createdAt,DESC";

    set({ reportLoading: true });
    try {
      const result = await fetchReportsApi({
        page: reportPage,
        size: reportRowsPerPage,
        sort,
        reportType
      });
      set({ reportList: result.content, reportPageMeta: result.pageMeta });
    } catch (e) {
      devLog("error", "신고 목록 조회 에러", e);
      set({ reportList: [] });
    } finally {
      set({ reportLoading: false });
    }
  },

  handleReadAllReport: async () => {
    try {
      await readAllReports();
      set(state => ({
        reportList: state.reportList.map(r => ({ ...r, readYn: "Y" }))
      }));
      await get().fetchReports();
      useSnackbarStore.getState().showSnackbar("전체 읽음 처리되었습니다.", "success");
    } catch (e) {
      devLog("error", "신고 모두 읽음 처리 실패", e);
      useSnackbarStore.getState().showSnackbar("전체 읽음 처리 중 오류가 발생했습니다.", "error");
    }
  },

  openReportDetail: async (reportItem, getThumbnailElement) => {
    try {
      const detail = await fetchReportDetail(reportItem.reportId);
      if (!detail) return;

      const postId = detail.postId;
      let postDetail = null;
      let thumbnailElement = null;

      if (postId) {
        postDetail = await fetchPostDetail(postId);
        thumbnailElement = getThumbnailElement(postDetail);
      }

      if (!thumbnailElement) {
        thumbnailElement = getThumbnailElement(null);
      }

      set({
        selectedReportNotice: {
          channelNoticeType: "REPORT",
          subject: detail.postTitle || postDetail?.title,
          createAt: detail.createAt,
          content: detail.content,
          postId: detail.postId,
          reportDetail: {
            problemText: detail.problem,
            channelText: detail.channel,
            visibilityText: detail.publicity,
            revenueText: detail.profit,
            postPreviewTitle: postDetail?.title,
            postPreviewTime: postDetail?.uploadDate,
            postPreviewSnippet: postDetail?.summary,
            thumbnail: thumbnailElement
          }
        },
        reportDetailOpen: true
      });

      if (String(detail.readYn).toUpperCase() !== "Y") {
        set(state => ({
          reportList: state.reportList.map(r => (r.reportId === detail.reportId ? { ...r, readYn: "Y" } : r))
        }));
      }
    } catch (e) {
      console.error("신고 상세 조회 실패:", e);
    }
  },

  // ============ 중요 공지 ============
  importantList: [],
  importantPageMeta: { ...DEFAULT_PAGE_META },
  importantLoading: false,
  importantType: "ALL",
  importantRecent: "최신순",
  importantPage: 1,
  importantRowsPerPage: 10,
  noticeDetailOpen: false,
  noticeDetail: null,

  setImportantType: v => set({ importantType: v, importantPage: 1 }),
  setImportantRecent: v => set({ importantRecent: v, importantPage: 1 }),
  setImportantPage: p => set({ importantPage: p }),
  setImportantRowsPerPage: size => set({ importantRowsPerPage: size, importantPage: 1 }),
  setNoticeDetailOpen: open => set({ noticeDetailOpen: open }),

  fetchImportantNotices: async () => {
    const { selectedTab, importantPage, importantRowsPerPage, importantRecent, importantType } = get();
    if (selectedTab !== 3) return;

    const sort = importantRecent === "최신순" ? "createAt,DESC" : importantRecent === "과거순" ? "createAt,ASC" : "createAt,DESC";

    set({ importantLoading: true });
    try {
      const result = await fetchImportantApi({
        page: importantPage,
        size: importantRowsPerPage,
        sort,
        noticeType: importantType
      });
      set({ importantList: result.content, importantPageMeta: result.pageMeta });
    } catch (e) {
      devLog("error", "중요 공지 조회 중 오류", e);
      set({ importantList: [], importantPageMeta: { ...DEFAULT_PAGE_META } });
    } finally {
      set({ importantLoading: false });
    }
  },

  handleImportantReadAll: async () => {
    const { importantType } = get();
    try {
      await readAllImportantNotices(importantType);
      set(state => ({
        importantList: state.importantList.map(n => ({ ...n, readYn: "Y" }))
      }));
      useSnackbarStore.getState().showSnackbar("전체 읽음 처리되었습니다.", "success");
    } catch (e) {
      devLog("error", "중요 공지 모두 읽음 처리 실패", e);
      useSnackbarStore.getState().showSnackbar("전체 읽음 처리 중 오류가 발생했습니다.", "error");
    }
  },

  openImportantDetail: async item => {
    try {
      const detail = await fetchNoticeDetail(item.noticeId);
      if (!detail) return;

      set({
        noticeDetail: {
          channelNoticeType: detail.noticeType,
          subject: detail.subject,
          content: detail.content,
          createAt: detail.createAt
        },
        noticeDetailOpen: true
      });

      if (String(detail.readYn).toUpperCase() === "Y") {
        set(state => ({
          importantList: state.importantList.map(n => (n.noticeId === detail.noticeId ? { ...n, readYn: "Y" } : n))
        }));
      }
    } catch (e) {
      devLog("error", "공지 상세 조회 실패", e);
    }
  }
}));

export default useNotificationStore;
