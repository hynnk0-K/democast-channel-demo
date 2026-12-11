"use client";

import { authApi } from "@/api/index";

import { formatToKST, timeAgo } from "@/utils/date";
import { devLog } from "@/utils/log";

const verifyResponse = res => {
  if (res.data.returnCode === 200) {
    return res;
  } else {
    devLog("error", "데이터 형식이 다릅니다 \n API :", res.request.responseURL);
  }
};
const convertData = res => {
  const result = res.data.data.map(item => ({
    ...item,
    createAt: formatToKST(item.createAt)
  }));
  return result;
};

//받은 게시물 조회
const getMyPost = async () => {
  try {
    const res = await authApi.get("/mypost");
    const data = verifyResponse(res);
    const returnData = convertData(data);
    // devLog("info", "받은게시물 데이터:", returnData);
    return returnData;
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
  }
};
//받은 게시물 추가
const postMyPost = async (postId, userIds) => {
  try {
    const res = await authApi.post("/mypost");
    // devLog("info", "받은 게시물 조회 데이터 :", res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
  }
};
//받은 게시물 삭제
const patchMyPost = async myPostId => {
  try {
    const res = await authApi.patch("/mypost", { myPostId: myPostId });
    const data = verifyResponse(res);
    // devLog("info", "받은 게시물 삭제 :", res);
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
  }
};
//보관 게시물 조회
const getMyPostStorage = async () => {
  try {
    const res = await authApi.get("/mypost-storage");
    const data = verifyResponse(res);
    const returnData = convertData(data);
    // devLog("info", "보관게시물 데이터:", returnData);
    return returnData;
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
  }
};
//받은 게시물 보관 Y/N
const patchMyPostStorage = async (myPostId, status) => {
  try {
    const res = await authApi.patch("/mypost-storage", { myPostId: myPostId, status: status });
    const data = verifyResponse(res);
    // const returnData = convertData(data);
    // devLog("info", "보관변경 완료:", data);
    // return returnData;
  } catch (error) {
    devLog("warn", "데이터 변경 실패", error);
  }
};
//받은 게시물 상세 조회
const getDetailMyPost = async myPostId => {
  try {
    const res = await authApi.get(`/mypost/${myPostId}`);
    const data = verifyResponse(res);
    const returnData = convertData(data);
    // devLog("info", "받은 게시물 상세 조회:", returnData);
    return returnData;
  } catch (error) {
    devLog("warn", "데이터 조회 실패", error);
  }
};

const myPostApis = {
  // getMyPost,
  // postMyPost,
  // patchMyPost,
  // getMyPostStorage,
  // patchMyPostStorage,
  getDetailMyPost
};

export default myPostApis;
