"use client";

import { authApi } from "@/api/index";

import usePostStore from "@/store/postStore";

import { timeAgo } from "@/utils/date";
import { devLog } from "@/utils/log";

const verifyResponse = res => {
  if (res.data.returnCode === 200 || res.status === 200) {
    return res.data;
  } else {
    devLog("warn", "데이터 조회 실패");
  }
};

const convertData = data => {
  const result = data.map(item => ({
    ...item,
    createAt: timeAgo(item.createAt)
  }));
  return result;
};

// 구독 목록 조회
const getMySubscribeList = async () => {
  try {
    const res = await authApi.get("/my/subscribe");

    const raw = verifyResponse(res);

    return raw.data || [];
  } catch (error) {
    devLog("warn", "구독 목록 조회 실패", error);
    return [];
  }
};

const getCategoryPost = async categoryLabel => {
  try {
    const res = await authApi.get(`/post?category=${categoryLabel}`);
    const data = verifyResponse(res);
    const converted = convertData(data);
    // devLog("info", "카테고리 데이터 조회:", converted);
    usePostStore.getState().setPosts(converted);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return [];
  }
};
//상세 글 좋아요 Post
const postPostLike = async (userId, postId) => {
  try {
    const res = await authApi.post(`/post/like`, {
      userId: userId,
      postId: postId
    });

    // devLog("info", "게시글 좋아요 Post 응답 데이터:", res);
    return res.data;
    // const data = verifyResponse(res);
    // const converted = convertData(data);
    // usePostStore.getState().setPosts(converted);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return [];
  }
};
//카테고리 게시글 상세 팝업
const getCategoryPostDetail = async id => {
  try {
    const res = await authApi.get(`/post/${id}`);
    const detailData = res?.data?.data;
    if (detailData) {
      const processedData = {
        ...detailData,
        uploadDate: timeAgo(detailData.uploadDate)
      };
      // devLog("info", "🔄 실시간 게시물 상세 불러오기 완료", processedData);
      return detailData;
    }
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
    return [];
  }
};

const homeApis = {
  // getMySubscribeList
  // getCategoryPost,
  // postPostLike,
  // getCategoryPostDetail,
};

export default homeApis;
