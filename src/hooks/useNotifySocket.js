// "use client";

// import { useEffect, useRef } from "react";

// export default function useNotifySocket(onMessage) {
//   const socketRef = useRef(null);

//   // 메시지 보내는 함수
//   const sendMessage = msg => {
//     if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
//       socketRef.current.send(msg);
//     } else {
//       console.warn("❌ WebSocket이 아직 연결되지 않았습니다.");
//     }
//   };

//   useEffect(() => {
//     const ws = new WebSocket("ws://localhost:8080/api/v1/ws/notify");
//     socketRef.current = ws;

//     ws.onopen = () => {
//       console.log("✅ WebSocket 연결됨");
//     };

//     ws.onmessage = event => {
//       if (onMessage) {
//         onMessage(event.data);
//       }
//     };

//     ws.onerror = error => {
//       console.error("❌ WebSocket 오류:", error);
//     };

//     ws.onclose = () => {
//       console.warn("🔌 WebSocket 연결 종료됨");
//     };

//     return () => {
//       ws.close();
//     };
//   }, [onMessage]);

//   return { sendMessage }; // 외부에서 사용할 수 있게 반환
// }
