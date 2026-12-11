"use client";

import { memo, useState } from "react";

import { TextField } from "@mui/material";

const PostCommentInput = memo(({ handleSubmitComment }) => {
  const [newComment, setNewComment] = useState("");

  const handleKeyDown = async e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      await handleSubmitComment(newComment); // newComment 넘겨줘
      setNewComment(""); // 입력창 초기화
    }
  };

  return (
    <TextField
      value={newComment}
      onChange={e => setNewComment(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="해당 채널은 구독자에게만 댓글쓰기를 허용하고 있습니다."
      sx={{
        borderRadius: "6px",
        border: "1px solid hsla(0, 0%, 100%, 1)",
        "& .MuiInputBase-input": {
          py: "9px",
          fontSize: "0.75rem",
          lineHeight: "120%",
          fontWeight: 400,
          color: "hsla(0, 0%, 47%, 1)"
        }
      }}
    />
  );
});

export default PostCommentInput;
