"use client";

import { Box, Stack, Typography } from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";


export default function PaidSubscription() {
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
      <Stack sx={{ width: "100%", maxWidth: "720px", gap: "30px" }}>
        {/* 상단 제목 */}
        <Stack
          sx={theme => ({
            px: 0,
            gap: 0.5,
            paddingBottom: "30px",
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
                : { ...theme.typography.variable.xxxxlBold140 }
            }
          >
            유료 구독 늘리기
          </Typography>

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "defaultRegular140"], color: theme.palette.etc.text8 })}>
            2025. 01. 01
          </Typography>
        </Stack>

        <Stack sx={{ gap: "40px" }}>
          <Stack sx={{ gap: "20px" }}>
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold100" : "xlBold100"] })}>
              유료 구독, 서두르지 않아도 괜찮아요
            </Typography>
            <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
              <span>모든 작가가 첫 게시글에서 대성공을 거두는 건 아니에요.</span>
              <span>꾸준히 글을 올리고, 독자와의 신뢰를 쌓아가며 채널을 성장시키는 것부터 시작해보세요.</span>
              <span>DEMOCAST에서도 유료 구독은 &apos;기술&apos;이 아니라 &apos;과정&apos;이에요.</span>
              <span> 단단한 콘텐츠를 쌓는 작가일수록, 결국 더 오래 사랑받게 됩니다.</span>
            </Stack>
          </Stack>

          <Stack sx={{ gap: "20px" }}>
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold100" : "xlBold100"] })}>전환율의 기준이 궁금하다면?</Typography>
            <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
              <span>아직 전환율이 낮더라도 괜찮아요.</span>
              <span>콘텐츠의 방향성을 다듬어가기 위해서는, 독자의 반응을 관찰하며 섬세하게 조율하는 과정이 필요합니다.</span>
            </Stack>
            <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
              <span>예를 들어 이런 시도를 해볼 수 있어요:</span>
              <div style={{ display: "flex", gap: "8px", paddingLeft: "4px" }}>
                <b>•</b>
                <span>유료 구독자 전용 콘텐츠를 미리 소개하기</span>
              </div>
              <div style={{ display: "flex", gap: "8px", paddingLeft: "4px" }}>
                <b>•</b>
                <span>댓글이나 Q&A로 소통 열기</span>
              </div>
              <div style={{ display: "flex", gap: "8px", paddingLeft: "4px" }}>
                <b>•</b>
                <span>“이 글이 좋았다면 유료 구독으로 다음 편을 만나보세요”처럼 자연스럽게 유도하기</span>
              </div>
            </Stack>
          </Stack>

          <Stack sx={{ gap: "20px" }}>
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold100" : "xlBold100"] })}>왜 전환이 잘 안될까? 체크리스트</Typography>
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smBold150" : "defaultBold150"] })}>
              유료 전환이 더디게 느껴질 땐, 아래 항목들을 점검해보세요.
            </Typography>
            <Stack sx={{ gap: "4px" }}>
              <Box
                sx={theme => ({
                  display: "flex",
                  gap: "4px",
                  alignItems: "flex-start",
                  ...theme.typography.variable.defaultBold150
                })}
              >
                <b>1. </b>
                <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
                  <b>내 콘텐츠는 유료로 볼 만한 &apos;이유&apos;가 있을까?</b>
                  <span>단순한 정보 제공이 아니라, 해석과 관점이 담겨 있나요?</span>
                </Stack>
              </Box>
              <Box
                sx={theme => ({
                  display: "flex",
                  gap: "4px",
                  alignItems: "flex-start",
                  ...theme.typography.variable[isMobile ? "smBold150" : "defaultBold150"]
                })}
              >
                <b>2. </b>
                <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
                  <b>구독자에게 어떤 혜택이 있는지 명확한가요?</b>
                  <span>‘유료 구독하면 뭐가 달라져요?’라는 질문에 바로 답할 수 있나요?</span>
                </Stack>
              </Box>
              <Box
                sx={theme => ({
                  display: "flex",
                  gap: "4px",
                  alignItems: "flex-start",
                  ...theme.typography.variable[isMobile ? "smBold150" : "defaultBold150"]
                })}
              >
                <b>3. </b>
                <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
                  <b>기존 독자와 얼마나 자주 소통하고 있나요?</b>
                  <span>댓글, 레터, 소소한 피드백 요청도 관계를 쌓는 중요한 과정이에요.</span>
                </Stack>
              </Box>
            </Stack>
          </Stack>

          <Stack sx={{ gap: "20px" }}>
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold100" : "xlBold100"] })}>결국 중요한 건 ‘꾸준함’입니다.</Typography>
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"] })}>
              가장 빠른 성공은 지속적인 시도와 성실한 축적에서 시작됩니다.
            </Typography>
            <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"] })}>
              <span>처음엔 반응이 적을 수도 있어요.</span>
              <span>하지만 정제된 정보, 명확한 시각, 그리고 일관된 목소리로 꾸준히 콘텐츠를 쌓아간다면,</span>
              <span>
                결국 독자들은 <b>&apos;검증된 신뢰&apos;</b>로 그 채널을 기억하게 됩니다.
              </span>
            </Stack>
            <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"] })}>
              <span>
                데모캐스트은 단순히 글을 쓰는 공간이 아니라, <b>전문성과 진정성으로 독자에게 신뢰를 전달하는 플랫폼</b>입니다.
              </span>
              <span>지속 가능하고 깊이 있는 콘텐츠 채널,</span>
              <b>그 시작은 지금 여러분이 올릴 다음 한 편의 글에서 시작됩니다.</b>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
