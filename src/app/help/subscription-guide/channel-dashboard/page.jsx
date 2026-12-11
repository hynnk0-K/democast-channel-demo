"use client";

import { Stack, Typography } from "@mui/material";

import { AccordionImgSection } from "@/app/help/_components";
import useIsMobile from "@/hooks/useIsMobile";


export default function ChannelDashboard() {
  const isMobile = useIsMobile();

  return (
    <Stack
      sx={{
        width: "100%",
        minHeight: "100vh",
        alignItems: "center",
        py: isMobile ? 0 : 6,
        bgcolor: "#fff"
      }}
    >
      <Stack sx={{ width: "100%", maxWidth: "720px", gap: isMobile? '30px' : 4 }}>
        {/* 상단 제목 */}
        <Stack
          sx={theme => ({
            width: "100%",
            paddingBottom: isMobile ? "25px" : "30px",
            borderBottom: theme.presets.createBorder()
          })}
        >
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "smRegular140"], color: theme.palette.etc.text8 })}>
            데모캐스트 소개 &gt; 데모캐스트에서 유료 구독에 대한 가이드 🚀
          </Typography>
          <Typography
            sx={theme =>
              isMobile
                ? { fontSize: "16px", fontWeight: 800, lineHeight: "140%" }
                : { fontSize: "2rem", fontWeight: 700, lineHeight: 1.3 }
            }
          >
            채널 대시보드 이해하기
          </Typography>

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "defaultRegular140"], color: theme.palette.etc.text8 })}>
            2025. 01. 01
          </Typography>
        </Stack>

        <Stack sx={{ gap: "30px" }}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"] })}>
            데모캐스트에서는 게시물이 어떻게 진행되고 있는지 채널대시보드에서 확인합니다.
          </Typography>

          <Stack sx={{ width: "100%", gap: "10px" }}>
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold140" : "xlBold100"] })}>채널 대시보드</Typography>

            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"] })}>
              채널 대시보드에서는 구독자 성장 및 참여, 연간 총 수익, 최근 게시물 성과 및 전략적 지침을 포함하여 데모캐스트에 대한 높은
              수준의 개요를 제공합니다.
            </Typography>
          </Stack>
        </Stack>

        <AccordionImgSection
          title="홈"
          content={[
            "<img src='/img-underStandingDashboard1.png' alt='채널 대시보드 가이드1' />",
            "<br/>",
            "<b>• 알림</b>: 데모캐스트 에서 보내는 <b>중요한 알림</b>을 최신순으로 10개까지 받을 수 있습니다.",
            "<br/>",
            "<img src='/img-underStandingDashboard2.png' alt='채널 대시보드 가이드2' />",
            "<br/>",
            "<b>• 채널 구독자 수</b>: 내 채널의 총 구독자 수입니다. ",
            "<b>• 조회 수</b>: 지난 30일 동안 내 채널을 조회한 조회수의 합계입니다. ",
            "<b>• 게시물 발행 비율</b>: 지난 30일 동안 게시물의 평균 오픈율입니다.",
            "<br/>",
            "<b>게시물</b>",
            "대시보드 홈에서 채널 운영자가 발행한 최신게시물을 보여줍니다.",
            "<br/>",
            "<img src='/img-underStandingDashboard3.png' alt='채널 대시보드 가이드3' />",
            "<br/>",
            "<img src='/img-underStandingDashboard4.png' alt='채널 대시보드 가이드4' />",
            "<br/>",
            "게시물의 실적은 리스트에서 확인이 가능하며, <b>전체보기</b>를 누르면 게시물 관리 탭으로 이동합니다. 채널운영자가 발행한 게시물을 관리할 수 있습니다."
          ]}
        />
        <AccordionImgSection
          title="게시물 관리"
          content={[
            "채널운영자가 발행한 게시물을 관리할 수 있습니다.",
            "<br/>",
            "<img src='/img-underStandingDashboard5.png' alt='채널 대시보드 가이드5' />",
            "<br/>",
            "<b>• 게시물 유형</b>: 발행한 게시물이 텍스트 형태의 게시물인지 미디어 게시물인지의 유형을 알 수 있습니다.",
            "<b>• 공개상태</b>: 게시물의 공개, 비공개 상태입니다.",
            "<b>• 열람권한</b>: 회원등급에 따른 열람권한을 설정하여 게시글을 관리할 수 있습니다.",
            "<b>• 조회수</b>: 각 게시물의 조회수입니다. 이 게시물을 5번 본다면 5회 조회수로 계산됩니다.",
            "<b>• 댓글</b>: 구독자가 게시물에 댓글을 쓴 조회수입니다.",
            "<br/>",
            "페이징 처리되어 기본 10개까지 리스트로 표출되며, 10개, 50개, 100개 단위로 게시물을 관리할 수 있습니다."
          ]}
        />
        <AccordionImgSection
          title="댓글 관리"
          content={[
            "채널운영자가 발행한 게시물을 관리할 수 있습니다.",
            "<br/>",
            "<img src='/img-underStandingDashboard6.png' alt='채널 대시보드 가이드6' />",
            "<br/>",
            "• 구독자가 나의 게시글에 댓글을 관리하며, 답글을 클릭하면 해당 게시물의 댓글로 이동하여 확인을 할 수 있습니다. ",
            "<br/>",
            "• 페이징 처리되어 기본 10개까지 리스트로 표출되며 10개, 50개, 100개 단위로 게시물을 관리할 수 있습니다."
          ]}
        />
        <AccordionImgSection
          title="구독자 관리"
          content={[
            "나의 채널을 구독하는 구독자를 항목 단위로 조회 및 검색하여 채널의 구독자 현황을 확인할 수 있습니다.",
            "<br/>",
            "<img src='/img-underStandingDashboard7.png' alt='채널 대시보드 가이드7' />",
            "<br/>",
            "<img src='/img-underStandingDashboard8.png' alt='채널 대시보드 가이드8' />",
            "<br/>",
            "• 구독자 상세검색 : 구독자의 <b>성별, 연령대, 상품유형 및 상품명, 유지기간, 구독상태, 결제상태, 구독유형</b> 등을 상세하게 검색하실 수 있습니다.",
            "<br/>",
            "<img src='/img-underStandingDashboard9.png' alt='채널 대시보드 가이드9' />",
            "<img src='/img-underStandingDashboard10.png' alt='채널 대시보드 가이드10' />"
          ]}
        />
        <AccordionImgSection
          title="판매 관리"
          content={[
            "판매기간, 콘텐츠 상품, 구독형태 및 판매금액 등 상품을 등록하고 수정관리 할 수 있습니다.",
            "<br/>",
            "<img src='/img-underStandingDashboard11.png' alt='채널 대시보드 가이드11' />",
            "<br/>",
            "• 상품등록상세 : 상품 구분, 구독형태, 기본금액, 할인금액, 판매기간 및 수량, 판매여부, 상품설명 등을 상세하게  등록/수정합니다.",
            "<br/>",
            "<img src='/img-underStandingDashboard12.png' alt='채널 대시보드 가이드12' />"
          ]}
        />
        <AccordionImgSection
          title="매출 분석"
          content={[
            "채널의 콘텐츠의 전체 판매 현황을 상세하게 제공합니다. 해당 날짜에 툴팁기능을 적용하여 상세하게 판매현황을 확인하실 수 있습니다.",
            "<br/>",
            "• 날짜별, 결제금액, 결제자 수, 결제 수",
            "<br/>",
            "<img src='/img-underStandingDashboard13.png' alt='채널 대시보드 가이드13' />"
          ]}
        />
      </Stack>
    </Stack>
  );
}
