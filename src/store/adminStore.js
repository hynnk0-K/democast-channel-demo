// src/store/useAdminStore.js
import { create } from "zustand";

const getTodayDate = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}.${mm}.${dd}`;
};

const useAdminStore = create(set => ({
  //회원정보 관리 모달 오픈
  isUserModalOpen: false,
  openUserModal: () => set({ isUserModalOpen: true }),
  closeUserModal: () => set({ isUserModalOpen: false }),

  // 회원정보 관리 모달 ID 저장
  selectedUserId: null,
  setSelectedUserId: userId => set({ selectedUserId: userId }),

  //판매자 정보 모달 오픈
  isSellerModalOpen: false,
  openSellerModal: () => set({ isSellerModalOpen: true }),
  closeSellerModal: () => set({ isSellerModalOpen: false }),

  //콘텐츠 관리 페이지 순번 변경 List 관리
  sortList: [],
  setSortList: newList => set({ sortList: newList }),
  updateSortNo: (id, sortNo) =>
    set(state => ({
      sortList: state.sortList.map(item => (item.id === id ? { ...item, sortNo } : item)),
    })),

  // 사용자관리 -> 채널관리 -> 프라임채널 신청 관리
  // 승인/반려/대기/정지 드롭다운 변경 사항 저장
  statusMap: [],
  SetStatusMap: (id, channelName, resultYn) =>
    set(state => {
      const existingIndex = state.statusMap.findIndex(item => item.id === id);

      // 기존에 존재하면 업데이트
      if (existingIndex !== -1) {
        const updated = [...state.statusMap];
        updated[existingIndex] = { id, userId: channelName, resultYn };
        return { statusMap: updated };
      }

      // 없으면 추가
      return {
        statusMap: [...state.statusMap, { id, userId: channelName, resultYn }],
      };
    }),

  //오늘날짜
  today: getTodayDate(),
}));

export default useAdminStore;
