"use client";

import { useRef } from "react";

import Image from "next/image";

import { Box, Button, ClickAwayListener, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { EllipsisVertical } from "lucide-react";
import { useSession } from "next-auth/react";

import useHomeStore from "@/store/homeStore";

import api from "@/utils/api";
import { timeAgo } from "@/utils/date";

import CardMenuPopper from "./CardMenuPopper";

export default function ActivityCommentList({ item, onRefresh, openMenuId, setOpenMenuId }) {
  const theme = useTheme();
  const { data: session } = useSession();
  const isMobile = useIsMobile();
  const anchorRef = useRef(null);
  const openPostModal = useHomeStore(state => state.openPostModal);

  const handleCommentRead = async id => {
    try {
      await api.patch("/post/comment/check", null, {
        headers: { Authorization: `Bearer ${session?.user.accessToken}` },
        params: { commentId: id }
      });
      onRefresh();
    } catch (err) {
      console.error("댓글 읽기 실패", err);
    }
  };

  return (
    <Box
      sx={{
        cursor: "pointer",
        gap: "8px",
        ...theme.layouts.flexAlignCenter,
        padding: "20px 0 28px 20px",
        minHeight: "90px",
        maxHeight: "90px",
        boxSizing: "border-box",
        "&:hover": {
          backgroundColor: theme.palette.gray.G12
        },
        ...(isMobile && {
          padding: 0
        })
      }}
      onClick={() => {
        handleCommentRead(item?.data.commentId);
        openPostModal(`/post/${item.postData.postId}`, null, item?.data.commentId);
      }}
    >
      <Box
        sx={{
          gap: "4px",
          ...theme.layouts.flexAlignCenter,
          ...(item.data.checkYn !== "N" ? { paddingLeft: "12px" } : {})
        }}
      >
        {item.data.checkYn === "N" && (
          <Box sx={{ width: "8px", height: "8px", backgroundColor: theme.palette.brand.primary, borderRadius: "100%" }} />
        )}
        <Box
          sx={{
            width: "40px",
            height: "40px",
            position: "relative",
            borderRadius: "100%",
            overflow: "hidden",
            flexShrink: 0
          }}
        >
          <Image
            src={`${
              item.postData.profileImage
                ? item.postData.profileImage.startsWith("https") || item.postData.profileImage.startsWith("/")
                  ? item.postData.profileImage
                  : atob(item.postData.profileImage)
                : "/icon-profile.svg"
            }`}
            alt="프로필이미지"
            fill
            style={{ objectFit: "cover" }}
          />
        </Box>
      </Box>

      <Stack sx={{ gap: "4px", ...theme.layouts.flexColumn, flexGrow: 1 }}>
        <Box sx={{ gap: "10px", ...theme.layouts.flexContainerBetween }}>
          <Box sx={{ gap: "10px", ...theme.layouts.flexContainerBetween }}>
            <Typography sx={{ ...theme.typography.variable.defaultMedium100 }}>
              {item.postData.channelName
                ? `${item.postData.channelName}, ${item.postData.userDisplayName}`
                : item.postData.userDisplayName}
            </Typography>
            {item.data.userGrade === 2 && <Image src="/icon-premium-badge.svg" alt="유로회원 아이콘" width={14} height={14} />}
          </Box>
          <Button
            variant="text"
            ref={anchorRef}
            sx={{ minWidth: "auto", padding: "4px" }}
            onClick={e => {
              e.stopPropagation();
              setOpenMenuId(prev => (prev === item.data.commentId ? null : item.data.commentId));
            }}
          >
            <EllipsisVertical size={16} strokeWidth={1.5} color={theme.palette.etc.text5} />
          </Button>
          <ClickAwayListener onClickAway={() => setOpenMenuId(null)}>
            <CardMenuPopper
              anchorEl={anchorRef.current}
              open={openMenuId === item.data.commentId}
              onClose={() => setOpenMenuId(null)}
              placement="bottom-start"
              cardData={item.postData}
              refetch={onRefresh}
            />
          </ClickAwayListener>
        </Box>
        <Typography className="text-max-1line" sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text5 }}>
          {item.data.commnetContent}
        </Typography>

        <Typography sx={{ ...theme.typography.variable.xsRegular100, color: theme.palette.etc.text8 }}>
          {timeAgo(item.data.commentAt)}
        </Typography>
      </Stack>
    </Box>
  );
}
