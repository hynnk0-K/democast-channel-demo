"use client";

import useAdminAuthStore from "@/store/adminAuthStore";
import useAuthStore from "@/store/authStore";

import createApi from "@/utils/apis";

// ✅ Hook이 아닌 방식으로 Zustand 상태 접근
const authApi = createApi("local", useAuthStore.getState().accessToken, useAuthStore.getState().logout, "/home");

const adminApi = createApi(
  "admin",
  useAdminAuthStore.getState().adminAccessToken,
  useAdminAuthStore.getState().removeAdminAccessToken,
  "/admin"
);

// const newsApi = createApi(
//   "realtimeNews",
//   useAuthStore.getState().accessToken,
//   useAuthStore.getState().logout,
//   "/login"
// );

export { authApi, adminApi };
