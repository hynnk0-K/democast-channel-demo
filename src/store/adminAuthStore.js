import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const initialState = {
  adminAccessToken: "",
  adminUserId: "",
  isAdminAuthorized: false,
  adminMenuList: [],
  hasHydrated: false
};

const useAdminAuthStore = create(
  persist(
    set => ({
      ...initialState,

      // 토큰 관리
      setAdminAccessToken: token => set({ adminAccessToken: token }),

      // 사용자 ID 관리
      setAdminUserId: userId => set({ adminUserId: userId }),

      // 인증 상태 관리
      setAdminAuthorized: flag => set({ isAdminAuthorized: flag }),

      // 메뉴 리스트 관리
      setAdminMenuList: menuList => set({ adminMenuList: menuList }),

      // Hydration 상태 관리
      setHasHydrated: () => set({ hasHydrated: true }),

      // 로그아웃: 모든 인증 정보 초기화
      removeAdminAccessToken: () =>
        set({
          ...initialState,
          hasHydrated: true // persist는 유지
        })
    }),
    {
      name: "DEMOCAST_ADMIN_AUTH_DATAw",
      storage: createJSONStorage(() => sessionStorage),
      partialize: state => ({
        adminAccessToken: state.adminAccessToken,
        adminUserId: state.adminUserId,
        isAdminAuthorized: state.isAdminAuthorized,
        adminMenuList: state.adminMenuList // ✅ persist에 포함
      }),
      onRehydrateStorage: () => state => {
        state?.setHasHydrated(); // persist 로딩 완료 시점
      }
    }
  )
);

export default useAdminAuthStore;
