"use client";

import Image from "next/image";

import { Box, Divider, Stack, Typography } from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";


export default function ContentGuidePage() {
  const isMobile = useIsMobile();

  return (
    <Stack sx={{ alignItems: "center", py: isMobile ? 0 : "40px" }}>
      {/* 메인 컨테이너 */}
      <Stack sx={{ width: "100%", maxWidth: "720px", gap: isMobile ? 2.5 : 4 }}>
        {/* 상단 날짜 & 카테고리 */}
        <Stack spacing={0.5}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "smRegular140"], color: theme.palette.etc.text8 })}>
            Prime 만들기
          </Typography>

          <Typography
            sx={theme =>
              isMobile
                ? { fontSize: "16px", fontWeight: 800, lineHeight: "140%" }
                : { fontSize: "2rem", fontWeight: 700, lineHeight: 1.3 }
            }
          >
            콘텐츠 만들기
          </Typography>

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "defaultRegular140"], color: theme.palette.etc.text8 })}>
            2025. 01. 01
          </Typography>
        </Stack>

        <Divider></Divider>

        {/* 1분 만에 시작하는 법 */}
        <Stack spacing={isMobile ? 2.5 : 4}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold140" : "xlBold100"] })}>1분 만에 시작하는 법</Typography>

          <Box
            sx={{
              bgcolor: "hsla(0,0%,0%,0.04)",
              borderRadius: "8px",
              p: "10px 20px",
              lineHeight: 1.6
            }}
          >
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular140" : "defaultRegular140"] })}>
              데모캐스트은 경제, 증권, 금융 분야의 지식을 공유하는 플랫폼입니다.
              <br />
              몇 문장의 짧은 글부터 사진, 동영상 링크 등을 담은 긴 글까지 다양한 콘텐츠를 올릴 수 있습니다.
              <br />
              <br />
              • 경제, 금융, 증권 관련 각자 만의 주제로 만든 채널을 만들어 보세요.
              <br />• 무료로 시작한 다음, 일정 기준을 충족한다면 유료로 전환해 보세요.
            </Typography>
          </Box>
        </Stack>

        <Divider></Divider>

        <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular140" : "defaultRegular140"] })}>
          데모캐스트은 다음 두 가지 콘텐츠 유형을 중심으로 구성할 수 있어요.
        </Typography>
        {/* 예시 이미지 2개 */}
        <Stack
          direction={isMobile ? "column" : "row"}
          spacing={isMobile ? '10px' : 6}
          justifyContent="center"
          alignItems={isMobile ? "center" : "flex-start"}
          sx={{ width: "100%", px: isMobile ? 0 : 4 }}
        >
          <Box textAlign={isMobile ? "left" : "center"} sx={{ width: "100%", maxWidth: isMobile ? "300px" : "340px" }}>
            <Typography sx={theme => ({ ...theme.typography.variable.smRegular150, mb: "10px" })}>텍스트 게시물</Typography>
            <Image
              src="/img-contentGuide1.svg"
              alt=""
              width={isMobile ? 300 : 340}
              height={200}
              style={{ width: "100%", height: "auto", borderRadius: isMobile ? "12px" : 0 }}
            />
          </Box>

          <Box textAlign={isMobile ? "left" : "center"} sx={{ width: "100%", maxWidth: isMobile ? "300px" : "340px" }}>
            <Typography sx={theme => ({ ...theme.typography.variable.smRegular150, mb: "10px" })}>동영상 게시물</Typography>
            <Image
              src="/img-contentGuide2.svg"
              alt=""
              width={isMobile ? 300 : 340}
              height={200}
              style={{ width: "100%", height: "auto", borderRadius: isMobile ? "12px" : 0 }}
            />
          </Box>
        </Stack>

        <Divider></Divider>

        {/* 채널 만들기 */}
        <Stack spacing={isMobile ? 1.5 : 4}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold140" : "xlBold100"] })}>채널 만들기</Typography>

          <Box
            sx={{
              bgcolor: "hsla(0,0%,0%,0.04)",
              borderRadius: "8px",
              p: "10px 20px",
              lineHeight: 1.6
            }}
          >
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular140" : "defaultRegular140"] })}>
              <b>무료 채널로 가볍게 시작</b>
              <br />
              <br />
              가입 후 채널을 만들면 누구나 콘텐츠를 올릴 수 있습니다. 다만, 몇 가지 제한이 있습니다.
              <br />
              <br />
              • 처음 만들어진 채널은 무료로, 콘텐츠 한 개당 글자 수는 280자로 제한되며,
              <br />
              동영상은 url로 업로드만 가능합니다.
              <br />
              • 빠른 정보와 뉴스 등에 대한 소통을 해보세요.
              <br />
              <br />
              유료화는 일정 기준을 충족한 이후 이용할 수 있습니다.
              <br />
              {isMobile ? <br /> : ""}
              <b>그래서 처음에는 가볍게 시작해보면서 채널을 성장시키는 게 좋아요.</b>
            </Typography>
          </Box>
        </Stack>

        <Divider></Divider>

        {/* Prime 시작 전 자가 진단 */}
        <Stack spacing={1.5}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold140" : "xlBold100"] })}>
            <Box component="span" sx={theme => ({ color: theme.palette.brand.primary })}>
              Prime 시작 전 ‘자가 진단’
            </Box>
          </Typography>
          <Box
            sx={{
              bgcolor: "hsla(0,0%,0%,0.04)",
              borderRadius: "8px",
              p: "10px 20px",
              lineHeight: 1.6
            }}
          >
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular140" : "defaultRegular140"] })}>
              <b>데모캐스트 콘텐츠만의 특별함</b>
              <br />
              <br />
              • 정확한가요? 틀린 정보는 없나요?
              <br />
              • 데이터가 있나요? 숫자로 보여줄 수 있나요?
              <br />
              • 구독자들이 배울 수 있는 점이 있나요?
              <br />
              • 지금 경제 상황과 맞는 내용 인가요?
              <br />
              <br />
              <b>위 내용에 답을 할 수 있다면 나만의 포지션을 찾으세요</b>
              <br />
              {isMobile ? <br /> : ""}
              예를 들어, 거시 경제 전문가, 환율 분석가, 부동산 투자 전문가, 경제 뉴스 큐레이터 등 다양합니다.
            </Typography>
          </Box>
        </Stack>

        <Divider></Divider>

        {/* Prime 인기 비결 ‘일관성’ */}
        <Stack spacing={1.5}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold140" : "xlBold100"] })}>
            <Box component="span" sx={theme => ({ color: theme.palette.brand.primary })}>
              Prime 인기 비결 &apos;일관성&apos;
            </Box>
          </Typography>
          <Box
            sx={{
              bgcolor: "hsla(0,0%,0%,0.04)",
              borderRadius: "8px",
              p: "10px 20px",
              lineHeight: 1.6
            }}
          >
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular140" : "defaultRegular140"] })}>
              • 일주일에 몇 번 Prime을 올릴지 정하세요. 긴 글, 짧은 글 중요하지 않아요. 일관성이 중요합니다.
              <br />
              • 분석에 따르면 일관성이 일주일에 1회 이상 게시물을 올릴 경우,
              {isMobile ? "" : <><br /> &nbsp;&nbsp;</>}구독자의 인기를 얻을 가능성이 높습니다.
            </Typography>
          </Box>
        </Stack>

        <Divider></Divider>

        {/* 유의사항 */}
        <Stack spacing={1.5}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold140" : "xlBold100"] })}>
            <Box component="span">Prime &apos;유의사항&apos;</Box>
          </Typography>
          <Box
            sx={{
              bgcolor: "hsla(0,0%,0%,0.04)",
              borderRadius: "8px",
              p: "10px 20px",
              lineHeight: 1.6
            }}
          >
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular140" : "defaultRegular140"] })}>
              많은 구독자가 Prime을 공유하고 저장합니다.
              <br />
              신뢰와 책임이 중합니다. 다음 내용을 지켜주세요.
              <br />
              <br />
              • 타인의 글, 사진, 영상 등을 허락 없이 복사, 인용하지 마세요.
              <br />
              • 허위 정보와 욕설, 혐오, 차별 등 과도하게 자극적인 표현은 피해주세요.
              <br />
              • 외부 유도 광고, 스팸, 불법 정보 등을 게재하면 안됩니다.
              <br />• 유사투자자문업 신고를 하지 않고 투자 관련 콘텐츠를 제공할 경우도 제재를 받을 수 있습니다.
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
}
