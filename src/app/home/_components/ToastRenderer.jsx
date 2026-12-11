"use client";

import { useEffect } from "react";

import { Alert, Snackbar } from "@mui/material";

import { useNotificationStore } from "@/store/notificationStore";

export default function ToastRenderer() {
  const { notifications, clearNotifications } = useNotificationStore();

  useEffect(() => {
    if (notifications.length > 0) {
      const timer = setTimeout(() => {
        clearNotifications(); // 알림 자동 클리어
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notifications]);

  return (
    <>
      {notifications.map((notif, index) => (
        <Snackbar key={index} open={true} anchorOrigin={{ vertical: "bottom", horizontal: "right" }} autoHideDuration={3000}>
          <Alert severity="info" sx={{ width: "100%" }}>
            {notif.message || "새로운 알림이 도착했습니다."}
          </Alert>
        </Snackbar>
      ))}
    </>
  );
}
