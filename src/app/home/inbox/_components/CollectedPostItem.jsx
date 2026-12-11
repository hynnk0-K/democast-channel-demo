"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import parse, { domToReact } from "html-react-parser";
import { EllipsisVertical } from "lucide-react";
import { useSession } from "next-auth/react";

import useHomeStore from "@/store/homeStore";

import { formatRaw } from "@/utils/date";

import CardMenuPopper from "./CardMenuPopper";

export default function CollectedPostItem({ item, isMedia, isMyPost, isSaved, refetch, isFirst = false }) {
  const theme = useTheme();
  const anchorRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [parsedContent, setParsedContent] = useState(null);
  const openPostModal = useHomeStore(state => state.openPostModal);
  const { data: session } = useSession();
  const isMobile = useIsMobile();

  const convertStyleStringToObject = styleStr =>
    Object.fromEntries(
      styleStr
        .split(";")
        .filter(Boolean)
        .map(s => {
          const [key, value] = s.split(":");
          const camelKey = key.trim().replace(/-([a-z])/g, (_, char) => char.toUpperCase());
          return [camelKey, value.trim()];
        })
    );

  useEffect(() => {
    if (!item?.content || isMedia) return;

    const result = parse(item.content, {
      replace: domNode => {
        if (domNode.type !== "tag") return;

        const { name, attribs = {}, children } = domNode;

        if (name === "img" || name === "figure" || (name === "div" && (attribs.class || "").includes("se-image-container"))) {
          return <></>;
        }

        if (children?.length) {
          const { class: className, style, ...rest } = attribs;

          return (
            <div {...rest} className={className} style={style ? convertStyleStringToObject(style) : undefined}>
              {domToReact(
                children.filter(
                  child =>
                    !(
                      child.name === "img" ||
                      child.name === "figure" ||
                      (child.attribs?.class || "").includes("se-image-container")
                    )
                ),
                { replace: () => {} }
              )}
            </div>
          );
        }

        return undefined;
      }
    });

    setParsedContent(result);
  }, [item?.content, isMedia]);

  return (
    <Stack
      sx={{
        width: "100%",
        minHeight: isMobile ? 0 : "180px",
        cursor: "pointer",
        gap: isMobile ? "14px" : "20px",
        paddingBottom: isMobile ? "18px" : "30px",
        paddingTop: isMobile ? (isFirst ? "10px" : "18px") : undefined,
        borderBottom: theme.presets.createBorder()
      }}
      onClick={() => {
        if (menuOpen) return;
        openPostModal(`/mypost/{myPostId}`, {
          params: { myPostId: item.myPostId },
          headers: { Authorization: `Bearer ${session?.user?.accessToken}` }
        });
      }}
    >
      <Stack sx={{ flexGrow: 1 }}>
        <Box
          sx={{ display: "flex", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", gap: "30px" }}
        >
          <Typography
            className={`${isMobile ? "text-max-2line" : "text-max-1line"}`}
            sx={{ ...theme.typography.variable.defaultBold180, maxHeight: "52px" }}
          >
            {item.title}
          </Typography>

          <Button
            variant="text"
            ref={anchorRef}
            sx={{ minWidth: "auto", flexShrink: 0 }}
            onClick={e => {
              e.stopPropagation();
              setMenuOpen(prev => !prev);
            }}
          >
            <EllipsisVertical size={16} strokeWidth={1.5} color={theme.palette.etc.text9} />
          </Button>
          <CardMenuPopper
            anchorEl={anchorRef.current}
            open={menuOpen}
            onClose={() => {
              setMenuOpen(false);
            }}
            placement="bottom-start"
            cardData={item}
            isMyPost={isMyPost}
            isSaved={isSaved}
            refetch={refetch}
          />
        </Box>

        <Box
          sx={{
            ...theme.layouts.flexContainerBetween,
            gap: isMobile ? "10px" : "30px",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "flex-start" : "center"
          }}
        >
          {!isMedia && (
            <Box className="post-list-item text-max-3line" sx={{ ...theme.typography.variable.defaultRegular180 }}>
              {parsedContent}
            </Box>
          )}

          {item.path && (
            <Box
              sx={{
                width: isMobile ? "100%" : "160px",
                height: isMobile ? "196px" : "80px",
                aspectRatio: isMobile ? "16/9" : undefined,
                overflow: "hidden",
                borderRadius: "8px",
                flexShrink: 0,
                position: "relative",
                marginLeft: "auto"
              }}
            >
              <Image src={item.path} alt="게시물 썸네일" fill priority />
            </Box>
          )}
        </Box>
      </Stack>

      <Box sx={{ ...theme.layouts.flexContainerStart, gap: "10px" }}>
        <Typography
          className="text-max-1line"
          sx={{
            ...theme.typography.variable.smMedium100,
            ...(isMobile && {
              ...theme.typography.variable.fix13Medium100
            })
          }}
        >
          {item.channelName ? `${item.channelName}, ${item.displayName}` : item.displayName}
        </Typography>
        {item.userGrade === 2 && <Image src="/icon-premium-badge.svg" alt="유로회원 아이콘" width={14} height={14} />}
        <Typography
          sx={{
            flexShrink: 0,
            ...theme.typography.variable.smRegular100,
            color: theme.palette.etc.text9,
            ...(isMobile && {
              ...theme.typography.variable.xsRegular100
            })
          }}
        >
          {formatRaw(item.createAt)}
        </Typography>
      </Box>
    </Stack>
  );
}
