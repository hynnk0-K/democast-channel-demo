import { create } from "zustand";

const useBizNoStore = create(set => ({
  bizNo: "",
  sellerType: "SOLE",

  setBizNo: bizNo => set({ bizNo }),
  setSellerType: type => set({ sellerType: type })
}));

export default useBizNoStore;
