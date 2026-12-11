import adminApi from "@/utils/adminApi";
import { devLog } from "@/utils/log";

import { convertData, createPagingConfig, verifyResponse } from "../admin";

// 게시글 경고
export const warningPost = async postId => {
  try {
    const requestBody = Array.isArray(postId) ? postId : [postId];

    const res = await adminApi.post("/service/warning-post", { postId: requestBody });

    const data = verifyResponse(res);

    if (data.returnCode === 200) {
      // devLog("info", "✅ 게시글 경고 성공", data);
      return data;
    } else {
      devLog("warn", "❌ 게시글 경고 실패", data);
    }
  } catch (error) {
    devLog("error", "❌ 게시글 경고 요청 중 오류", error);
  }
};

// 댓글 경고
export const warningComment = async commentId => {
  try {
    const requestBody = Array.isArray(commentId) ? commentId : [commentId];
    const res = await adminApi.post("/service/warning-comment", {
      commentId: requestBody
    });

    if (res.data.returnCode === 200) {
      // devLog("info", "✅ 댓글 경고 성공", res);
      return res.data;
    } else {
      devLog("warn", "❌ 댓글 경고 실패", res.data);
      throw new Error(res.data.returnMessage);
    }
  } catch (error) {
    devLog("error", "❌ 댓글 경고 요청 중 오류", error);
    throw error;
  }
};

// 이미 메세지가 간 경우 호출됨
export const warningMessage = async chatId => {
  try {
    const requestBody = Array.isArray(chatId) ? chatId : [chatId];
    const res = await adminApi.post("/service/warning-message", [...requestBody]);

    if (res.data.returnCode === 200) {
      // devLog("info", "✅ 메시지 경고 성공", res);
      return res.data;
    } else {
      devLog("warn", "❌ 메시지 경고 실패", res.data);
      throw new Error(res.data.returnMessage);
    }
  } catch (error) {
    devLog("error", "❌ 메시지 경고 요청 중 오류", error);
    throw error;
  }
};
