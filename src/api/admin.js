"use client";

import adminApi from "@/utils/adminApi";
import { formatToKST } from "@/utils/date";
import { devLog } from "@/utils/log";

import {
  deleteUserProfileImage,
  getAccount,
  getAllChannel,
  getChannelSubscribers,
  getNomalSubscribe,
  getPrimeRequestUser,
  getPrimeSubscribe,
  getPrimeUserImageResource,
  getUserInfo,
  searchAccount,
  updateAccountGrade,
  updateAccountStatus,
  updateActiveChannel,
  updatePopularChannel,
  updatePrimeRequestStatus,
  updateRecommendedChannel,
  uploadBusinessRegistrationCertificate
} from "./admin/account";
import {
  createEvent,
  createNotice,
  getEventDetail,
  getEvents,
  getNoticeDetail,
  getNoticeList,
  getNotificationList,
  updateEvent,
  updateNotice,
  updateNotificationActive
} from "./admin/alarm";
import { getCategory, getCategoryChannel, getCategoryOptions, getCategoryPost } from "./admin/cateogry";
import {
  blockPost,
  createForbiddenWords,
  createReportNotification,
  deleteForbiddenWord,
  getContentComment,
  getContentManageNomal,
  getContentManagePrime,
  getForbiddenWords,
  getMessageList,
  getPushAlarms,
  getReportList,
  getReportNotification,
  getSearchDisplayName,
  patchContentComment,
  patchUserBlockYn,
  sendMessage,
  updateCardSort,
  updateCategory
} from "./admin/content";
import { getProducts, saveProducts } from "./admin/products";
import { getExcelRefund, getRefundList, requestRefund } from "./admin/refund";
import { getExcelSales, getExcelSalesDetail, getSaleStatistics, getSalesDetailList, getSalesList } from "./admin/sales";
import { getExcelSettlement, getSettlementList, saveSettlement } from "./admin/settlement";
import { getUserActivityChartData } from "./admin/user-activity";
import { warningComment, warningMessage, warningPost } from "./admin/warning";

export const verifyResponse = res => {
  if (res.data.returnCode === 200) {
    return res.data;
  } else {
    devLog("error", "데이터 조회 실패", res.data.returnMessage);
  }
};

export const convertData = data => {
  const result = data.map(item => {
    // formatToKST가 에러를 발생시키면 원본 값을 사용하는 헬퍼 함수
    const safeFormatToKST = dateString => {
      if (!dateString) return null;
      try {
        return formatToKST(dateString);
      } catch (error) {
        return dateString;
      }
    };

    return {
      ...item,
      createAt: item.createAt ? safeFormatToKST(item.createAt) : null,
      modifyAt: item.modifyAt ? safeFormatToKST(item.modifyAt) : null,
      sellAt: item.sellAt ? safeFormatToKST(item.sellAt) : null,
      recentAt: item.recentAt ? safeFormatToKST(item.recentAt) : null,
      sendAt: item.sendAt ? safeFormatToKST(item.sendAt) : null,
      paymentAt: item.paymentAt ? safeFormatToKST(item.paymentAt) : null,
      requestAt: item.requestAt ? safeFormatToKST(item.requestAt) : null,
      refundAt: item.refundAt ? safeFormatToKST(item.refundAt) : null,
      lastPaymentAt: item.lastPaymentAt ? safeFormatToKST(item.lastPaymentAt) : null,
      recentPostAt: item.recentPostAt ? safeFormatToKST(item.recentPostAt) : null,
      actionTime: item.actionTime ? safeFormatToKST(item.actionTime) : null,
      subscribeAt: item.subscribeAt ? safeFormatToKST(item.subscribeAt) : null
    };
  });

  return result;
};

