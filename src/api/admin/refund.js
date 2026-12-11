import adminApi from "@/utils/adminApi";

import { convertData, createPagingConfig, verifyResponse } from "../admin";

// 환불 목록
export const getRefundList = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/refund", config);
    const data = verifyResponse(res);
    console.log("데이터 조회", data);
    return {
      content: convertData(data.data.content),
      totalElements: data?.data?.page?.totalElements || 0,
      totalPages: data?.data?.page?.totalPages || 0
    };
  } catch (err) {
    console.error("환불 목록 불러오기 실패", err);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 환불 목록
export const requestRefund = async body => {
  try {
    const res = await adminApi.patch("/service/refund/list", body);
    console.log(res);
    const data = verifyResponse(res);
    console.log("환불 요청 완료", data);
    return data;
  } catch (err) {
    console.error("환불 요청 실패", err);
  }
};

// 환불 엑셀 다운로드
export const getExcelRefund = async () => {
  try {
    const res = await adminApi.get("/service/refund/excel", {
      responseType: "blob"
    });

    const blob = new Blob([res.data], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "환불_목록.xlsx"; // 파일명
    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("환불 엑셀 다운로드 실패", err);
  }
};
