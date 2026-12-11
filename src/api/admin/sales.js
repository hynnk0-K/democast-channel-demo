import adminApi from "@/utils/adminApi";

import { convertData, createPagingConfig, verifyResponse } from "../admin";

// 매출 관리 목록
export const getSalesList = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/sales", config);
    const data = verifyResponse(res);
    console.log("데이터 조회", data);
    return {
      content: convertData(data.data),
      totalElements: data?.data?.page?.totalElements || 0,
      totalPages: data?.data?.page?.totalPages || 0
    };
  } catch (err) {
    console.error("매출 관리 불러오기 실패", err);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 매출관리 목록 통계조회 총매출/월매출/일매출
export const getSaleStatistics = async () => {
  try {
    const res = await adminApi.get("/service/sales/statistics");
    const data = verifyResponse(res);
    console.log("데이터 조회", data);
    return convertData(data.data);
  } catch (err) {
    console.error("매출 관리 불러오기 실패", err);
    return null;
  }
};

// 매출 관리 목록
export const getSalesDetailList = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/sales/detail", config);
    const data = verifyResponse(res);
    return {
      content: convertData(data.data.content),
      totalElements: data?.data?.page?.totalElements || 0,
      totalPages: data?.data?.page?.totalPages || 0
    };
  } catch (err) {
    console.error("매출 관리 상세 불러오기 실패", err);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 매출관리 엑셀 다운로드
export const getExcelSales = async () => {
  try {
    const res = await adminApi.get("/service/sales/excel", {
      responseType: "blob"
    });

    const blob = new Blob([res.data], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "매출_관리_목록.xlsx"; // 파일명
    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("매출관리 엑셀 다운로드 실패", err);
  }
};

export const getExcelSalesDetail = async params => {
  try {
    const res = await adminApi.get("/service/sales/detail/excel", { params, responseType: "blob" });

    const blob = new Blob([res.data], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "매출_상세_목록.xlsx"; // 파일명
    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("매출 상세 엑셀 다운로드 실패", err);
  }
};
