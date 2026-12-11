"useClient";
import useAuthStore from "@/store/authStore";
import createApi from "@/utils/apis";

const authStore = useAuthStore();

const api = createApi(
  "local",
  () => useAuthStore.getState().logout,
  () => useAuthStore.getState().logout,
  "/home"
);

return adminApi;
