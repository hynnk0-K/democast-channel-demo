import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const initialState = {
  mode: "LIGHT", // 실제 적용 중인 테마
  displaySetting: "MACHINE"
};

const useThemeStore = create(
  persist(
    set => ({
      ...initialState,
      setMode: mode => set({ mode }),
      setDisplaySetting: mode => set({ displaySetting: mode })
    }),
    {
      name: "DEMOCAST_THEME_MODE",
      storage: createJSONStorage(() => sessionStorage)
    }
  )
);

export default useThemeStore;
