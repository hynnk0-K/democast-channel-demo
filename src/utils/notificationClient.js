import { Client } from "@stomp/stompjs";

import useAuthStore from "@/store/authStore";
import { useNotificationStore } from "@/store/notificationStore";

let client = null;

export const connectNotification = () => {
  const { accessToken, userId } = useAuthStore.getState();

  client = new Client({
    brokerURL: process.env.NEXT_PUBLIC_API_URL, // SockJS가 아닌 WebSocket 직연결
    connectHeaders: {
      Authorization: `Bearer ${accessToken}`
    },
    reconnectDelay: 5000,
    onConnect: () => {
      // console.log("🔔 WebSocket connected");
      client.subscribe(`/user/${userId}/queue/notifications`, message => {
        const payload = JSON.parse(message.body);
        // console.log("📩 알림 도착:", payload);
        useNotificationStore.getState().addNotification(payload);
      });
    },
    onStompError: frame => {
      console.error("STOMP error", frame);
    }
  });

  client.activate();
};

export const disconnectNotification = () => {
  if (client) {
    client.deactivate();
    // console.log("🔌 WebSocket disconnected");
  }
};
