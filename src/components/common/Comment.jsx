"use client";

import { useState } from "react";

import Image from "next/image";

import { Box, Button, Collapse, Stack, TextField, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import api from "@/utils/api";
import { timeAgo } from "@/utils/date";

export default function Comment({ item, isReply = false, refreshComments }) {
  const theme = useTheme();
  const { data: session } = useSession();
  const isMobile = useIsMobile();
  const [replyText, setReplyText] = useState("");
  const [replyOpen, setReplyOpen] = useState(false);
  const [deleted, setDeleted] = useState(item.deleteYn === "Y");

  const handleSubmitComment = async () => {
    if (!replyText.trim()) return;

    try {
      const payload = {
        postId: item.postId,
        comment: replyText.trim(),
        createId: session?.user.userId,
        parentCommentId: item.commentId
      };
      const res = await api.post("/post/comment", payload);

      if (res.status === 200) {
        refreshComments();
        setReplyOpen(false);
        setReplyText("");
      }
    } catch (err) {
      console.error("답글 쓰기 실패", err);
    }
  };

  // Enter 처리
  const handleKeyDown = e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmitComment();
    }
  };

  const handleDeleteComment = async () => {
    try {
      const res = await api.patch("/post/comment", { commentId: item.commentId });

      if (res.status === 200) {
        setDeleted(true);
        refreshComments();
      }
    } catch (err) {
      console.error("답글 삭제 실패", err);
    }
  };

  return (
    <Box
      sx={{
        ...(isReply && {
          display: "flex",
          gap: "14px",
          backgroundColor: theme.palette.gray.G12,
          paddingLeft: "14px",
          borderBottom: theme.presets.createBorder(),
          paddingRight: "20px",
          ...(isMobile && {
            padding: "0 12px"
          })
        })
      }}
      id={`comment-${item.commentId}`}
    >
      {isReply && (
        <Box sx={{ flexShrink: 0, display: "flex", alignItems: "flex-start", mt: "20px" }}>
          <Image src="/icon-reply.svg" alt="답글 아이콘" width={14} height={14} />
        </Box>
      )}

      <Stack
        sx={{
          gap: "10px",
          padding: "20px 0",
          width: "100%",
          ...(!isReply && { borderBottom: theme.presets.createBorder() })
        }}
      >
        {/* 프로필 영역 */}
        <Stack direction="row" sx={{ gap: "8px" }}>
          <Box
            sx={{ width: "30px", height: "30px", position: "relative", borderRadius: "100%", overflow: "hidden", flexShrink: 0 }}
          >
            <Image src={item.userImagePath ?? "/icon-profile.svg"} alt="프로필 아이콘" fill style={{ objectFit: "cover" }} />
          </Box>
          <Stack sx={{ ...theme.layouts.flexColumn, gap: "4px" }}>
            <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
              <Typography sx={{ ...theme.typography.variable.smMedium100 }}>
                {item.userChannelName ? `${item.userChannelName}, ${item.userDisplayName}` : item.userDisplayName}
              </Typography>
              {item.userGrade === 2 && <Image src="/icon-premium-badge.svg" alt="유표회원뱃지" width={14} height={14} />}
            </Box>
            <Typography sx={{ ...theme.typography.variable.xsRegular100, color: theme.palette.etc.text7 }}>
              {item.createAt ? timeAgo(item.createAt) : ""}
            </Typography>
          </Stack>

          {session?.user.userId === item.createId && !deleted && (
            <Button
              variant="secondary"
              onClick={handleDeleteComment}
              sx={{
                ...theme.typography.variable.xsRegular100,
                minWidth: "auto",
                marginLeft: "auto",
                padding: "6px 18px",
                borderRadius: "100px",
                alignSelf: "flex-start",
                flexShrink: 0
              }}
            >
              삭제
            </Button>
          )}
        </Stack>

        {/* 댓글 본문 */}
        <Box sx={{ marginLeft: "38px", ...theme.layouts.flexColumnStart, gap: "10px" }}>
          <Typography
            sx={{
              ...theme.typography.variable.defaultRegular100,
              color: theme.palette.etc.text7,
              display: "flex",
              alignItems: "center",
              gap: "6px",
              ...(isMobile && {
                ...theme.typography.variable.smMedium100
              })
            }}
          >
            {!isReply && deleted && <Image src="/icon-warning-gray.svg" alt="삭제된 댓글 아이콘" width={18} height={18} />}
            {deleted ? "작성자에 의해 삭제되었습니다" : item.comment}
          </Typography>

          {/* 답글 버튼 */}
          {!isReply && (
            <Button
              variant="text"
              sx={{ ...theme.typography.variable.xsRegular100, color: theme.palette.etc.text8 }}
              onClick={() => setReplyOpen(prev => !prev)}
            >
              답글작성
            </Button>
          )}

          <Collapse in={replyOpen} timeout={300} sx={{ width: "100%" }}>
            <Box
              sx={{
                ...theme.layouts.flexColumnEnd,
                gap: "8px",
                mt: "6px",
                transition: "all 0.3s ease"
              }}
            >
              <TextField
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                onKeyDown={e => handleKeyDown(e)}
                placeholder="답글을 입력하세요"
                sx={{
                  width: "100%",
                  borderRadius: "4px",
                  border: theme.presets.createBorder("#E0E0E0"),
                  "& .MuiOutlinedInput-root": {
                    "&:hover fieldset": {
                      borderColor: "#161718 !important"
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#161718 !important"
                    }
                  },
                  "& .MuiInputBase-input": {
                    ...theme.typography.variable.smRegular150,
                    "&:focus::placeholder": {
                      color: "transparent" // 포커스 시 플레이스홀더 숨김
                    }
                  }
                }}
              />
              <Button
                variant="default"
                onClick={handleSubmitComment}
                sx={{
                  ...theme.typography.variable.xsRegular100,
                  marginLeft: "auto",
                  minWidth: "auto",
                  padding: "6px 12px",
                  height: "24px",
                  boxSizing: "border-box",
                  borderRadius: "100px"
                }}
              >
                등록
              </Button>
            </Box>
          </Collapse>
        </Box>
      </Stack>

      {/* 답글  렌더링 */}
      {item.children &&
        item.children.map(v => <Comment key={v.commentId} item={v} isReply={true} refreshComments={refreshComments} />)}
    </Box>
  );
}
