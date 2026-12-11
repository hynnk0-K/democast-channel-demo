// Prime Edge 가격 정보 데이터 개발 보호
const primeEdgeOptions = {
  구독자: {
    notice: {
      title: "구독자",
      description: "구독자 수 50명을 높린는 구독 이용권입니다.",
    },
    cards: [
      {
        discount: "1개월",
        title: "구독자 수",
        periodLabel: "1개월",
        discountedPrice: "2,000원",
        unit: "/ 월",
      },
      {
        discount: "일시불",
        title: "연간 정기 구독 상품",
        periodLabel: "12개월",
        discountedPrice: "24,000원",
        unit: "/ 연",
      },
    ],
  },
  채널: {
    notice: {
      title: "채널",
      description: "채널 1개 추가 생성하는 구독 이용권입니다.",
    },
    cards: [
      {
        discount: "1개월",
        title: "채널 1개",
        periodLabel: "1개월",
        discountedPrice: "3,000원",
        unit: "/ 월",
      },
      {
        discount: "일시불",
        title: "연간 정기 구독 상품",
        periodLabel: "12개월",
        discountedPrice: "24,000원",
        unit: "/ 연",
      },
    ],
  },
  모임: {
    notice: {
      title: "모임",
      description: "모임을 운영할 수 있는 이용권입니다.",
    },
    cards: [
      {
        discount: "1개월",
        title: "모임 운영권",
        periodLabel: "1개월",
        discountedPrice: "2,000원",
        unit: "/ 월",
      },
      {
        discount: "일시불",
        title: "모임 운영권",
        periodLabel: "12개월",
        discountedPrice: "24,000원",
        unit: "/ 연",
      },
    ],
  },
  "푸시/메일링": {
    notice: {
      title: "푸시/메일링",
      description: "푸시 알림 / 메일링 서비스 이용권입니다.",
    },
    cards: [
      {
        discount: "200개",
        title: "푸시 이용권",
        periodLabel: "200개",
        discountedPrice: "3,000원",
        unit: "/ 월",
      },
      {
        discount: "200개",
        title: "메일링",
        periodLabel: "200개",
        discountedPrice: "3,000원",
        unit: "/ 연",
      },
    ],
  },
};

export default primeEdgeOptions;
