import axios from "axios";

import useAdminAuthStore from "@/store/adminAuthStore";
import useSnackbarStore from "@/store/snackbarStore";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL
});

// 요청 인터셉터: 어드민 토큰 추가
api.interceptors.request.use(
  config => {
    const adminAccessToken = useAdminAuthStore.getState().adminAccessToken;

    if (adminAccessToken) {
      config.headers.Authorization = `Bearer ${adminAccessToken}`;
    }

    return config;
  },
  error => {
    useSnackbarStore.getState().showSnackbar("요청 전송 중 오류가 발생했습니다.", "error");
    return Promise.reject(error);
  }
);

// 응답 인터셉터: 토큰 만료 시 처리
api.interceptors.response.use(
  response => {
    const { returnCode, returnMessage } = response.data;
    // ✅ 성공 응답 처리
    // devLog("info", "response", response);
    if (returnCode === 200 && returnMessage) {
      useSnackbarStore.getState().showSnackbar(returnMessage || "요청이 성공적으로 처리되었습니다.", "success", true);
    }

    return response;
  },

  error => {
    if (error.response?.status === 401) {
      useSnackbarStore.getState().showSnackbar("토큰이 만료되어 로그아웃됩니다.", "warning");
      useAdminAuthStore.getState().removeAdminAccessToken();
      window.location.href = "/admin";
    } else if (error.response?.status === 403) {
      const message =
        error.response?.data?.returnMessage ||
        error.response?.data?.message ||
        error.response?.data?.resultMessage ||
        error.message ||
        "알 수 없는 오류가 발생했습니다.";
      useSnackbarStore.getState().showSnackbar(message, "error");
    } else if (error.response?.status === 415) {
      useSnackbarStore.getState().showSnackbar("요청 형식이 올바르지 않습니다. 관리자에게 문의해주세요.", "error");
    } else {
      // ✅ 그 외 에러 처리
      const message = error.response?.data?.returnMessage || error.message || "알 수 없는 오류가 발생했습니다.";
      useSnackbarStore.getState().showSnackbar(message, "error");
    }

    return Promise.reject(error);
  }
);

export default api;
