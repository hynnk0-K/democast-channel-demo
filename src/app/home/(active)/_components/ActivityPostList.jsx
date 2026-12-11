"use client";

import Image from "next/image";

import { Box, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import parse, { domToReact } from "html-react-parser";

import useHomeStore from "@/store/homeStore";

import { timeAgo } from "@/utils/date";
import { extractText } from "@/utils/parseHtml";

export default function ActivityPostList({ item }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const openPostModal = useHomeStore(state => state.openPostModal);
  const textOnly = extractText(item?.content);

  const parsedContent = parse(textOnly, {
    replace(domNode) {
      if (domNode.type === "tag") {
        if (domNode.name === "br") return <br />;
        return (
          <span
            style={{
              display: "inline",
              margin: 0,
              padding: 0,
              fontSize: "12px",
              fontWeight: 400,
              lineHeight: 1,
              color: theme.palette.etc.text8,
              whiteSpace: "normal"
            }}
          >
            {domToReact(domNode.children)}
          </span>
        );
      }
    }
  });

  return (
    <Box
      sx={{
        cursor: "pointer",
        padding: isMobile ? "16px 8px" : "20px 40px",
        boxSizing: "border-box",
        gap: "12px",
        display: "flex",
        alignItems: "flex-start",
        "&:hover": {
          backgroundColor: theme.palette.gray.G12
        }
      }}
      onClick={() => openPostModal(`/post/${item.postId}`)}
    >
      <Box sx={{ width: "40px", height: "40px", position: "relative", borderRadius: "100%", overflow: "hidden", flexShrink: 0 }}>
        <Image
          src={`${item.channelImg ? item.channelImg : "/img-channel-default.png"}`}
          alt="채널 프로필 이미지"
          fill
          style={{ objectFit: "cover" }}
        />
      </Box>
      <Stack sx={{ gap: "4px", ...theme.layouts.flexColumn, flexGrow: 1 }}>
        <Typography className="text-max-1line" sx={{ ...theme.typography.variable.smMedium100 }}>
          {item?.title}
        </Typography>
        <Box
          className="post-list-item text-max-1line"
          sx={{
            fontSize: "12px !important",
            fontWeight: "400 !important",
            lineHeight: `1 !important`,
            color: theme.palette.etc.text8,
            flexGrow: 1,
            "& *": {
              fontSize: "12px !important"
            }
          }}
        >
          {parsedContent}
        </Box>

        <Typography sx={{ ...theme.typography.variable.xsRegular100, color: theme.palette.etc.text8 }}>
          {timeAgo(item?.postCreateAt)}
        </Typography>
      </Stack>
    </Box>
  );
}
