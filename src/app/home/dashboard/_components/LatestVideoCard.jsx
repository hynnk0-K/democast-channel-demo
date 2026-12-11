"use client";

import Image from "next/image";

import { Box, Divider, Stack, Typography } from "@mui/material";

import { CommonButton } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";

export default function LatestVideoCard({ thumbnail, title, date, views, like, commentCount, onClick }) {
  const isMobile = useIsMobile();

  return (
    <Stack
      direction={isMobile ? "column" : "row"}
      spacing={isMobile ? "16px" : "20px"}
      sx={theme => ({
        border: `1px solid ${theme.palette.border.line3}`,
        borderRadius: "10px",
        p: isMobile ? "20px" : "40px",
        width: "100%"
        // flexWrap: { xs: "wrap", sm: "nowrap" }
      })}
    >
      {/* 썸네일 */}
      <Box
        onClick={onClick}
        role="button"
        aria-label="최신 게시물 보기"
        sx={theme => ({
          width: isMobile ? "100%" : "392px",
          height: isMobile ? "auto" : "225px",
          aspectRatio: isMobile ? "16/9" : "auto",
          borderRadius: "6px",
          overflow: "hidden",
          position: "relative",
          flexShrink: 0,
          bgcolor: theme.palette.gray.G12,
          cursor: "pointer"
        })}
      >
        {thumbnail}
        {/* <Image src={thumbnail} alt="thumbnail" fill style={{ objectFit: "cover" }} /> */}
      </Box>

      {/* 정보 영역 */}
      <Stack justifyContent={isMobile ? "flex-start" : "space-evenly"} flexGrow={1} spacing={isMobile ? "30px" : "20px"}>
        <Stack spacing={isMobile ? "6px" : "10px"} onClick={onClick} sx={{ cursor: "pointer" }}>
          <Typography
            sx={theme => ({
              fontSize: "1rem",
              fontWeight: 700,
              color: theme.palette.etc.text5,
              lineHeight: "140%"
            })}
          >
            {title}
          </Typography>
          <Typography
            sx={theme => ({
              fontSize: "0.875rem",
              fontWeight: 400,
              lineHeight: "120%",
              color: theme.palette.etc.text9
            })}
          >
            {date}
          </Typography>
        </Stack>
        <Divider sx={theme => ({ my: 1, borderColor: theme.palette.border.line3 })} />
        <Stack direction="row" spacing="40px" sx={theme => ({ color: theme.palette.etc.textBlack })}>
          <Stack spacing="4px" flex={1}>
            <Typography sx={{ fontSize: "0.75rem" }}>조회수</Typography>
            <Typography sx={{ fontSize: "1.25rem", fontWeight: 700 }}>{views || "-"}</Typography>
          </Stack>
          <Stack spacing="4px" flex={1}>
            <Typography sx={{ fontSize: "0.75rem" }}>좋아요 수</Typography>
            <Typography sx={{ fontSize: "1.25rem", fontWeight: 700 }}>{like || "-"}</Typography>
          </Stack>
          <Stack spacing="4px" flex={1}>
            <Typography sx={{ fontSize: "0.75rem" }}>댓글 수</Typography>
            <Typography sx={{ fontSize: "1.25rem", fontWeight: 700 }}>{commentCount || "-"}</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
