import adminApi from "@/utils/adminApi";
import { devLog } from "@/utils/log";

import { convertData, createPagingConfig, verifyResponse } from "../admin";

//계정 조회 (통합)
export const getAccount = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/account", config);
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

//계정 일자 조회 (getAccount와 동일하므로 별칭으로 유지하거나 제거 가능)
export const searchAccount = getAccount;

// 계정 정지 변경 (정지 상태 변경)
export const updateAccountStatus = async (userId, banYn) => {
  try {
    const res = await adminApi.patch(`/service/account`, [
      {
        userId,
        banYn
      }
    ]);
    return verifyResponse(res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return null;
  }
};

// 계정 등급 변경 (등급 변경)
export const updateAccountGrade = async (userId, userGrade) => {
  try {
    const res = await adminApi.patch(`/service/account/grade`, {
      userId,
      userGrade
    });
    return verifyResponse(res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return null;
  }
};

//프라임채널 구독 관리 조회
export const getPrimeSubscribe = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/account/subscribe-prime", config);
    const data = verifyResponse(res);

    // Spring Page 응답 구조 처리
    if (data && Array.isArray(data.data.content)) {
      // Spring Page 응답: { content: [...], totalElements: number, ... }
      return {
        content: convertData(data.data.content),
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

//일반채널 구독 관리 조회
export const getNomalSubscribe = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/account/subscribe-nomal", config);
    const data = verifyResponse(res);

    // Spring Page 응답 구조 처리
    if (data && Array.isArray(data.data.content)) {
      // console.log("response original", data);
      // Spring Page 응답: { content: [...], totalElements: number, ... }
      return {
        content: convertData(data.data.content),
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

// user 상세 조회
export const getUserInfo = async userId => {
  try {
    const res = await adminApi.get(`/service/account/${userId}`);
    const data = verifyResponse(res);
    // devLog("info", "data", data);
    return {
      content: data.userUnitAccount
    };
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return { content: [] };
  }
};

// 계정 프로필 이미지 삭제
export const deleteUserProfileImage = async userId => {
  try {
    const res = await adminApi.patch(`/service/account/profile`, { userId });
    return verifyResponse(res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return null;
  }
};

// 사업자 등록증 업로드
export const uploadBusinessRegistrationCertificate = async (userId, file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", userId);

    const res = await adminApi.post(`/service/account/certificate`, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
    return verifyResponse(res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return null;
  }
};

//채널 구독자 수 모달 상세 데이터
export const getChannelSubscribers = async (channelId, options = {}) => {
  try {
    const config = createPagingConfig({}, options);
    const res = await adminApi.get(`/service/account/subscribe-user/${channelId}`, config);
    const data = verifyResponse(res);

    // console.log("response original", data);
    // Spring Page 응답 구조 처리
    if (data && Array.isArray(data.data)) {
      // Spring Page 응답: { content: [...], totalElements: number, ... }
      return {
        content: convertData(data.data),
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

// 전체채널 관리(All)
export const getAllChannel = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/channel/all", config);
    const data = verifyResponse(res);
    // console.log("response original getAllChannel", data.data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data.data.content),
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

// 프라임채널 신청한 유저 조회
export const getPrimeRequestUser = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/channel/prime", config);
    const data = verifyResponse(res);
    // console.log("response original getPrimeRequestUser", data.data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data.data.content),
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

// 인기채널 상태 변경
export const updatePopularChannel = async (channelId, status) => {
  try {
    const res = await adminApi.patch(`/service/channel/all/popular`, {
      channelId,
      status
    });
    return verifyResponse(res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return null;
  }
};

// 추천채널 상태 변경
export const updateRecommendedChannel = async (channelId, status) => {
  try {
    const res = await adminApi.patch(`/service/channel/all/recommend`, {
      channelId,
      status
    });
    return verifyResponse(res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return null;
  }
};

// 활성채널 상태 변경
export const updateActiveChannel = async (channelId, status) => {
  try {
    const res = await adminApi.patch(`/service/channel/all/channel`, {
      channelId,
      status
    });
    return verifyResponse(res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return null;
  }
};

export const getPrimeUserImageResource = async id => {
  try {
    const res = await adminApi.get(`/service/channel/prime/${id}`);
    return res;
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
  }
};

// 프라임채널 신청 상태 변경
export const updatePrimeRequestStatus = async payload => {
  try {
    const res = await adminApi.patch(`/service/channel/prime`, {
      ...payload
    });
    // console.log("response original updatePrimeRequestStatus", res);
    // return verifyResponse(res);

    return res;
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return null;
  }
};
