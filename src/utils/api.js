import axios from "axios";
import { getSession, signOut } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useSnackbarStore from "@/store/snackbarStore";

import { AppBridge } from "@/utils/appBridge";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL
});

// 요청 인터셉터: 모든 요청에 JWT 추가
api.interceptors.request.use(
  async config => {
    const session = await getSession();
    const accessToken = session?.user?.accessToken;

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    // ✅ 캐시 방지 헤더 추가
    config.headers["Cache-Control"] = "no-cache, no-store, must-revalidate";
    config.headers["Pragma"] = "no-cache";
    config.headers["Expires"] = "0";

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
    if (returnCode !== 200 && returnMessage) {
      const message = returnMessage;
      useSnackbarStore.getState().showSnackbar(message, "error");
    }

    return response;
  },

  async error => {
    const status = error.response?.status;
    const isApp = localStorage.getItem("DEMOCAST_APP_STATE") === "true";
    if (status === 401) {
      useSnackbarStore.getState().showSnackbar("토큰이 만료되어 로그아웃됩니다.", "warning");
      useAuthStore.getState().logout();

      if (isApp) {
        AppBridge.logout();
        await signOut({ redirect: true });
      } else {
        await signOut({ redirect: true, callbackUrl: "/home" });
      }

      return Promise.reject(error);
    }

    const message =
      error.response?.data?.data ||
      error.response?.data?.returnMessage ||
      error.response?.data?.message ||
      error.response?.data?.resultMessage ||
      error.message ||
      "알 수 없는 오류가 발생했습니다.";

    useSnackbarStore.getState().showSnackbar(message, "error");

    return Promise.reject(error);
  }
);

export default api;
