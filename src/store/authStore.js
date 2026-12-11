import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const initialState = {
  accessToken: null,
  userId: "",
  userName: "",
  displayName: "",
  channelList: [],
  imagePath: "",
  isApp: false,
  isLogout: false,
  isLoginModalState: false,
  isWelcome: false,
  userSetting: {
    postNotiYn: "N",
    commentLikeNotiYn: "N",
    messageNotiYn: "N",
    pushNotiYn: "N",
    displaySetting: "MACHINE",
    quietModeYn: "N",
    videoAutoplayYn: "N"
  },
  initialized: false
};

const useAuthStore = create(
  persist(
    set => ({
      ...initialState,
      openWelcomeModal: () => set({ isWelcome: true }),
      closeWelcomeModal: () => set({ isWelcome: false }),
      setAccessToken: token => set({ accessToken: token }),
      editUserInfo: item => set({ userId: item.userId, displayName: item.displayName, imagePath: item.imagePath }),
      setChannelList: channelList => set({ channelList }),
      openLoginModal: () => set({ isLoginModalState: true }),
      closeLoginModal: () => set({ isLoginModalState: false }),
      setUserSetting: item => set({ userSetting: item }),
      setDisplaySetting: item =>
        set(state => ({
          userSetting: {
            ...state.userSetting,
            displaySetting: item
          }
        })),

      // 로그인 시 모든 정보 설정
      login: ({ token, userId, userName, displayName, channelList, imagePath, firstLogin, isApp }) =>
        set({
          userId,
          userName,
          displayName,
          accessToken: token,
          channelList,
          imagePath,
          firstLogin,
          isLogout: false,
          isApp
        }),

      // 채널 이름 업데이트
      updateChannelName: (channelId, newChannelName) =>
        set(state => ({
          channelList: state.channelList.map(channel =>
            channel.channelId === channelId ? { ...channel, name: newChannelName } : channel
          )
        })),

      setInitialized: value =>
        set(() => ({
          initialized: value
        })),

      // 로그아웃 시 모든 정보 제거 및 클리어
      logout: () => {
        set({ ...initialState, isLogout: true });
      }
    }),
    {
      name: "DEMOCAST_AUTH_DATA",
      storage: createJSONStorage(() => sessionStorage),
      partialize: state => ({
        accessToken: state.accessToken,
        userId: state.userId,
        userName: state.userName,
        displayName: state.displayName,
        channelList: state.channelList,
        imagePath: state.imagePath,
        firstLogin: state.firstLogin,
        isApp: state.isApp,
        userSetting: state.userSetting,
        initialized: state.initialized
      })
    }
  )
);

export default useAuthStore;
