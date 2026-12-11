"use client";

import { Box, Stack, Typography } from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";


export default function DemoCastPostFormat() {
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
                : { fontSize: "2rem", fontWeight: 700, lineHeight: 1.3 }
            }
          >
            데모캐스트의 게시물 형식
          </Typography>

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "defaultRegular140"], color: theme.palette.etc.text8 })}>
            2025. 01. 01
          </Typography>
        </Stack>

        <Stack
          sx={theme => ({
            width: "100%",
            maxWidth: "720px",
            gap: "40px"
          })}
        >
          <Stack sx={{ width: "100%", maxWidth: "720px", gap: "30px" }}>
            <Box sx={{ display: "flex", gap: "4px" }}>
              <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>1.</Typography>
              <Stack sx={{ gap: isMobile ? 0 : "4px" }}>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smBold150" : "defaultBold140"] })}>어디서 글을 쓸 수 있나요?</Typography>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
                  데모캐스트에서는 왼쪽 메뉴에 있는 주황색 ‘글쓰기’ 아이콘을 클릭하면 바로 글을 쓸 수 있어요. 텍스트뿐만 아니라 영상
                  콘텐츠도 게시할 수 있습니다.
                </Typography>
              </Stack>
            </Box>

            <Stack sx={{ gap: isMobile ? 0 : "4px" }}>
              <Box sx={{ display: "flex", gap: "4px" }}>
                <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>2.</Typography>
                <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>
                  게시글은 무료와 유료, 이렇게 두 가지예요.
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular100"] })}>•</Typography>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular100"] })}>
                  무료 채널 운영자는 280자까지만 작성할 수 있어요. 짧고 임팩트 있게 전하고 싶은 말이 있을 때 좋아요.
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular100"] })}>•</Typography>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular100"] })}>
                  유료 채널 운영자는 글자 수 제한 없이, 길고 깊이 있는 글도 자유롭게 쓸 수 있어요.
                </Typography>
              </Box>
            </Stack>

            <Stack sx={{ gap: isMobile ? 0 : "4px" }}>
              <Box sx={{ display: "flex", gap: "4px" }}>
                <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>3.</Typography>
                <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>
                  채널과 카테고리는 어떻게 선택하나요?
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular100"] })}>•</Typography>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular100"] })}>
                  여러 개의 유료 채널을 운영하는 분들은 글을 쓸 때 채널을 직접 선택할 수 있어요.
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular100"] })}>•</Typography>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular100"] })}>
                  카테고리는 자유롭게 고를 수 있어서, 콘텐츠 주제에 맞게 다양하게 활용할 수 있죠.
                </Typography>
              </Box>
            </Stack>

            <Box sx={{ display: "flex", gap: "4px" }}>
              <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>4.</Typography>
              <Stack sx={{ gap: isMobile ? 0 : "4px" }}>
                <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>영상은 어떻게 올리나요?</Typography>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
                  직접 영상을 업로드할 수는 없지만, 유튜브나 Vimeo 링크처럼 외부 영상 URL을 붙여서 영상 콘텐츠를 소개할 수 있어요.
                </Typography>
              </Stack>
            </Box>
            <Box sx={{ display: "flex", gap: "4px" }}>
              <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>5.</Typography>
              <Stack sx={{ gap: isMobile ? 0 : "4px" }}>
                <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>
                  글을 다 썼다면, 미리보기로 한 번 확인해보세요.
                </Typography>
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
                  문장이 자연스러운지, 전달하고 싶은 내용이 잘 담겼는지 점검할 수 있어요.
                  <br />
                  준비가 끝났다면, 마지막으로 ‘업로드’ 버튼을 눌러주세요. 그 순간, 당신의 이야기가 세상에 공개됩니다! 😊
                </Typography>
              </Stack>
            </Box>
          </Stack>

          <Box
            sx={theme => ({
              padding: "40px 0",
              borderTop: theme.presets.createBorder(),
              borderBottom: theme.presets.createBorder()
            })}
          >
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold140" : "lgMedium180"] })}>[새글쓰기 기능 알아보기]</Typography>
            <div style={{ marginBottom: "20px" }}>
              <img
                src="/img-democastPostFormat1.png"
                alt="데모캐스트 게시물형식 이미지1"
                style={{ maxWidth: "100%", height: "auto", display: "block" }}
              />
            </div>
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsBold150" : "lgBold140"] })}>
              일반채널은 최대 280자까지만 작성 가능하며, 유료채널은 글자 수 제한 없이 영상 및 텍스트 게시글을 제한없이 자유롭게
              작성이 가능합니다.
            </Typography>
            <Stack spacing={isMobile ? 1.5 : 0} sx={{ marginTop: isMobile ? "20px" : "30px" }}>
              <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular150" : "defaultRegular140"] })}>
                <b>① 채널 선택:</b> 복수 채널 운영 시, 원하는 채널을 선택해 게시글을 개별적으로 등록할 수 있습니다.
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular150" : "defaultRegular140"] })}>
                <b>② 카테고리 분류:</b>증시, 기업, 전략, ETF·채권·외환, 해외, 상식, 뉴스, 금융취업, 기타 등 다양한 주제 중에서
                적합한 카테고리를 지정할 수 있습니다.
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular150" : "defaultRegular140"] })}>
                <b>③ 열람 권한 설정:</b>일반 채널과 유료 채널에 따라 회원 등급별 열람 범위를 세분화하여 관리할 수 있습니다.
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular150" : "defaultRegular140"] })}>
                <b style={{ margin: "0 12px" }}>•</b>일반 채널 : 회원 및 비회원 대상 열람 권한을 구분하여 게시할 수 있습니다.
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular150" : "defaultRegular140"] })}>
                <b style={{ margin: "0 12px" }}>•</b>유료 채널 : 유료회원, 무료회원, 일반회원, 비회원 등 회원 등급별로 열람 권한을
                세밀하게 설정하여 게시할 수 있습니다.
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular150" : "defaultRegular140"] })}>
                <b>④ 공개 여부 설정: </b>게시글 등록 시 공개 또는 비공개를 선택해 콘텐츠 접근 범위를 유연하게 조정할 수 있습니다.
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular150" : "defaultRegular140"] })}>
                <b>⑤ 미리보기/업로드 : </b>모바일/PC 버전을 미리보기하여 게시글을 볼 수 있습니다.
              </Typography>
            </Stack>

            <div style={{ marginTop: "30px" }}>
              <img
                src="/img-democastPostFormat2.png"
                alt="데모캐스트 게시물형식 이미지2"
                style={{ maxWidth: "100%", height: "auto", display: "block" }}
              />
            </div>

            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
              <b>⑥ 설정 :</b> 게시물 작성 시 댓글사용 여부를 설정할 수 있습니다.
            </Typography>
          </Box>

          {isMobile ? (
            <Box
              sx={theme => ({
                bgcolor: "#FFF3ED",
                border: `1px solid ${theme.palette.brand.primary}`,
                borderRadius: "10px",
                p: "10px"
              })}
            >
              <Typography
                sx={theme => ({
                  ...theme.typography.variable.smRegular150,
                  whiteSpace: "pre-line"
                })}
              >
                <Box component="span" sx={{ fontWeight: 700 }}>
                  ✨ 당신의 글에는 분명 누군가에게 닿을 가치가 있습니다.
                </Box>
                {"\n"}지금은 짧은 글로 시작하더라도,
                {"\n"}차곡차곡 쌓아올린 콘텐츠는 어느새{" "}
                <Box component="span" sx={{ fontWeight: 700 }}>
                  유료 구독으로 이어지는 믿음과 신뢰
                </Box>
                가 되어줄 거예요.
                {"\n"}
                <Box component="span" sx={{ fontWeight: 700 }}>
                  DEMOCAST과 함께, 당신만의 콘텐츠 세계를 더 넓고 깊게 만들어보세요.
                </Box>
              </Typography>
            </Box>
          ) : (
            <Stack>
              <Typography sx={theme => ({ ...theme.typography.variable.lgBold140 })}>
                ✨ 당신의 글에는 분명 누군가에게 닿을 가치가 있습니다.
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.variable.lgRegular140 })}>
                지금은 짧은 글로 시작하더라도, 차곡차곡 쌓아올린 콘텐츠는 어느새 <b>유료 구독으로 이어지는 믿음과 신뢰</b>가 되어줄
                거예요.
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.variable.lgBold140 })}>
                DEMOCAST과 함께, 당신만의 콘텐츠 세계를 더 넓고 깊게 만들어보세요.
              </Typography>
            </Stack>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
}
