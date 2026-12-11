import adminApi from "@/utils/adminApi";
import { devLog } from "@/utils/log";

import { convertData, createPagingConfig, verifyResponse } from "../admin";

//카테고리 옵션 조회
export const getCategoryOptions = async () => {
  try {
    const res = await adminApi.get("/system/category");

    const categoryMap = res?.data;
    if (!categoryMap || typeof categoryMap !== "object") {
      throw new Error("카테고리 데이터가 유효하지 않습니다.");
    }

    const options = Object.entries(categoryMap).map(([key, value]) => ({
      value: key,
      label: value
    }));

    return options;
  } catch (error) {
    devLog("error", "❌ 카테고리 옵션 조회 중 오류", error);
    throw error;
  }
};

// 카테고리 리스트 조회
export const getCategory = async () => {
  try {
    const res = await adminApi.get("/service/category");
    const data = verifyResponse(res);
    // devLog("info", "data", data);
    return {
      content: convertData(data.data)
    };
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return null;
  }
};

//카테고리 전체 채널관리 팝업
export const getCategoryChannel = async (categoryName, params = {}, options = {}) => {
  try {
    const baseParams = {
      categoryName: categoryName,
      ...params
    };
    const config = createPagingConfig(baseParams, options);
    const res = await adminApi.get("/service/category-channel", config);
    const data = verifyResponse(res);
    // devLog("info", "카테고리 채널 목록", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data?.data?.content || []),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (err) {
    console.error("❌ 카테고리 채널 목록 조회 실패", err);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 카테고리 게시글 조회
export const getCategoryPost = async (categoryName, params = {}, options = {}) => {
  try {
    const baseParams = {
      categoryName: categoryName,
      ...params
    };
    const config = createPagingConfig(baseParams, options);
    const res = await adminApi.get("/service/category-post", config);
    const data = verifyResponse(res);
    devLog("info", "카테고리 게시글 목록", data);
    if (data && Array.isArray(data.data.content)) {
      return {
        content: convertData(data?.data?.content || []),
        totalElements: data?.data?.page?.totalElements || 0,
        totalPages: data?.data?.page?.totalPages || 0
      };
    }
    return { content: [], totalElements: 0, totalPages: 0 };
  } catch (err) {
    console.error("❌ 카테고리 게시글 목록 조회 실패", err);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};
