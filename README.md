# DemoCast — Creator Content Channel (Frontend Demo)

크리에이터가 채널을 개설하고, 콘텐츠(포스트·영상·온에어)를 발행하며, 구독·결제까지 처리하는
콘텐츠 채널 서비스의 **웹 프론트엔드 데모**입니다.

> **포트폴리오용 공개 데모입니다.** 실제 회사명·브랜드·법인정보·API 주소·인프라(배포/CI) 설정은
> 모두 제거하거나 더미(Placeholder) 값으로 대체했습니다. 로고·스크린샷 이미지는 범용 플레이스홀더이며,
> 동작에는 본인의 백엔드 API와 서드파티 키(아래 `.env`)가 필요합니다.

## Tech Stack

- **Next.js (App Router)** · **React** · **TypeScript / JavaScript 혼용**
- **MUI 6** (@mui/material, x-data-grid, x-date-pickers) · **Emotion**
- **Tiptap 3** — 리치 텍스트 에디터 (포스트 작성)
- **@stomp/stompjs** — 실시간 알림 (WebSocket/STOMP)
- **@tosspayments/tosspayments-sdk** — 결제·빌링
- **axios** · **date-fns** · **Radix UI**

## Features

- 채널 개설·편집, 포스트/영상/온에어 콘텐츠 발행
- 리치 텍스트 에디터(Tiptap) 기반 글 작성
- 구독·프라임 멤버십, 선물(gift), 토스페이먼츠 결제/빌링 플로우
- 실시간 알림(STOMP WebSocket)
- 대시보드/통계, 관리자(admin) 영역
- 소셜 로그인(Kakao/Naver) 연동 구조 (NextAuth)

## Getting Started

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev
# http://localhost:3000
```

실제 데이터 연동에는 백엔드 API(`NEXT_PUBLIC_API_URL`)와 토스페이먼츠 테스트 키가 필요합니다.
키/백엔드 없이도 빌드(`npm run build`)와 정적 화면 확인은 가능합니다.

## Notes

- `public/` 의 로고·`img-*` 스크린샷 이미지는 실제 서비스 자산이 아닌 범용 플레이스홀더입니다.
- 배포(Dockerfile/CI/CodeDeploy) 및 사내 인프라 설정은 공개 데모에서 제외했습니다.
- 약관·법인정보 화면의 사업자 정보/연락처는 모두 더미 값입니다.
