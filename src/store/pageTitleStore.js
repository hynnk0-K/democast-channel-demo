import { create } from "zustand";

const usePageTitleStore = create(set => ({
  pageTitle: "홈",
  titleLink: null,

  setPageTitle: title => set({ pageTitle: title }),
  setTitleLink: link => set({ titleLink: link }),
  clearTitleLink: () => set({ titleLink: null })
}));

export default usePageTitleStore;