// 페이징 옵션을 쿼리 파라미터로 변환하는 공통 함수
export const createPagingConfig = (params = {}, options = {}) => {
  const queryParams = { ...params };

  // 페이징 옵션을 직접 쿼리 파라미터로 추가 (pageable 접두사 없이)
  if (options.size !== undefined) {
    queryParams.size = options.size;
  }
  if (options.page !== undefined) {
    queryParams.page = options.page;
  }
  if (options.sort) {
    // sort는 배열로 전송 (Spring이 기대하는 형식: sort=value1&sort=value2)
    queryParams.sort = Array.isArray(options.sort) ? options.sort : [options.sort];
  }

  // sort 배열을 Spring이 기대하는 형식으로 직렬화하기 위한 설정
  return {
    params: queryParams,
    paramsSerializer: params => {
      const pairs = [];
      for (const [key, value] of Object.entries(params)) {
        if (value === null || value === undefined) {
          continue;
        } else if (Array.isArray(value)) {
          // 배열인 경우 각 요소를 별도 파라미터로 추가 (sort=value1&sort=value2)
          value.forEach(item => {
            pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(item)}`);
          });
        } else {
          pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
        }
      }
      return pairs.join("&");
    }
  };
};

// 중첩 객체를 쿼리 파라미터로 직렬화하는 함수 (Spring 형식)
export const serializeParams = (params, prefix = "") => {
  const pairs = [];

  for (const [key, value] of Object.entries(params)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;

    if (value === null || value === undefined) {
      continue;
    } else if (Array.isArray(value)) {
      // 배열인 경우 각 요소를 별도 파라미터로 추가
      value.forEach(item => {
        pairs.push(`${encodeURIComponent(fullKey)}=${encodeURIComponent(item)}`);
      });
    } else if (typeof value === "object" && !(value instanceof Date)) {
      // 중첩 객체인 경우 재귀적으로 처리
      pairs.push(...serializeParams(value, fullKey));
    } else {
      pairs.push(`${encodeURIComponent(fullKey)}=${encodeURIComponent(value)}`);
    }
  }

  return pairs;
};

// 페이징 옵션을 params에 병합하는 헬퍼 함수
export const mergePagingParams = (params = {}, options = {}) => {
  const pageable = {};

  if (options.size !== undefined) {
    pageable.size = options.size;
  }
  if (options.page !== undefined) {
    pageable.page = options.page;
  }
  if (options.sort) {
    // sort는 배열 형태로 변환하여 다중 정렬 지원 (예: "createAt,DESC" -> ["createAt,DESC"])
    // Spring Pageable은 배열을 지원하므로 다중 정렬 가능 (예: ["createAt,DESC", "name,ASC"])
    pageable.sort = Array.isArray(options.sort) ? options.sort : [options.sort];
  }

  // pageable이 비어있지 않으면 params에 추가
  if (Object.keys(pageable).length > 0) {
    return { ...params, pageable };
  }

  return params;
};

// authority option 조회
const getAuthorityOption = async () => {
  try {
    const res = await adminApi.get("/system/getAuthList");
    if (res.status === 200 && res.data) {
      const list = res.data;
      const converted = Object.entries(list).map(([permId, label]) => ({
        value: label,
        label: label,
        permId: Number(permId)
      }));

      return converted;
    } else {
      throw new Error("권한 옵션 조회 실패");
    }
  } catch (error) {
    devLog("error", "❌ 권한 옵션 불러오기 실패", error);
    return [];
  }
};

// 권한 사용자 목록 조회
const getAuthorityUserList = async () => {
  try {
    const res = await adminApi.get("/admin");
    if (res.data.returnCode === 200) {
      const converted = res.data.data.map(item => ({
        ...item,
        lastLoginAt: formatToKST(item.lastLoginAt)
      }));
      // devLog("info", "관리자 권한 관리 조회", res.data.data);
      return converted;
    }
  } catch (err) {
    console.error("권한 사용자 목록 조회 실패", err);
    return [];
  }
};

// 권한 사용자 목록 수정
const updateAuthority = async (userId, permId) => {
  try {
    const res = await adminApi.patch("/admin/auth", { userId, permId });
    if (res.data.returnCode === 200) {
      // devLog("info", "권한 사용자 목록 수정 성공", res);
      return res;
    } else {
      devLog("error", "권한 사용자 목록 수정 실패", res.data.returnMessage);
      return null;
    }
  } catch (err) {
    devLog("error", "권한 사용자 목록 수정 실패", err);
    return null;
  }
};

// 권한 사용자 상태 변경
const updateAuthorityUserStatus = async (userId, banYn) => {
  try {
    const res = await adminApi.patch("/admin/ban", { userId, banYn });
    if (res.data.returnCode === 200) {
      // devLog("info", "권한 사용자 상태 변경 성공", res);
      return res;
    } else {
      devLog("error", "권한 사용자 상태 변경 실패", res.data.returnMessage);
      return null;
    }
  } catch (err) {
    devLog("error", "권한 사용자 상태 변경 실패", err);
    return null;
  }
};

// ✅ 채널 활성/비활성 토글
const toggleChannelActiveStatus = async ({ channelId, status }) => {
  try {
    const res = await adminApi.patch("/service/channel/all/channel", {
      channelId,
      status
    });

    if (res.data.returnCode === 200) {
      // devLog("info", "📦 채널 활성/비활성 변경 성공", res);
      return res;
    } else {
      throw new Error("상태 변경 실패");
    }
  } catch (err) {
    devLog("error", "❌ 채널 상태 변경 에러", err);
    throw err;
  }
};

const patchReportPostStatus = async ({ postId, status }) => {
  return adminApi.patch("/service/content/content-report-post", { postId, status });
};

const patchReportChannelStatus = async ({ channelId, status }) => {
  return adminApi.patch("/service/channel/all/channel", { channelId, status });
};

const patchReportActionStatus = async ({ reportId, status }) => {
  return adminApi.patch("/service/content/content-report", { reportId, status });
};

const patchCommentStatus = async ({ commentId, blockYn }) => {
  return adminApi.patch("/service/content/comment", { commentId, blockYn });
};

// 👇 export할 때 함수들을 하나의 객체로 묶어서 내보냄
const adminApis = {
  // account 계정관리
  getAccount: getAccount, // 계정관리 조회
  searchAccount: searchAccount, // 계정관리 조회(getAccount와 동일하므로 별칭으로 유지하거나 제거 가능)
  getUserInfo: getUserInfo, // 계정 아이디 상세 조회
  uploadBusinessRegistrationCertificate: uploadBusinessRegistrationCertificate, // 사업자등록증 업로드(변경)
  // service/account/certificate-delete // 사업자 등록증 지우기(현재 미사용)
  updateAccountStatus: updateAccountStatus, // 계정 정지 변경(영구 정지)
  updateAccountGrade: updateAccountGrade, // 계정 권한 변경
  deleteUserProfileImage: deleteUserProfileImage, // 계정 프로필 이미지 삭제

  // account Channel 채널관리
  getPrimeRequestUser: getPrimeRequestUser, // 프라임채널 신청한 유저 조회
  getPrimeUserImageResource: getPrimeUserImageResource, // 프라임채널 유저 이미지 조회
  updatePrimeRequestStatus: updatePrimeRequestStatus, // 프라임채널 승인 제어
  getAllChannel: getAllChannel, // 전체 채널 조회
  updateActiveChannel: updateActiveChannel, // 채널 활성/비활성 버튼
  updatePopularChannel: updatePopularChannel, // 인기 활성/비활성 버튼
  updateRecommendedChannel: updateRecommendedChannel, // 추천 활성/비활성 버튼

  // account Subscriptions 구독관리
  getPrimeSubscribe: getPrimeSubscribe, // 프라임채널 구독관리 조회
  getNomalSubscribe: getNomalSubscribe, // 일반 채널 구독관리 조회
  getChannelSubscribers: getChannelSubscribers, // 채널 구독자 수 조회

  // category
  getCategoryOptions: getCategoryOptions, // 카테고리 옵션 조회
  getCategory: getCategory, // 카테고리 조회
  getCategoryChannel: getCategoryChannel, // 카테고리 전체 채널관리 팝업
  getCategoryPost: getCategoryPost, // 카테고리 게시글 조회

  // content
  getContentManagePrime: getContentManagePrime, // 프라임 카드 리스트 데이터 조회
  getContentManageNomal: getContentManageNomal, // 일반 카드 리스트 데이터 조회
  blockPost: blockPost, // 게시글 차단
  updateCardSort: updateCardSort, // 카드 리스트 표출 변경
  updateCategory: updateCategory, // 카드 리스트 카테고리 업데이트
  getContentComment: getContentComment, // 댓글/피드백 조회
  patchContentComment: patchContentComment, // 댓글/피드백 차단
  getMessageList: getMessageList, // 메시지 리스트 조회
  getSearchDisplayName: getSearchDisplayName, // 메시지 유저 필명 조회
  sendMessage: sendMessage, // 메세지 보내기
  patchMessageBlockYn: patchUserBlockYn, // 메세지 차단 - 유저 차단
  getPushAlarms: getPushAlarms, // 푸시 알람 리스트 조회
  getReportList: getReportList, // 게시물 신고 리스트 조회
  getForbiddenWords: getForbiddenWords, // 금지어 리스트 조회
  createReportNotification: createReportNotification, // 콘텐츠 알림 작성
  getReportNotification: getReportNotification, // 콘텐츠 신고 알림 상세 조회
  createForbiddenWords: createForbiddenWords, // 금지어 추가
  deleteForbiddenWord: deleteForbiddenWord, // 금지어 삭제

  // warning Api
  warningPost: warningPost, // 경고 게시글 조회
  warningComment: warningComment, // 댓글 경고
  warningMessage: warningMessage, // 이미 메세지가 간 경우 호출

  // etc
  toggleChannelActiveStatus,
  patchReportPostStatus,
  patchReportChannelStatus,
  patchReportActionStatus,
  patchCommentStatus,
  getUserActivityChartData,

  // refund
  getRefundList: getRefundList, // 환불 목록 조회
  requestRefund: requestRefund, // 환불 금액 저장
  getExcelRefund: getExcelRefund, // 환불 목록 엑셀 다운로드
  // sales
  getSalesList: getSalesList, // 매출 관리 목록 조회
  getSaleStatistics: getSaleStatistics, // 매출관리 목록 통계조회
  getSalesDetailList: getSalesDetailList, // 매출 상세 목록 조회
  getExcelSales: getExcelSales, // 매출 관리 엑셀 다운로드
  getExcelSalesDetail: getExcelSalesDetail, // 매출 상세 엑셀 다운로드
  // settlement
  getSettlementList: getSettlementList, // 지급 대행 목록 조회
  saveSettlement: saveSettlement, // 지급 대행 목록 조회
  getExcelSettlement: getExcelSettlement, // 지급 대행 엑셀 다운로드

  getUserActivityChartData: getUserActivityChartData, // 사용자 활동 분석 조회

  getProducts: getProducts, // 프라임 상품 목록 조회
  saveProducts: saveProducts, // 프라임 상품 수정

  // alarm
  getNotificationList: getNotificationList, // 알림 목록 조회
  updateNotificationActive: updateNotificationActive, // 알림 상태 변경
  getEvents: getEvents, // 이벤트 목록 조회
  getEventDetail: getEventDetail, // 이벤트 삳세 조회
  createEvent: createEvent, // 이벤트 신규생성
  updateEvent: updateEvent, // 이벤트 수정
  getNoticeList: getNoticeList, // 공지사항 목록 조회
  getNoticeDetail: getNoticeDetail, // 공지사항 상세 조회
  createNotice: createNotice, // 공지사항 신규생성
  updateNotice: updateNotice, // 공지사항 수정

  // authority
  getAuthorityOption: getAuthorityOption, // 권한 옵션 조회
  getAuthorityUserList: getAuthorityUserList, // 권한 사용자 목록 조회
  updateAuthority: updateAuthority, // 권한 사용자 목록 수정
  updateAuthorityUserStatus: updateAuthorityUserStatus // 권한 사용자 상태 변경
};

export default adminApis;
