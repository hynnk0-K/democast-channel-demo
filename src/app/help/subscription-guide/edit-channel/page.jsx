"use client";

import { Box, Stack, Typography } from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";


export default function EditChannel() {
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
            채널 편집, 사용자 정의하는 팁
          </Typography>

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "defaultRegular140"], color: theme.palette.etc.text8 })}>
            2025. 01. 01
          </Typography>
        </Stack>

        <Stack sx={{ gap: "30px" }}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold100" : "xlBold100"] })}>채널 편집, 어떻게 하면 좋을까요?</Typography>
          <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultMedium150"] })}>
            <b>채널 편집은 내 채널을 소개하는 첫인상이에요.</b>
            <span>채널의 이미지, 이름, 소개글, 그리고 운영자의 활동 이력과 경력을 꾸미는 공간이죠.</span>
            <b>• 필명은 한 번 정하면 바꿀 수 없어요.</b>
            <span>
              • 하지만 <b>채널명</b>은 언제든 자유롭게 변경 가능하고, 핸들 주소(@아이디)는 수정할 수 없어요.
            </span>
          </Stack>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultMedium150"] })}>
            채널 소개는 독자에게 “어떤 채널인지”를 한눈에 보여주는 공간이니, 짧고 명확하게 매력을 담아보세요. 또한{" "}
            <b>활동 이력</b>이 풍부할수록 신뢰도도 함께 올라가요.
          </Typography>
          <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultMedium150"] })}>
            <span>
              마지막으로, <b>채널 이미지도 정말 중요해요.</b>
            </span>
            <span>채널의 주제에 맞는 고유한 스타일이나 톤을 설정해 일관성 있는 콘텐츠를 제공하는 것이 중요합니다.</span>
          </Stack>
          <Stack sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultMedium150"] })}>
            <span>
              또한, 프로필 사진이나 배너 이미지를 주기적으로 업데이트하면 방문자에게 항상 신선한 느낌을 줄 수 있고, 어떤 이미지를
              쓰느냐에 따라 채널 브랜딩이 더 또렷해질 수 있어요.
            </span>
            <b>잘 고른 이미지는 글을 돋보이게 하고, 기억에도 오래 남거든요!</b>
          </Stack>
        </Stack>
        <Stack sx={{ gap: "30px" }}>
          <Stack sx={theme => ({ ...theme.typography.variable.defaultMedium150, color: "#FF0000", pt: isMobile ? '10px' : '0px' })}>
            <b>이미지는 아래 사이즈를 권장합니다.</b>
            <div style={{ display: "flex", gap: "4px", paddingLeft: "4px" }}>
              <b>•</b>
              <span>채널 배너 사진: 최소 720 x 350픽셀</span>
            </div>
            <div style={{ display: "flex", gap: "4px", paddingLeft: "4px" }}>
              <b>•</b>
              <span>
                모바일/PC 미리보기 이미지: 최소 1,456 x 1,048픽셀을 권장하지만 최소 420 x 300픽셀이 권장됩니다. 14:10은 미리보기
                이미지의 가로 세로 비율입니다.
              </span>
            </div>
          </Stack>
        </Stack>

        <div>
          <img
            src="/img-editChannel1.png"
            alt="데모캐스트 게시물형식 이미지1"
            style={{ maxWidth: "100%", height: "auto", display: "block" }}
          />
        </div>
      </Stack>
    </Stack>
  );
}
