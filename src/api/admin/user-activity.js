import adminApi from "@/utils/adminApi";

import { verifyResponse } from "../admin";

export const getUserActivityChartData = async params => {
  try {
    const res = await adminApi.get("/service/statistics", { params });
    const data = verifyResponse(res);
    return data.data;
  } catch (err) {
    console.error("사용자 활동 분석 조회 실패", err);
    return null;
  }
};
