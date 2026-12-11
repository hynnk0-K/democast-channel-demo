import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const initialState = {
  homeChannelId: "",
  homePostData: [],
  isFooterVisible: true,
  isSendPostState: false,
  sendData: {},
  isReportModalState: false,
  reportData: {},
  isActivityState: false,
  isPostModalState: false,
  postUrl: "",
  postParams: {},
  categoryList: [],
  isPreviewState: false,
  previewData: "",
  isBusinessModalState: false,
  isSearchModalState: false,
  isChannelCreateModalState: false,
  payInfo: {},
  productId: null,
  targetCommentId: null,
  subscribeFn: () => {},
  likeFn: () => {},
  updateCommentCountFn: () => {},
  homeCategoryId: -4
};

const actions = set => ({
  setHomeChannelId: id => set({ homeChannelId: id }),
  setProductId: id => set({ productId: id }),
  setPayInfo: item => set({ payInfo: item }),
  clearPayInfo: () => set({ payInfo: {}, productId: null }),
  setCategoryList: list => set({ categoryList: list }),
  setSelectedCategoryId: id => set({ homeCategoryId: id }),
  // 채널 생성 모달
  openChannelCreateModal: () => set({ isChannelCreateModalState: true }),
  closeChannelCreateModal: () => set({ isChannelCreateModalState: false }),
  // 검색 모달
  openSearchModal: () => set({ isSearchModalState: true }),
  closeSearchModal: () => set({ isSearchModalState: false }),
  // 사업자정보 모달
  openBusinessModal: () => set({ isBusinessModalState: true }),
  closeBusinessModal: () => set({ isBusinessModalState: false }),
  // footer
  toggleFooter: () => set(state => ({ isFooterVisible: !state.isFooterVisible })),
  closeFooter: () => set({ isFooterVisible: false }),
  // 게시물 상세 모달
  openPostModal: (postUrl, postParams, commentId = null) =>
    set({ postUrl, postParams, isPostModalState: true, targetCommentId: commentId }),
  closePostModal: () => set({ isPostModalState: false, targetCommentId: null }),
  setFunctionPostModal: (subscribeFn, likeFn, updateCommentCountFn) => set({ subscribeFn, likeFn, updateCommentCountFn }),
  // 메세지 보내기
  openSendPostModal: sendData =>
    set({
      isSendPostState: true,
      sendData
    }),
  closeSendPostModal: () => set({ isSendPostState: false }),
  // 신고하기
  openReportModal: reportData =>
    set({
      isReportModalState: true,
      reportData
    }),
  closeReportModal: () => set({ isReportModalState: false, reportData: {} }),
  // 활동
  toggleActivityPanel: () => set(state => ({ isActivityState: !state.isActivityState })),
  closeActivityPanel: () => set({ isActivityState: false }),

  // 새글쓰기
  openPreview: previewData => set({ previewData, isPreviewState: true }),
  closePreview: () => set({ previewData: "", isPreviewState: false }),

  toggleSubscribe: channelId =>
    set(state => {
      const isSubscribed = state.subscribeStates.includes(channelId);
      const updatedStates = isSubscribed
        ? state.subscribeStates.filter(id => id !== channelId) // 구독 해제
        : [...state.subscribeStates, channelId]; // 구독 추가

      return {
        subscribeStates: updatedStates,
        homePostData: state.homePostData.map(item =>
          item.channelId === channelId ? { ...item, isSubscribe: isSubscribed ? "N" : "Y" } : item
        )
      };
    }),
  setSubscribeStates: states => set({ subscribeStates: states }),

  updateLikeByPostId: (postId, isLike, likeCount) =>
    set(state => ({
      homePostData: state.homePostData.map(post => (post.id === postId ? { ...post, isLike: isLike, like: likeCount } : post))
    }))
});

const useHomeStore = create(
  persist(
    set => ({
      ...initialState,
      ...actions(set)
    }),
    {
      name: "DEMOCAST_HOME_DATA",
      storage: createJSONStorage(() => sessionStorage),
      partialize: state => ({
        categoryList: state.categoryList,
        productId: state.productId,
        homeChannelId: state.homeChannelId,
        payInfo: state.payInfo,
        isFooterVisible: state.isFooterVisible
      })
    }
  )
);

export default useHomeStore;
