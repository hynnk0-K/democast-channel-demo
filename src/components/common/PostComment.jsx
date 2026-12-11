"use client";

import { useState } from "react";

import Image from "next/image";

import { Avatar, Box, Button, Collapse, Divider, Stack, TextField, Typography, useTheme } from "@mui/material";

import useAuthStore from "@/store/authStore";

import api from "@/utils/api";
import { timeAgo } from "@/utils/date";

export default function PostComment({
  name,
  time,
  roll,
  rollColor,
  isLike,
  comment,
  heartCnt,
  commentId,
  postId,
  children = [], // 초기 reply 목록
  refreshComments, // 댓글 새로고침 콜백 (상위에서 전달받음)
  commentRefs
}) {
  const theme = useTheme();
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [localReplies, setLocalReplies] = useState(children);

  const [isLiked, setIsLiked] = useState(isLike);
  const [likeCount, setLikeCount] = useState(heartCnt || 0);

  const toggleLike = async () => {
    try {
      const payload = { commentId };
      if (isLiked === "N") {
        const res = await api.post("/post/comment-like", payload);
        setIsLiked("Y");
        setLikeCount(prev => prev + 1);
      } else {
        const res = await api.post("/post/comment-unlike", payload);
        setIsLiked("N");
        setLikeCount(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error("댓글 좋아요 토글 실패", error);
    }
  };

  const handleReplySubmit = async () => {
    if (!replyText.trim()) return;

    try {
      const payload = {
        commentId: "",
        postId,
        comment: replyText,
        createId: useAuthStore.getState().userId,
        parentCommentId: commentId
      };
      const res = await api.post("/post/comment", payload);

      // 성공 시 댓글 목록 새로고침 (콜백 사용)
      if (refreshComments) {
        await refreshComments();
      } else {
        setLocalReplies(prev => [
          ...prev,
          {
            comment: replyText,
            createId: useAuthStore.getState().userId,
            createdAt: new Date().toISOString(),
            like: 0
          }
        ]);
      }

      setReplyText("");
      setReplyOpen(false);
    } catch (error) {
      console.error("답글 작성 실패", error);
    }
  };

  const mergedReplies = [...children, ...localReplies.filter(lr => !children.some(cr => cr.commentId === lr.commentId))];

  return (
    <Stack spacing={1.25}>
      <Stack direction={"row"} spacing={"5px"}>
        <Avatar alt="Avatar" src={"/img-channel-default.png"} sx={{ width: 24, height: 24 }} />
        <Stack spacing={"3px"}>
          <Typography sx={{ fontWeight: 700, fontSize: "0.75rem", lineHeight: "100%" }}>{name}</Typography>
          <Typography sx={{ fontWeight: 400, fontSize: "0.625rem", lineHeight: "100%" }}>{time}</Typography>
        </Stack>
      </Stack>

      <Typography
        sx={{
          fontWeight: 400,
          fontSize: "0.875rem",
          lineHeight: "120%",
          whiteSpace: "pre-line",
          color: theme.palette.etc.text5
        }}
      >
        {comment}
      </Typography>

      <Stack direction="row" justifyContent="space-between">
        <Typography
          onClick={() => setReplyOpen(prev => !prev)}
          sx={{
            mt: "4px",
            fontWeight: 400,
            fontSize: "0.625rem",
            lineHeight: "120%",
            cursor: "pointer"
          }}
        >
          답글 작성
        </Typography>
        <Stack direction="row" spacing={"4px"} alignItems="center" onClick={toggleLike} sx={{ cursor: "pointer" }}>
          <Image
            src={"/Heart.png"}
            alt="Heart"
            width={16}
            height={16}
            style={{
              filter:
                isLiked === "Y"
                  ? "invert(24%) sepia(90%) saturate(6000%) hue-rotate(340deg) brightness(90%) contrast(100%)"
                  : "none"
            }}
          />
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: "0.625rem",
              lineHeight: "120%",
              color: "hsla(0, 0%, 47%, 1)"
            }}
          >
            {likeCount}
          </Typography>
        </Stack>
      </Stack>

      <Collapse in={replyOpen}>
        <Stack spacing={1} sx={{ mt: 1 }}>
          <TextField
            size="small"
            multiline
            minRows={2}
            value={replyText}
            onChange={e => setReplyText(e.target.value)}
            placeholder="답글을 입력하세요."
            sx={{ width: "100%" }}
          />
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="contained"
              onClick={handleReplySubmit}
              sx={theme => ({
                fontSize: "0.75rem",
                textTransform: "none",
                borderRadius: "20px",
                px: 2,
                py: 0.5,
                bgcolor: theme.palette.brand.primary
              })}
            >
              등록
            </Button>
          </Box>
        </Stack>
      </Collapse>

      {(localReplies.length > 0 || children.length > 0) && (
        <Stack spacing={2} sx={{ pl: "28px", mt: 1 }}>
          {mergedReplies.map((reply, idx) => (
            <Stack
              key={`reply-${reply.commentId}`}
              ref={el => {
                if (el && commentRefs) commentRefs.current[reply.commentId] = el;
              }}
              spacing={0.5}
            >
              <Stack direction="row" spacing="5px">
                <Avatar alt="Avatar" src={reply.userImagePath || "/img-channel-default.png"} sx={{ width: 20, height: 20 }} />
                <Typography sx={{ fontSize: "0.75rem", fontWeight: 700 }}>{reply.createId || "익명"}</Typography>
                <Typography sx={{ fontSize: "0.625rem", color: "gray" }}>{timeAgo(reply.createAt)}</Typography>
              </Stack>
              <Typography sx={{ fontSize: "0.875rem", whiteSpace: "pre-line" }}>{reply.comment}</Typography>
            </Stack>
          ))}
        </Stack>
      )}

      <Divider sx={{ mt: "15px" }} />
    </Stack>
  );
}
