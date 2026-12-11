import adminApi from "@/utils/adminApi";

import { convertData, verifyResponse } from "../admin";

// 프라임 상품 목록
export const getProducts = async () => {
  try {
    const res = await adminApi.get("/service/product/prime");
    const data = verifyResponse(res);
    console.log("데이터 조회", data);
    return {
      content: convertData(data.data),
      totalElements: data?.data?.page?.totalElements || 0,
      totalPages: data?.data?.page?.totalPages || 0
    };
  } catch (err) {
    console.error("프라임 상품 불러오기 실패", err);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 프라임엣지 상품 수정
export const saveProducts = async body => {
  try {
    const res = await adminApi.put("/service/product/prime", body);
    console.log(res);
    const data = verifyResponse(res);
    console.log("프라임엣지 상품 수정 완료", data);
    return data;
  } catch (err) {
    console.error("프라임엣지 상품 수정 실패", err);
  }
};
