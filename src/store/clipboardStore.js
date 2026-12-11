import { create } from "zustand";

const useClipboardStore = create(set => ({
  pathToCopy: "",
  setPathToCopy: path => {
    // console.log("🟢 pathToCopy set:", path);
    set({ pathToCopy: path });
  },
  clearPathToCopy: () => {
    // console.log("🔵 pathToCopy cleared");
    set({ pathToCopy: "" });
  }
}));

export default useClipboardStore;
