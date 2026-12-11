import adminApi from "@/utils/adminApi";
import { devLog } from "@/utils/log";

import { convertData, createPagingConfig, verifyResponse } from "../admin";

//알림 목록 조회
export const getNotificationList = async (params = {}, options = {}) => {
  try {
    const convertParams = params => {
      let newParams = {
        startDate: "",
        endDate: "",
        searchKeyword: ""
      };

      if (params.from) {
        newParams.startDate = params.from;
      }
      if (params.to) {
        newParams.endDate = params.to;
      }
      if (params.union) {
        newParams.searchKeyword = params.union;
      }
      return newParams;
    };

    const config = createPagingConfig(convertParams(params), options);

    const res = await adminApi.get("/notification/page", config);
    const data = verifyResponse(res);
    // devLog("info", "data", data);
    // Spring Page 응답 구조 처리
    if (data.data.content && Array.isArray(data.data.content)) {
      // Spring Page 응답: { content: [...], totalElements: number, ... }
      return {
        content: convertData(data.data.content),
        totalElements: data.data.page.totalElements || 0,
        totalPages: data.data.page.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 알림 상태 변경
export const updateNotificationActive = async (notificationId, isActive) => {
  try {
    const res = await adminApi.patch(`/notification/${notificationId}/active`, null, {
      params: { isActive }
    });

    // devLog("info", "res", res);
    if (res.data.returnCode === 200) {
      return res;
    } else {
      return null;
    }
  } catch (error) {
    devLog("warn", "변경 요청 중 오류가 발생했습니다.", error);
    return null;
  }
};

// 이벤트 목록 조회
export const getEvents = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/event", config);
    const data = verifyResponse(res);
    // devLog("info", "이벤트 data", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data?.data?.content || []),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 이벤트 상세 조회
export const getEventDetail = async noticeId => {
  try {
    const res = await adminApi.get(`/service/event/${noticeId}`);
    const data = verifyResponse(res);
    // devLog("info", "이벤트 상세 조회", data);
    return res;
  } catch (error) {
    devLog("warn", "이벤트 상세 조회 실패", error);
    return null;
  }
};

// 이벤트 신규생성
export const createEvent = async (params = {}) => {
  try {
    const res = await adminApi.post("/service/event", {
      subject: params.subject,
      content: params.content
    });
    const data = verifyResponse(res);
    // devLog("info", "이벤트 신규생성", data);
    return data;
  } catch (error) {
    devLog("warn", "이벤트 신규생성 실패", error);
    return null;
  }
};

// 이벤트 수정
export const updateEvent = async (noticeId, params = {}) => {
  try {
    const res = await adminApi.put("/service/event", {
      noticeId: noticeId,
      subject: params.subject,
      content: params.content
    });

    const data = verifyResponse(res);
    // devLog("info", "이벤트 수정", data);
    return data;
  } catch (error) {
    devLog("warn", "이벤트 수정 실패", error);
    return null;
  }
};

// 공지사항 목록 조회
export const getNoticeList = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/notice", config);
    const data = verifyResponse(res);

    // devLog("info", "공지사항 목록 조회", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data?.data?.content || []),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (error) {
    devLog("warn", "공지사항 목록 조회 실패", error);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 공지사항 상세 조회
export const getNoticeDetail = async noticeId => {
  try {
    const res = await adminApi.get(`/service/notice/${noticeId}`);
    const data = verifyResponse(res);
    // devLog("info", "공지사항 상세 조회", data);
    return res;
  } catch (error) {
    devLog("warn", "공지사항 상세 조회 실패", error);
    return null;
  }
};

// 공지사항 신규생성
export const createNotice = async (params = {}) => {
  try {
    const res = await adminApi.post("/service/notice", {
      subject: params.subject,
      content: params.content
    });
    const data = verifyResponse(res);
    // devLog("info", "공지사항 신규생성", data);
    return data;
  } catch (error) {
    devLog("warn", "공지사항 신규생성 실패", error);
    return null;
  }
};

// 공지사항 수정
export const updateNotice = async (noticeId, params = {}) => {
  try {
    const res = await adminApi.put("/service/notice", {
      noticeId: noticeId,
      subject: params.subject,
      content: params.content
    });

    const data = verifyResponse(res);
    // devLog("info", "공지사항 수정", data);
    return data;
  } catch (error) {
    devLog("warn", "공지사항 수정 실패", error);
    return null;
  }
};
