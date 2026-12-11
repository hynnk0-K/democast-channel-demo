"use client";

import { useMemo } from "react";

import Image from "next/image";

import { Box, Stack, Typography } from "@mui/material";

import { LatestVideoCard } from "@/app/home/dashboard/_components";
import useIsMobile from "@/hooks/useIsMobile";

function extractImageSrcFromHtml(html) {
  if (!html) return null;
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match?.[1] || null;
}

export default function RecentVideoList({ latest, onOpenPost }) {
  const isMobile = useIsMobile();

  const thumb = useMemo(() => {
    const isVideo = latest?.type === "동영상" || latest?.mediaYn === "Y";

    const fallbackIcon = isVideo ? "/icon-dashboard-video-black.svg" : "/icon-dashboard-text-black.svg";

    const extractedSrc = extractImageSrcFromHtml(latest?.content);

    if (extractedSrc) {
      return (
        <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
          <Image src={extractedSrc} alt="thumbnail" fill sizes="(max-width: 600px) 100vw, 400px" style={{ objectFit: "cover" }} />
        </Box>
      );
    }
    return (
      <Box
        sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Image src={fallbackIcon} alt="icon-dashboard-type" width={24} height={24} style={{ objectFit: "contain" }} />
      </Box>
    );
  }, [latest]);

  const dateStr = useMemo(() => {
    if (!latest?.createAt) return "-";
    try {
      return new Date(latest.createAt).toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      });
    } catch {
      return "-";
    }
  }, [latest]);

  return (
    <Stack spacing={isMobile ? "12px" : "10px"}>
      <Stack direction={"row"} justifyContent={"space-between"}>
        <Typography
          sx={theme => ({
            fontSize: "1.25rem",
            fontWeight: 700,
            lineHeight: "140%",
            color: theme.palette.etc.textBlack
          })}
        >
          최신 게시물
        </Typography>
      </Stack>

      {!latest ? (
        <Box
          sx={theme => ({
            ...theme.typography.variable.smRegular100,
            border: `1px solid ${theme.palette.border.line3}`,
            borderRadius: "10px",
            p: isMobile ? 2 : 3,
            textAlign: "left",
            color: "gray"
          })}
        >
          최신 게시물이 없습니다.
        </Box>
      ) : (
        <LatestVideoCard
          thumbnail={thumb}
          title={latest.title}
          date={dateStr}
          views={latest.view ?? 0}
          like={latest.like ?? 0}
          commentCount={latest.commentCount ?? 0}
          onClick={() => onOpenPost && onOpenPost(latest.postId)}
        />
      )}
    </Stack>
  );
}
