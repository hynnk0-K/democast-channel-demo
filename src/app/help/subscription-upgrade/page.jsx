"use client";

import Image from "next/image";

import { Box, Divider, Stack, Typography } from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";


export default function SubscriptionUpgrade() {
  const isMobile = useIsMobile();

  return (
    <Stack
      sx={{
        width: "100%",
        alignItems: "center",
        bgcolor: "#fff",
        py: isMobile ? 0 : "40px"
      }}
    >
      <Stack sx={{ width: "100%", maxWidth: "720px", gap: "30px" }}>
        {/* 상단 제목 */}
        <Stack
          sx={theme => ({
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
            유료화 바꾸기
          </Typography>

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "defaultRegular140"], color: theme.palette.etc.text8 })}>
            2025. 01. 01
          </Typography>
        </Stack>

        <Stack sx={{ gap: isMobile ? '30px' : "40px" }}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold100" : "xlBold100"], mt: isMobile ? 0 : "-20px" })}>
            구독자에게 직접 수익을 받아보세요.
          </Typography>

          <Box sx={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "center" : "flex-end", gap: isMobile ? "30px" : "60px" }}>
            <Stack>
              <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"] })}>
                <span>💡데모캐스트에서는</span>
                <b>좋은 콘텐츠가 곧 수익으로 연결되는 흐름을 만들 수 있어요.</b>
              </Stack>
              <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
                <div style={{ display: "flex", gap: "8px", paddingLeft: "4px" }}>
                  <b>•</b>
                  <Stack>
                    <span>글을 발행할 때, 복잡한 기술이나 설정은 몰라도 괜찮아요.</span>
                    <span>그저 꾸준히 정성껏 콘텐츠를 만들어보세요.</span>
                    <span>
                      <b>게시물 수, 구독자 수, 활동 기간</b> 일정 기준에 도달하면
                    </span>
                    <b>유료 구독 채널 전환을 신청할 수 있고, 심사를 통해 운영권한이 부여됩니다.</b>
                  </Stack>
                </div>
                <div style={{ display: "flex", gap: "8px", paddingLeft: "4px" }}>
                  <b>•</b>
                  <Stack>
                    <span>결제 시스템부터 구독자 관리까지,</span>
                    <span>복잡한 부분은 저희가 책임질게요.</span>
                    <span>
                      당신은 <b>콘텐츠에 집중하는</b> 일에만 에너지를 쏟으셔도 됩니다.
                    </span>
                  </Stack>
                </div>
              </Stack>
            </Stack>
            <Image src="/img-subscriptionUpgrade1.svg" alt="guide" width={isMobile ? 200 : 260} height={isMobile ? 124 : 164} style={{ maxWidth: "100%", height: "auto" }} />
          </Box>

          <Divider />

          <Box sx={{ display: "flex", flexDirection: isMobile ? "column-reverse" : "row", alignItems: "center", gap: isMobile ? 0 : "60px" }}>
            <Image src="/img-subscriptionUpgrad2.svg" alt="guide" width={isMobile ? 160 : 230} height={isMobile ? 114 : 273} style={{ maxWidth: "100%", height: "auto" }} />
            <Stack sx={{ gap: "20px" }}>
              <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold100" : "xlBold100"] })}>
                진짜 ‘독립 창작자’로서의 첫걸음
              </Typography>

              <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "lgRegular150"] })}>
                <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "lgRegular150"] })}>
                  <span>DEMOCAST은 단순한 글쓰기 플랫폼이 아니에요.</span>
                  <span>
                    <b>당신의 콘텐츠, 당신의 채널, 당신의 구독자</b> — 모든 것이 온전히 당신의 것입니다.
                  </span>
                </Stack>
                <div style={{ display: "flex", gap: "8px", paddingLeft: "4px" }}>
                  <b>•</b>
                  <span>콘텐츠에 대한 소유권은 100% 작가에게 있습니다.</span>
                </div>
                <div style={{ display: "flex", gap: "8px", paddingLeft: "4px" }}>
                  <b>•</b>
                  <Stack>
                    <span>구독자 명단 또한 직접 소유할 수 있어요.</span>
                    <span>관계를 스스로 만들어가고, 관리하고, 확장할 수 있다는 것 이것이 진짜 ‘독립 창작’이죠.</span>
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      수익 배분도 공정합니다.<b>발행 수익의 90%가 작가에게 직접 돌아갑니다.</b>
                    </span>
                  </Stack>
                </div>
              </Stack>
            </Stack>
          </Box>

          <Divider />

          <Stack sx={{ gap: "20px" }}>
            {isMobile && (
              <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>지금 이 순간, </Typography>
            )}
            <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"] })}>
              <span>단 한 편의 글이 당신의 콘텐츠 세계를 시작할 수 있습니다.</span>
              <b>신뢰할 수 있는 콘텐츠, 지속 가능한 수익 구조, 그리고 독립적인 창작의 흐름을 응원합니다.</b>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
