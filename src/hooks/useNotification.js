"use client";

import { useEffect, useRef } from "react";

import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

import useAuthStore from "@/store/authStore";

import api from "@/utils/api";

let sharedClient = null;

export default function useNotification({ userId, token, onMessage }) {
  const setChannelList = useAuthStore(state => state.setChannelList);
  const isInitializedRef = useRef(false);

  const getUserData = async () => {
    try {
      const res = await api.get(`/system/getUserData/${userId}`);
      setChannelList(res.data.data.channelList);
    } catch (err) {
      console.error("채널 데이터 불러오기 실패", err);
    }
  };

  useEffect(() => {
    if (!userId || !token || isInitializedRef.current) return;

    const serverUrl = process.env.NEXT_PUBLIC_API_URL;
    const wsUrl = `${serverUrl}/ws/notification`;
    const socket = new SockJS(wsUrl);

    const client = new Client({
      webSocketFactory: () => socket,
      connectHeaders: {
        Authorization: `Bearer ${token}`
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      debug: str => console.log("STOMP:", str)
    });

    client.onConnect = () => {
      // console.log("WebSocket 연결 성공");
      isInitializedRef.current = true;
      sharedClient = client;

      client.subscribe(`/user/${userId}/queue/notifications`, message => {
        try {
          const data = JSON.parse(message.body);
          if (data?.notificationCode === "PAID_CHANNEL_APPROVED") {
            getUserData();
          }
          onMessage?.(data);
        } catch (err) {
          console.error("알림 메시지 처리 오류:", err);
        }
      });
    };

    client.onStompError = frame => {
      console.error("STOMP 오류:", frame.headers["message"]);
      console.error("추가 정보:", frame.body);
    };

    client.activate();

    return () => {
      // console.log("🧹 소켓 연결 해제");
      client.deactivate();
      sharedClient = null;
      isInitializedRef.current = false;
    };
  }, [userId, token, onMessage]);
}
