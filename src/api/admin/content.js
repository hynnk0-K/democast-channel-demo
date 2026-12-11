import adminApi from "@/utils/adminApi";
import { devLog } from "@/utils/log";

import { convertData, createPagingConfig, verifyResponse } from "../admin";

// ✅ 프라임 채널용 콘텐츠 조회
export const getContentManagePrime = async (params = null, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/content/content-manage-prime", config);

    const data = verifyResponse(res);
    // devLog("info", "📦 getContentManagePrime 응답", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data.data.content),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (error) {
    console.error("❌ getContentManagePrime 에러", error);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// ✅ 일반 채널용 콘텐츠 조회
export const getContentManageNomal = async (params = null, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/content/content-manage-nomal", config);

    const data = verifyResponse(res);
    // devLog("info", "📦 getContentManageNomal 응답", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data.data.content),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (error) {
    console.error("❌ getContentManageNomal 에러", error);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 게시글 차단
export const blockPost = async (postId, status = "status") => {
  try {
    const res = await adminApi.patch("/service/content/content-ban", {
      postId: postId,
      status
    });

    if (res.data.returnCode === 200) {
      // devLog("info", "✅ 게시글 차단 성공", res.data);
      return res.data;
    } else {
      devLog("warn", "❌ 게시글 차단 실패", res.data);
      throw new Error(res.data.returnMessage);
    }
  } catch (error) {
    devLog("error", "❌ 게시글 차단 요청 중 오류", error);
    throw error;
  }
};

// 콘텐츠관리 - 카테고리 변경
export const updateCategory = async ({ id, categoryId }) => {
  try {
    const res = await adminApi.patch("/service/content/content-manage", {
      id: id,
      categoryId: categoryId
    });

    const data = verifyResponse(res);
    // devLog("info", "✅ 카테고리 변경 성공", data);
    return data;
  } catch (error) {
    devLog("error", "❌ 카테고리 변경 요청 중 오류", error);
  }
};

//카테고리 전체 채널관리 팝업
// payload: [{ id, type, sortNo }, ...] 형식의 배열
export const updateCardSort = async payload => {
  try {
    // payload가 배열이 아니면 배열로 변환
    // const requestBody = Array.isArray(payload) ? payload : [payload];

    const res = await adminApi.post("/service/content/content-manage", payload);
    // const data = verifyResponse(res);

    if (res.status === 200) {
      // devLog("info", "✅ 순번 변경 완료", res.data);
      return res.data;
    }
  } catch (error) {
    devLog("error", "❌ 순번 변경 실패", error);
    // throw error;
  }
};

// ✅ 댓글/피드백 조회
// ✅ 쿼리 파라미터로 전달되도록 수정
export const getContentComment = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/content/comment", config);
    const data = verifyResponse(res);
    // devLog("info", "📦 getContentComment 응답", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data.data.content),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (error) {
    console.error("❌ getContentComment 에러", error);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// ✅ 댓글/피드백 차단
export const patchContentComment = async params => {
  try {
    const res = await adminApi.patch("/service/content/comment", params);
    // devLog("info", "📦 patchContentComment 응답", res);
    return res;
  } catch (error) {
    console.error("❌ patchContentComment 에러", error);
  }
};

//메시지 리스트 조회
export const getMessageList = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/content/message", config);
    const data = verifyResponse(res);
    // devLog("info", "📦 getMessageList 응답", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data.data.content),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (error) {
    console.error("❌ getMessageList 에러", error);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

export const getSearchDisplayName = async displayName => {
  try {
    const res = await adminApi.get("/message/search-displayname", {
      params: { displayName }
    });
    return verifyResponse(res);
  } catch (e) {
    devLog("error", " 필명 검색 실패", e);
    return [];
  }
};

export const sendMessage = async body => {
  try {
    const res = await adminApi.post("/service/content/message", body);
    const data = verifyResponse(res);
    return data;
  } catch (e) {
    devLog("error", " 메세지 보내기 실패", e);
    return null;
  }
};

// 메세지 차단 - 유저 차단
export const patchUserBlockYn = async params => {
  try {
    const requestBody = Array.isArray(params) ? params : [params];

    const res = await adminApi.patch("/service/account", requestBody);
    return res;
  } catch (error) {
    console.error("❌ patchUserBlockYn 에러", error);
  }
};

//푸시 알람 리스트 조회
export const getPushAlarms = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/content/push-alarm", config);
    const data = verifyResponse(res);
    // devLog("info", "📦 getPushAlarms 응답", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data.data.content),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (err) {
    devLog("error", "❌ getPushAlarms 에러", err);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

export const getReportList = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/content/content-report", config);
    const data = verifyResponse(res);
    // devLog("info", "📦 getReportList 응답", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data.data.content),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (error) {
    console.error("❌ getReportList 에러", error);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

export const getForbiddenWords = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/content/forbidden-word", config);
    const data = verifyResponse(res);
    // devLog("info", "📦 getForbiddenWords 응답", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data.data.content),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (error) {
    console.error("❌ getForbiddenWords 에러", error);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 금지어 추가
export const createForbiddenWords = async body => {
  try {
    const res = await adminApi.post("/service/content/forbidden-word", body);
    if (res.status === 200) {
      return res;
    }
  } catch (err) {
    console.error("금지어 추가 실패", err);
  }
};

// 콘텐츠 신고 알림 작성
export const createReportNotification = async body => {
  try {
    const res = await adminApi.put("/service/content/content-report/alarm", body);
    if (res.status === 200) {
      return res;
    }
  } catch (err) {
    console.error("콘텐츠 신고 알림 작성 실패", err);
  }
};

// 콘텐츠 신고 알림 상세 조회
export const getReportNotification = async reportId => {
  try {
    const res = await adminApi.get(`/service/content/content-report/${reportId}/alarm`);
    const data = verifyResponse(res);
    return data;
  } catch (err) {
    console.error("콘텐츠 신고 알림 상세 조회 실패", err);
  }
};

// 콘텐츠 신고 알림 작성
export const deleteForbiddenWord = async body => {
  try {
    const res = await adminApi.patch("/service/content/forbidden-word", body);
    if (res.status === 200) {
      return res;
    }
  } catch (err) {
    console.error("금지어 삭제 실패", err);
  }
};
