import adminApi from "@/utils/adminApi";

import { convertData, createPagingConfig, verifyResponse } from "../admin";

// 지급 대행 목록
export const getSettlementList = async (params = {}, options = {}) => {
  try {
    const config = createPagingConfig(params, options);
    const res = await adminApi.get("/service/settlement", config);
    const data = verifyResponse(res);
    console.log("데이터 조회", data);
    return {
      content: convertData(data.data.content),
      totalElements: data?.data?.page?.totalElements || 0,
      totalPages: data?.data?.page?.totalPages || 0
    };
  } catch (err) {
    console.error("지급 대행 목록 불러오기 실패", err);
    return { content: [], totalElements: 0, totalPages: 0 };
  }
};

// 지급 대행 저장
export const saveSettlement = async body => {
  try {
    const res = await adminApi.post("/service/settlement", body);
    const data = verifyResponse(res);
    return data;
  } catch (err) {
    console.error("지급 대행 저장 실패", err);
  }
};

// 지급 대행 엑셀 다운로드
export const getExcelSettlement = async params => {
  try {
    const res = await adminApi.get("/service/settlement/excel", {
      params: { fromYearMon: params.fromYearMon, toYearMon: params.toYearMon },
      responseType: "blob"
    });

    const blob = new Blob([res.data], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "지급_대행_목록.xlsx"; // 파일명
    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("지급 대행 엑셀 다운로드 실패", err);
  }
};
