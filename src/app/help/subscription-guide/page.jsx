"use client";

import { useRouter } from "next/navigation";

import { Stack, Typography } from "@mui/material";

import { AccordionSection } from "@/app/help/_components";
import useIsMobile from "@/hooks/useIsMobile";


export default function SubscriptionGuidePage() {
  const router = useRouter();
  const isMobile = useIsMobile();

  return (
    <Stack
      sx={{
        width: "100%",
        alignItems: "center",
        bgcolor: "#fff",
        py: isMobile ? 0 : "40px",
        overflowY: isMobile ? "visible" : "auto",
        height: isMobile ? "auto" : "calc(100svh - 72px)",
        scrollbarGutter: "stable"
      }}
    >
      <Stack sx={{ width: "100%", maxWidth: "720px", gap: isMobile ? '30px' : 4 }}>
        {/* 상단 제목 */}
        <Stack spacing={isMobile ? '14px' : 1.5}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold100" : "xxxxlBold140"], ...(isMobile && { fontWeight: 800 }) })}>채널 유료 구독 가이드</Typography>

          <Typography sx={theme => ({ ...theme.typography.variable.defaultRegular150 })}>
            데모캐스트에서 글을 발행하고 채널의 유료 구독을 고려하고 있다면 이 가이드가 성공적인 유료 출판물을 발행하는 데 도움이 될
            것입니다.
          </Typography>
        </Stack>

        {/* 아코디언들 */}
        <AccordionSection
          title="목표를 설정하는 것부터 시작하세요"
          content={[
            "<b>왜 목표부터 설정해야할까?</b>",
            "<br/>",
            "처음 유료 채널을 고민할 때, 제일 먼저 해야 할일은 나의 현재 위치를 살펴보는 거예요.",
            "지금 어디쯤 와 있는지, 어떤 가능성이 있는지를 가볍게 점검해보는 거죠.",
            "<b>• 도달 범위(Reach)</b>: 내 콘텐츠가 얼마나 많은 사람들에게 닿고 있을까요?",
            "<b>• 참여도(Engagement)</b>: 그 사람들은 내 글에 얼마나 관심을 갖고 반응하고 있을까요?",
            "<br/>",
            "이 두 가지는 숫자지만, 사실은 독자와 나 사이의 연결 상태를 보여주는 지표예요.",
            "한 걸음 떨어져서 이 흐름을 바라보면, 지금 유료 구독을 싲가해도 괜찮을지 더 자신 있게 판단할 수 있어요.",
            "<b>숫자는 단지 계산이 아니라, 방향을 잡아주는 부드러운 나침반 같은 역할을 해요. 너무 어렵게 느끼지 않으셔도 괜찮아요!</b>"
          ]}
          image="/img-subscriptionGuide1.svg"
          linkText="채널 대시보드 이해하기"
          onPageChange={() => router.push("/help/subscription-guide/channel-dashboard")}
        />

        <AccordionSection
          title="나만의 콘텐츠 전략 세우기"
          content={[
            "<b>무엇을 쓸까보다, 왜 쓰는지를 먼저 떠올려보세요. 콘텐츠의 방향성과 진정성이 전략의 출발점이 됩니다.</b>",
            "<br/>",
            "독자는 단순히 하나의 글이나 정보에 비용을 지불하지 않습니다. 그들이 원하는 건, 작가와 지속적으로 연결되어 있다는 느낌입니다. 당신만의 시각, 전문성, 그리고 이야기 방식에 가치를 느끼는 것이죠. 따라서 콘텐츠 전략을 세울 때는 다음과 같은 질문을 스스로에게 던져보세요:)",
            "<br/>",
            "• 어떤 사람들에게 이야기를 전하고 싶은가요?",
            "• 그들은 왜 내 이야기에 끌릴까요?",
            "• 내 글이 그들의 삶에 어떤 울림이나 도움이 될 수 있을까요?",
            "<br/>",
            "이 질문에 답하다 보면, 자연스럽게 어떤 콘텐츠를 만들어야 할지 구체적인 그림이 그려질 거예요.",
            "<br/>",
            "<b>콘텐츠 전략은 단순한 ‘계획표’가 아닙니다. 나라는 사람을 중심으로 한 ‘콘텐츠 세계’를 설계하는 과정입니다.</b>"
          ]}
          image="/img-subscriptionGuide2.svg"
          linkText="데모캐스트의 게시물 형식"
          onPageChange={() => router.push("/help/subscription-guide/democast-post-format")}
        />

        <AccordionSection
          title="디자인을 사용하여 게시물의 품격을 높이세요."
          content={[
            "<b>보기 좋은 떡이 먹기도 좋다.</b>",
            "<br/>",
            "<b>내용도 중요하지만, 나의 콘텐츠가 어떻게 보이는지도 생각보다 중요해요.</b>",
            "<br/>",
            "간단한 것들만 신경써도 달라져요:)",
            "•  프로필 사진과 커버 이미지는 간결하고 감각적으로",
            "•  썸네일, 대표 이미지 통일감 있게, 일관된 색감이나 스타일로",
            "•  깔끔하게 정리된 페이지 구성",
            "<br/>",
            '<b>시각적 통일감은 "아, 이 사람 뭔가 전문적이네?"라는 느낌을 줄 수 있어요.</b>'
          ]}
          image="/img-subscriptionGuide3.svg"
          linkText="채널 편집, 사용자 정의하는 팁"
          onPageChange={() => router.push("/help/subscription-guide/edit-channel")}
        />

        <AccordionSection
          title="유료 구독 늘리기"
          content={[
            "<b>데모캐스트 구독 수익 모델의 가장 큰 강점은 지속성입니다.</b>",
            "<br/>",
            "성장은 서서히 이루어지지만,구독은 시간이 흐를수록 작가에게 더 큰 안정감과 동기를 선물해줍니다.",
            "모든 작가가 단기간에 큰 수익을 올리는 것은 아니에요.",
            "많은 성공한 작가들도 지금의 위치에 오르기까지 꾸준한 시간이 필요했죠.",
            "<br/>",
            "좋은 소식은, 글이나 영상처럼 한 번만 판매되는 콘텐츠와 달리 구독 모델은 반복 수익을 만들어낸다는 점이에요."
          ]}
          image="/img-subscriptionGuide4.svg"
          linkText="유로구독자를 늘리기 위한 가이드"
          onPageChange={() => router.push("/help/subscription-guide/paid-subscription")}
        />

        <Typography
          sx={theme => ({
            ...theme.typography.variable[isMobile ? "defaultBold100" : "xlBold100"],
            borderBottom: theme.presets.createBorder(),
            padding: "10px 0 22px",
            cursor: "pointer"
          })}
          onClick={() => router.push("/help/subscription-upgrade")}
        >
          유료화 바꾸기
        </Typography>
      </Stack>
    </Stack>
  );
}
