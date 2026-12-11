import api from "@/utils/api";

// 좋아요 알림 조회
export const fetchLikeNotifications = async ({ page, size, sort, channelId }) => {
  const params = {
    tab: "LIKE",
    page: page - 1,
    size,
    sort
  };
  if (channelId !== "all") params.channelId = channelId;

  const res = await api.get("/notification", { params });
  if (res.data.returnCode === 200 || res.status === 200) {
    const data = res.data.data ?? {};
    const p = data.page ?? {};
    return {
      content: data.content ?? [],
      pageMeta: {
        page: p.number ?? 0,
        size: p.size ?? size,
        totalPages: p.totalPages ?? 1,
        totalElements: p.totalElements ?? 0
      }
    };
  }
  throw new Error("LIKE 알림 조회 실패");
};

// 좋아요 전체 읽음 처리
export const readAllLikeNotifications = async () => {
  await api.patch("/notification/read-all", null, { params: { tab: "LIKE" } });
};

// 댓글 알림 조회
export const fetchCommentNotifications = async ({ page, size, sort, channelId }) => {
  const params = {
    tab: "COMMENT",
    page: page - 1,
    size,
    sort
  };
  if (channelId !== "all") params.channelId = channelId;

  const res = await api.get("/notification", { params });
  if (res.data.returnCode === 200 || res.status === 200) {
    const data = res.data.data ?? {};
    const p = data.page ?? {};
    return {
      content: data.content ?? [],
      pageMeta: {
        page: p.number ?? 0,
        size: p.size ?? size,
        totalPages: p.totalPages ?? 1,
        totalElements: p.totalElements ?? 0
      }
    };
  }
  throw new Error("COMMENT 알림 조회 실패");
};

// 댓글 전체 읽음 처리
export const readAllCommentNotifications = async () => {
  await api.patch("/notification/read-all", null, { params: { tab: "COMMENT" } });
};

// 신고 목록 조회
export const fetchReports = async ({ page, size, sort, reportType }) => {
  const params = {
    page: page - 1,
    size,
    sort
  };
  if (reportType && reportType !== "ALL") {
    params.reportType = reportType;
  }

  const res = await api.get("/report", { params });
  if (res.data.returnCode === 200 || res.status === 200) {
    const data = res.data.data ?? {};
    const p = data.pageable ?? {};
    return {
      content: data.content ?? [],
      pageMeta: {
        page: p.pageNumber ?? 0,
        size: p.pageSize ?? size,
        totalPages: data.totalPages ?? 1,
        totalElements: data.totalElements ?? 0
      }
    };
  }
  throw new Error("신고 목록 조회 실패");
};

// 신고 전체 읽음 처리
export const readAllReports = async () => {
  await api.patch("/report/read-all");
};

// 신고 상세 조회
export const fetchReportDetail = async reportId => {
  const res = await api.get(`/report/${reportId}`);
  return res?.data?.data;
};

// 게시물 상세 조회
export const fetchPostDetail = async postId => {
  const res = await api.get(`/post/${postId}`);
  return res?.data?.data;
};

// 중요 공지 목록 조회
export const fetchImportantNotices = async ({ page, size, sort, noticeType }) => {
  const params = {
    page: page - 1,
    size,
    sort
  };
  if (noticeType !== "ALL") {
    params.noticeType = noticeType;
  }

  const res = await api.get("/notice", { params });
  if (res.data.returnCode === 200 || res.status === 200) {
    const data = res.data.data ?? {};
    const p = data.page ?? {};
    return {
      content: data.content ?? [],
      pageMeta: {
        page: p.number ?? 0,
        size: p.size ?? size,
        totalPages: p.totalPages ?? 1,
        totalElements: p.totalElements ?? 0
      }
    };
  }
  throw new Error("중요 공지 조회 실패");
};

// 중요 공지 전체 읽음 처리
export const readAllImportantNotices = async noticeType => {
  const params = {};
  if (noticeType !== "ALL") {
    params.noticeType = noticeType;
  }
  await api.patch("/notice/read-all", null, { params });
};

// 중요 공지 상세 조회
export const fetchNoticeDetail = async noticeId => {
  const res = await api.get(`/notice/${noticeId}`);
  return res?.data?.data;
};

export default {
  fetchLikeNotifications,
  readAllLikeNotifications,
  fetchCommentNotifications,
  readAllCommentNotifications,
  fetchReports,
  readAllReports,
  fetchReportDetail,
  fetchPostDetail,
  fetchImportantNotices,
  readAllImportantNotices,
  fetchNoticeDetail
};
