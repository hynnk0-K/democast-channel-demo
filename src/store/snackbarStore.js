import { create } from "zustand";

const useSnackbarStore = create((set, get) => ({
  // 일반 스낵바 상태
  open: false,
  message: "",
  severity: "success",

  // 확인 스낵바 상태
  confirmOpen: false,
  confirmMessage: "",
  onConfirm: null,

  isAdmin: false,

  // 일반 스낵바
  showSnackbar: (message, severity = "success", isAdmin = false) => {
    set({ open: true, message, severity, isAdmin });
  },
  hideSnackbar: () => {
    set({ open: false });
  },

  // 확인 스낵바
  showConfirmSnackbar: (message, onConfirm) => {
    set({
      confirmOpen: true,
      confirmMessage: message,
      onConfirm
    });
  },
  hideConfirmSnackbar: () => {
    set({
      confirmOpen: false,
      confirmMessage: "",
      onConfirm: null
    });
  },
  handleConfirm: async () => {
    const { onConfirm } = get();
    if (onConfirm) {
      await onConfirm();
    }
    set({
      confirmOpen: false,
      confirmMessage: "",
      onConfirm: null
    });
  }
}));

export default useSnackbarStore;
