import axios from "axios";
import useSnackbarStore from "@/store/snackbarStore";
import useAuthStore from "@/store/authStore";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { devLog } from "./log";

const baseUrl = {
  local: process.env.NEXT_PUBLIC_API_URL,
  admin: process.env.NEXT_PUBLIC_API_URL,
};

const getActionMessage = method => {
  switch (method?.toUpperCase()) {
    case "POST":
      return "생성되었습니다.";
    case "DELETE":
      return "삭제되었습니다.";
    case "PATCH":
    case "PUT":
      return "수정되었습니다.";
    case "GET":
      return "조회 성공";
    default:
      return "요청이 성공적으로 처리되었습니다.";
  }
};

const getErrorMessage = method => {
  switch (method?.toUpperCase()) {
    case "POST":
      return "생성 중 오류가 발생했습니다.";
    case "DELETE":
      return "삭제 중 오류가 발생했습니다.";
    case "PATCH":
    case "PUT":
      return "수정 중 오류가 발생했습니다.";
    case "GET":
      return "조회 중 오류가 발생했습니다.";
    default:
      return "요청 처리 중 오류가 발생했습니다.";
  }
};

const createApi = (category, token, removeToken, redirectionUrl) => {
  const apiUrl = baseUrl[category];
  const instance = axios.create({ baseURL: apiUrl });
  const { showSnackbar } = useSnackbarStore.getState();

  // 요청 인터셉터
  instance.interceptors.request.use(
    config => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    error => {
      showSnackbar("요청 전송 중 오류가 발생했습니다.", "error");
      return Promise.reject(error);
    }
  );

  // 응답 인터셉터
  instance.interceptors.response.use(
    response => {
      const method = response.config?.method;
      const message = getActionMessage(method);

      // 200, 201 등 성공 응답일 경우
      if ([200, 201].includes(response?.status)) {
        showSnackbar(message, "success");
      }

      return response;
    },
    error => {
      const method = error.config?.method;

      if (error.response?.status === 401) {
        showSnackbar("로그인이 만료되었습니다. 다시 로그인해주세요.", "error");
        removeToken();
        window.location.href = redirectionUrl;
      } else if (error.response?.status === 403) {
        const message =
          error.response?.data?.returnMessage ||
          error.response?.data?.resultMessage ||
          error.message ||
          "알 수 없는 오류가 발생했습니다.";
        useSnackbarStore.getState().showSnackbar(message, "error");
      } else {
        const message = error.response?.data?.message || getErrorMessage(method);
        showSnackbar(message, "error");
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

export default createApi;
