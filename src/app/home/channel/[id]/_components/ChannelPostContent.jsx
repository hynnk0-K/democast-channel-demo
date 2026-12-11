"use client";

import { useEffect, useMemo, useState } from "react";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import parse, { domToReact } from "html-react-parser";
import { MessageCircle } from "lucide-react";

import useHomeStore from "@/store/homeStore";

import { timeAgo } from "@/utils/date";

export default function ChannelPostContent({ postList = [], userInfo, handleLikeClick }) {
  const theme = useTheme();
  const pathname = usePathname();
  const openPostModal = useHomeStore(state => state.openPostModal);
  const router = useRouter();

  const [sortOrder, setSortOrder] = useState("desc");
  const [localPosts, setLocalPosts] = useState([]);

  const isMobile = useIsMobile();

  useEffect(() => {
    setLocalPosts(postList);
  }, [userInfo]);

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

  const parsePostContent = content => {
    if (!content) return null;

    return parse(content, {
      replace: domNode => {
        if (domNode.type !== "tag") return;

        const { name, attribs = {}, children } = domNode;

        if (
          name === "img" ||
          name === "figure" ||
          name === "video" ||
          name === "iframe" ||
          (name === "div" && (attribs.class || "").includes("se-image-container"))
        ) {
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
                      child.name === "video" ||
                      child.name === "iframe" ||
                      (child.attribs?.class || "").includes("se-image-container")
                    )
                )
              )}
            </div>
          );
        }

        return undefined;
      }
    });
  };

  const sortedPostList = useMemo(() => {
    return [...localPosts].sort((a, b) => {
      if (sortOrder === "desc") {
        return new Date(b.createAt).getTime() - new Date(a.createAt).getTime();
      } else {
        return new Date(a.createAt).getTime() - new Date(b.createAt).getTime();
      }
    });
  }, [localPosts, sortOrder]);

  const scrollToTop = () => {
    const el = document.getElementById("home-scroll-root");
    if (el) {
      el.scrollTo({ top: 0 });
    }
  };

  return (
    <Stack
      sx={{
        width: "100%",
        ...theme.layouts.flexColumnStart,
        gap: "30px"
      }}
    >
      <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "10px" }}>
        {[
          { label: "최신순", value: "desc" },
          { label: "과거순", value: "asc" }
        ].map(btn => (
          <Button
            key={btn.value}
            variant="text"
            onClick={() => setSortOrder(btn.value)}
            sx={{
              textTransform: "none",
              ...(sortOrder === btn.value ? theme.typography.variable.smMedium100 : theme.typography.variable.smRegular100),
              color: sortOrder !== btn.value ? theme.palette.etc.text8 : ""
            }}
          >
            {btn.label}
          </Button>
        ))}
      </Box>

      {sortedPostList.map(v => (
        <Box
          sx={{ cursor: "pointer", gap: "14px", display: "flex", width: "100%" }}
          key={v.postId}
          onClick={() => openPostModal(`/post/${v.postId}`)}
        >
          <Box
            sx={{ width: "25px", height: "25px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: 0 }}
            onClick={e => {
              e.stopPropagation();
              router.replace(pathname);
              scrollToTop();
            }}
          >
            <Image
              src={userInfo.channelImage || "/img-channel-default.png"}
              alt="채널 이미지"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>

          <Stack sx={{ flexGrow: 1, gap: "14px", minWidth: 0 }}>
            <Stack sx={{ gap: "8px" }}>
              <Box
                sx={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}
                onClick={e => {
                  e.stopPropagation();
                  router.replace(pathname);
                  scrollToTop();
                }}
              >
                <Typography
                  sx={{
                    ...theme.typography.variable.smMedium100,
                    color: theme.palette.etc.text4,
                    borderBottom: theme.presets.createBorder("#000")
                  }}
                >
                  {userInfo?.displayName ? `${userInfo?.channelName},${userInfo?.displayName ?? ""}` : userInfo?.channelName}
                </Typography>
                <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text9 }}>
                  {timeAgo(v.createAt)}
                </Typography>
              </Box>

              <Stack>
                <Typography
                  className={`${isMobile ? "text-max-3line" : "text-max-1line"}`}
                  sx={{ ...theme.typography.variable.defaultBold180 }}
                >
                  {v.title ?? ""}
                </Typography>
                <Box className="post-list-item text-max-3line" sx={{ ...theme.typography.variable.defaultRegular180 }}>
                  {parsePostContent(v.content)}
                </Box>
                {v.thumbnailPath && (
                  <Box
                    sx={{
                      marginTop: "10px",
                      maxWidth: "558px",
                      width: "100%",
                      maxHeight: "305px",
                      aspectRatio: "558 / 305",
                      position: "relative",
                      borderRadius: "10px",
                      overflow: "hidden",
                      [theme.breakpoints.down(400)]: {
                        maxWidth: "278px",
                        maxHeight: "152px",
                        aspectRatio: "278 / 152"
                      }
                    }}
                  >
                    <Image
                      src={v.thumbnailPath}
                      alt="게시물 이미지"
                      fill
                      style={{ objectFit: "cover" }}
                      loading="lazy"
                    />
                  </Box>
                )}
              </Stack>
            </Stack>
            <Box sx={{ ...theme.layouts.flexAlignCenter, gap: isMobile ? "40px" : "16px" }}>
              <Button
                variant="text"
                sx={{
                  ...theme.layouts.flexAlignCenter,
                  gap: "8px",
                  "&:hover": {
                    color: theme.palette.brand.primary
                  }
                }}
                onClick={e => handleLikeClick(e, v?.postId)}
              >
                <Image src={`/icon-like${v.isLike === "Y" ? "-active" : ""}.svg`} alt="좋아요 아이콘" width={18} height={18} />
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular120,
                    fontFamily: "Pretendard, sans-serif",
                    color: theme.palette.etc.text9
                  }}
                >
                  {v.like}
                </Typography>
              </Button>
              <Button variant="text" sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                <MessageCircle size={18} strokeWidth={1.5} color={theme.palette.etc.text9} />
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular120,
                    fontFamily: "Pretendard, sans-serif",
                    color: theme.palette.etc.text9
                  }}
                >
                  {v.commentCount || "0"}
                </Typography>
              </Button>
            </Box>
          </Stack>
        </Box>
      ))}
    </Stack>
  );
}
