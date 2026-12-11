"use client";

import { useEffect, useRef, useState } from "react";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import Comment from "@/components/common/Comment";

import throttle from "lodash/throttle";
import { useSession } from "next-auth/react";

import useHomeStore from "@/store/homeStore";

import api from "@/utils/api";

export default function CommentList({ postData, setPostData, overlayState, updateCommentCountFn }) {
  const theme = useTheme();
  const { data: session } = useSession();
  const targetCommentId = useHomeStore(state => state.targetCommentId);
  const commentScrolledRef = useRef(false);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    if (overlayState) return;
    if (!targetCommentId) return;
    if (!postData?.commentList?.length) return;
    if (commentScrolledRef.current) return;

    const t = setTimeout(() => {
      const el = document.getElementById(`comment-${targetCommentId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        commentScrolledRef.current = true;
      }
    }, 0);

    return () => clearTimeout(t);
  }, [targetCommentId, postData?.commentList, overlayState]);

  const refreshComments = async () => {
    try {
      const res = await api.get(`/post/${postData.id}`);
      if (res.status === 200) {
        setPostData(prev => ({
          ...prev,
          commentList: res.data.data.commentList,
          commentCount: res.data.data.commentCount
        }));
        updateCommentCountFn(postData.id, res.data.data.commentCount);
      }
    } catch (err) {
      console.error("댓글 갱신 실패", err);
    }
  };

  const handleSubmitComment = throttle(
    async comment => {
      if (!comment.trim()) return;

      try {
        const payload = {
          commentId: 0,
          postId: postData.id,
          comment,
          createId: session?.user.userId,
          parentCommentId: 0
        };
        const res = await api.post("/post/comment", payload);

        if (res.status === 200) {
          refreshComments();
          setNewComment("");
        }
      } catch (error) {
        console.error("error", "댓글 작성 실패", error);
      }
    },
    500,
    { trailing: false }
  );

  // Enter 처리
  const handleKeyDown = e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmitComment(newComment);
    }
  };
  return (
    <>
      <Stack sx={{ gap: "8px", marginTop: "30px" }}>
        <Typography
          sx={{
            ...theme.typography.variable.defaultBold150,
            fontFamily: "Pretendard, sans-serif"
          }}
        >
          댓글 {postData?.commentCount || "0"}
        </Typography>
        <input
          className="input-base"
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="해당 채널은 구독자에게만 댓글쓰기를 허용하고 있습니다."
          sx={{
            borderRadius: "4px",
            border: theme.presets.createBorder("#E0E0E0"),
            "& .MuiInputBase-input": {
              ...theme.typography.variable.smRegular150
            }
          }}
        />
        <Button
          variant="default"
          sx={{
            ...theme.typography.variable.xsRegular100,
            marginLeft: "auto",
            minWidth: "auto",
            padding: "6px 12px",
            height: "24px",
            boxSizing: "border-box",
            borderRadius: "100px"
          }}
          onClick={() => handleSubmitComment(newComment)}
        >
          등록
        </Button>
      </Stack>
      <Box>
        {postData?.commentList?.map(v => (
          <Comment key={v.commentId} item={v} setPostData={setPostData} refreshComments={refreshComments} />
        ))}
      </Box>
    </>
  );
}
