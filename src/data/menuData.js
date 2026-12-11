// 📁 src/data/menuData.js
import Image from "next/image";

const menuItems = [
  //사용자관리
  {
    title: "사용자 관리",
    icon: <Image src={"/admin/AdminUserIcon.png"} alt="AdminUserIcon" width={24} height={24} />,
    name: "userManagement"
  },
  {
    title: "계정 관리",
    path: "/admin/users/accounts",
    parent: "userManagement"
  },
  {
    title: "채널 관리",
    name: "channelManagement",
    parent: "userManagement"
  },
  {
    title: "프라임채널 신청관리",
    path: "/admin/users/channels/prime-request",
    parent: "channelManagement"
  },
  {
    title: "전체채널 관리",
    path: "/admin/users/channels/totalchannel",
    parent: "channelManagement"
  },
  {
    title: "구독 관리",
    name: "subscriptions",
    parent: "userManagement"
  },
  {
    title: "프라임채널 구독관리",
    path: "/admin/users/subscriptions/prime-subscriptions",
    parent: "subscriptions"
  },

  // 카테고리 관리
  {
    title: "카테고리 관리",
    icon: <Image src="/admin/AdminCategory.png" alt="AdminCategory" width={24} height={24} />,
    name: "categoryManagement"
  },
  {
    title: "카테고리 관리",
    path: "/admin/category",
    parent: "categoryManagement"
  },

  // 콘텐츠 관리
  {
    title: "콘텐츠 관리",
    icon: <Image src="/admin/AdminSell.png" alt="AdminSell" width={24} height={24} />,
    name: "contentManagement"
  },
  {
    title: "콘텐츠 관리",
    path: "/admin/content/contentmanager",
    parent: "contentManagement"
  },
  { title: "댓글/피드백 관리", path: "/admin/content/feedback", parent: "contentManagement" },

  { title: "메시지 관리", path: "/admin/content/messages", parent: "contentManagement" },

  // { title: "푸시알람 내역 관리", path: "/admin/content/push", parent: "contentManagement" },

  { title: "콘텐츠 신고/금칙어 관리", path: "/admin/content/report", parent: "contentManagement" },

  // 판매상품관리
  {
    title: "판매상품 관리",
    icon: <Image src="/admin/AdminSell.png" alt="AdminSell" width={24} height={24} />,
    name: "productManagement"
  },

  {
    title: "프라임 엣지 상품 관리",
    path: "/admin/products",
    parent: "productManagement"
  },

  // 통계 및 분석관리
  {
    title: "통계 및 분석관리",
    icon: <Image src="/admin/AdminUserIcon.png" alt="AdminUserIcon" width={24} height={24} />,
    name: "analyticsManagement"
  },
  { title: "사용자 활동 분석", path: "/admin/analytics/user-activity", parent: "analyticsManagement" },

  // 환불관리
  {
    title: "환불 관리",
    icon: <Image src="/admin/AdminUserIcon.png" alt="AdminUserIcon" width={24} height={24} />,
    name: "refundManagement"
  },
  { title: "환불 관리", path: "/admin/refund", parent: "refundManagement" },

  // 매출 관리
  {
    title: "매출 관리",
    icon: <Image src="/admin/AdminUserIcon.png" alt="AdminUserIcon" width={24} height={24} />,
    name: "salesManagement"
  },

  {
    title: "매출 관리",
    path: "/admin/sales",
    parent: "salesManagement"
  },
  {
    title: "지급 대행",
    path: "/admin/sales/payment",
    parent: "salesManagement"
  },

  // 알람 및 이벤트 관리
  {
    title: "알람 및 이벤트 관리",
    icon: <Image src="/admin/AdminUserIcon.png" alt="AdminUserIcon" width={24} height={24} />,
    name: "alarmManagement"
  },
  { title: "알림시스템", path: "/admin/alarm/notifications", parent: "alarmManagement" },
  { title: "이벤트 및 프로모션 관리", path: "/admin/alarm/events", parent: "alarmManagement" },
  { title: "공지사항", path: "/admin/alarm/notice", parent: "alarmManagement" },

  // 관리자 권한 관리
  {
    title: "관리자 권한 관리",
    icon: <Image src="/admin/AdminUserIcon.png" alt="AdminUserIcon" width={24} height={24} />,
    name: "authorityManagement"
  },
  { title: "관리자 권한 관리", path: "/admin/authority", parent: "authorityManagement" },

  // 카테고리 관리
  {
    title: "구독취소/환불요청 관리",
    path: "/admin/users/subscriptions/cancel-refund"
  }

  // {
  //   title: "통계 및 분석관리",
  //   icon: <Image src="/admin/AdminUserIcon.png" alt="AdminUserIcon" width={24} height={24} />
  // }
];

export default menuItems;
