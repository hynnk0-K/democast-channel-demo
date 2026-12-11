export const AppBridge = {
  logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("DEMOCAST_APP_STATE");
    }

    // Android
    if (typeof window !== "undefined" && window.AndroidApp?.logout) {
      window.AndroidApp.logout();
      return;
    }

    // iOS
    if (typeof window !== "undefined" && window.webkit?.messageHandlers?.logout) {
      window.webkit.messageHandlers.logout.postMessage(null);
      return;
    }
  },
  modeChange(mode) {
    // mode: 'LIGHT' | 'DARK' | 'MACHINE'
    if (typeof window === "undefined") return;

    // Android
    if (window.AndroidApp && window.AndroidApp.modeChange) {
      window.AndroidApp.modeChange(mode);
      return;
    }

    // iOS
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.modeChange) {
      window.webkit.messageHandlers.modeChange.postMessage({ mode });
      return;
    }
  }
};
