"use client";

import Image from "next/image";

import { Box, Divider, Stack, Typography } from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";


export default function PostGuidePage() {
  const isMobile = useIsMobile();

  return (
    <Stack sx={{ py: isMobile ? 0 : "40px", alignItems: "center" }}>

      {/* 본문 컨테이너 */}
      <Stack
        sx={{
          width: "100%",
          maxWidth: "720px",
          gap: 0.5
        }}
      >
        {/* 상단 경로 */}
        <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "smRegular140"], color: theme.palette.etc.text8 })}>
          DEMOCAST 소개 &gt; 콘텐츠 발행
        </Typography>

        {/* 제목 */}
        <Typography
          sx={theme =>
            isMobile
              ? { fontSize: "16px", fontWeight: 800, lineHeight: "140%" }
              : { fontSize: "2rem", fontWeight: 700, lineHeight: 1.3 }
          }
        >
          콘텐츠 발행 게시하는 방법
        </Typography>

        {/* 날짜 */}
        <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "xsRegular140" : "defaultRegular140"], color: theme.palette.etc.text8 })}>
          2025. 01. 01
        </Typography>

        <Divider sx={{ mt: isMobile ? "30px" : "18px", mb: isMobile ? "30px" : "40px" }}></Divider>

        {/* 본문 1 */}
        <Stack spacing={isMobile ? "20px" : 2}>
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smBold100" : "xlBold100"] })}>글 한 편으로 시작하는 창작자의 여정</Typography>

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "lgRegular140"] })}>
            글쓰기의 시작은 메뉴의 주황색 &apos;+&apos;버튼을 클릭하거나 채널 홈에서 새 게시물 쓰기를 누르면,
            <br />
            글쓰기 창이 열리고, 바로 창작이 시작됩니다.
            <br />
            <br />
            어떤 이야기를 쓸지는 전적으로 당신의 몫이에요.
            <br />
            텍스트, 링크, 이미지까지 자유롭게 넣을 수 있지만
            <br />
            <b>일반채널운영자</b>는 레터 버튼만 활성화 되고 280자까지만 작성 가능하고, 클래스 버튼은 비활성화
            {isMobile ? "" :  <br />}
            가됩니다.
            <br />
            {isMobile ? <br /> : ""}
            <b>유료채널운영자</b>는 클래스 버튼으로 바뀌며, 글자 수 제한 없이 자유롭게 글을 시작할 수 있어요
            <br />
            카테고리 선택은 자유롭게, 다채널 운영자는 <b>채널별 게시물 지정</b>도 가능합니다.
          </Typography>

          {isMobile ? <Divider /> : <br />}
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smBold100" : "lgBold100"] })}>유료채널 게시글 쓰기 예시예요!</Typography>

          {/* 이미지 1 */}
          <Box sx={{ width: "100%", maxWidth: "720px", mx: "auto" }}>
            <Image
              src="/img-postGuide1.svg"
              alt="post-guide-1"
              width={720}
              height={400}
              style={{ width: "100%", height: "auto" }}
            />
          </Box>
        </Stack>

        <br />
        {/* 본문 2 */}
        <Stack spacing={isMobile ? "20px" : 2}>
          {isMobile ? (
            <>
              <Typography
                sx={theme => ({
                  ...theme.typography.variable.smBold150
                })}
              >
                데모캐스트 게시물 작성 & 발행 가이드
              </Typography>

              <Stack sx={{ gap: "20px" }}>
                <Box sx={{ display: "flex", gap: "8px" }}>
                  <Typography sx={theme => ({ ...theme.typography.variable.smRegular150 })}>•</Typography>
                  <Typography sx={theme => ({ ...theme.typography.variable.smRegular150 })}>
                    데모캐스트에서는 유료 채널 운영자라면 여러 채널 중 원하는 채널을 직접 선택해 게시물을 올릴 수 있어요.
                    <br />
                    또한, 콘텐츠의 성격에 따라 자유롭게 카테고리도 지정할 수 있습니다.
                    <br />
                    클래스 기능이 자동으로 활성화되며, 게시물의 <b>공개 또는 비공개 여부</b>도 간편하게 설정할 수 있어요.
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", gap: "8px" }}>
                  <Typography sx={theme => ({ ...theme.typography.variable.smRegular150 })}>•</Typography>
                  <Typography sx={theme => ({ ...theme.typography.variable.smRegular150 })}>
                    데모캐스트에서는 유료 채널 운영자라면 여러 채널 중 원하는 채널을 직접 선택해 게시물을 올릴 수 있어요.
                    <br />
                    또한, 콘텐츠의 성격에 따라 자유롭게 카테고리도 지정할 수 있습니다.
                    <br />
                    📌 게시물의 공개 또는 비공개 여부도 간편하게 설정할 수 있어요.
                  </Typography>
                </Box>
              </Stack>


              <Divider />
            </>
          ) : (
            <>
              <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>
                데모캐스트 게시물 작성 및 발행 가이드
              </Typography>

              <Typography sx={theme => ({ ...theme.typography.variable.defaultRegular140 })}>
                1. 데모캐스트에서는 유료 채널 운영자라면 여러 채널 중 원하는 채널을 직접 선택해 게시물을 올릴 수 있어요.
                <br />
                또한, 콘텐츠의 성격에 따라 자유롭게 카테고리도 지정할 수 있습니다.
                <br />
                클래스 기능이 자동으로 활성화되며, 게시물의 <b>공개 또는 비공개 여부</b>도 간편하게 설정할 수 있어요.
              </Typography>

              <br />
              <Typography sx={theme => ({ ...theme.typography.variable.defaultBold140 })}>
                데모캐스트 게시물 작성 및 발행 가이드
              </Typography>

              <Typography sx={theme => ({ ...theme.typography.variable.defaultRegular140 })}>
                1. 데모캐스트에서는 유료 채널 운영자라면 여러 채널 중 원하는 채널을 직접 선택해 게시물을 올릴 수 있어요.
                <br />
                또한, 콘텐츠의 성격에 따라 자유롭게 카테고리도 지정할 수 있습니다.
                <br />
                📌 게시물의 공개 또는 비공개 여부도 간편하게 설정할 수 있어요.
              </Typography>

              <br />
            </>

          )}

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smBold150" : "defaultBold140"] })}>콘텐츠 입력 구성</Typography>

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
            • <b>제목 영역:</b> 독자의 시선을 끌 수 있는 간결하고 명확한 제목을 적어보세요.
            <br />• <b>본문 내용:</b> 텍스트, 이미지, 링크 등 다양한 형식의 콘텐츠를 자유롭게 작성할 수 있어요.
            <br />• <b>미디어 게시물은 외부 영상 URL 링크로 업로드</b>됩니다.
            <br />
            (직접 영상 파일을 올리는 방식은 지원하지 않아요.)
            <br />• <b>이미지 첨부:</b> 시각적 임팩트를 주고 싶다면 이미지도 추가해보세요!
            <br />• <b>등록일</b>은 자동으로 현재 날짜가 입력됩니다
          </Typography>

          {isMobile? <Divider /> : <br />}

          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smBold150" : "defaultBold140"] })}>미리보기 & 발행</Typography>

          <Stack spacing={isMobile ? '10px' : 2}>
            <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular140"] })}>
              작성한 게시물은 발행전
              {isMobile ? "" : <br />}
              <b>모바일과 PC 미리보기</b>를 통해 실제 구독자 화면과 동일한 방식으로 확인할 수 있어요.
              <br />
              문장을 다듬거나 시각 구성을 체크하기에 아주 유용합니다.
            </Typography>

            {isMobile ? "" : <br />}
            {/* 이미지 2 */}
            <Box sx={{ width: "100%", maxWidth: "720px", mx: "auto" }}>
              <Image
                src="/img-postGuide2.svg"
                alt="post-guide-2"
                width={720}
                height={400}
                style={{ width: "100%", height: "auto" }}
              />
            </Box>
            <Typography textAlign={"center"} sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular140" : "defaultRegular140"]})}>
              {isMobile ? "<모바일 버전 미리보기 화면>" : "[모바일 버전 미리보기 화면]"}
            </Typography>

            {isMobile ? "" : <br />}
            {/* 이미지 3 */}
            <Box sx={{ width: "100%", maxWidth: "720px", mx: "auto" }}>
              <Image
                src="/img-postGuide3.svg"
                alt="post-guide-3"
                width={720}
                height={400}
                style={{ width: "100%", height: "auto" }}
              />
            </Box>
            <Typography textAlign={"center"} sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular140" : "defaultRegular140"] })}>
              {isMobile ? "<PC버전 미리보기 화면>" : "[PC버전 미리보기 화면]"}
            </Typography>
          </Stack>

          {isMobile ? "" : <br />}
          <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "lgRegularFixed22"], pt: isMobile ? '10px' : 0})}>
            <b>모든 내용이 완성되었다면 “업로드” 버튼을 클릭하면 게시물이 발행</b>됩니다.
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
}
