"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Select,
  Stack,
  TextField,
  Tooltip,
  Typography
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import useClipboardStore from "@/store/clipboardStore";

import api from "@/utils/api";

export default function PostImageEditDialog({ open, onClose, postId, like, comment }) {
  const { setPathToCopy } = useClipboardStore();
  const [postDetail, setPostDetail] = useState(null);
  const [commentSetting, setCommentSetting] = useState("");

  useEffect(() => {
    const fetchPostDetail = async () => {
      if (!open || !postId) return;

      try {
        const res = await api.get(`/channel/channel-post/{postId}`, {
          params: { postId }
        });
        const data = res?.data?.data;
        const commentState = data.commentYn === "Y" ? "끔" : "켜짐";
        setCommentSetting(commentState);
        if (data) {
          setPostDetail(data);
        }
      } catch (err) {
        console.error("❌ 게시글 상세 조회 실패:", err);
      }
    };

    fetchPostDetail();
  }, [open, postId]);

  const handleSave = async () => {
    const commentYn = commentSetting === "켜짐" ? "N" : "Y";

    try {
      const payload = {
        postId: postId,
        commentYn
      };

      const res = await api.patch("/post/comment-settings", payload);

      if (res.data?.returnCode === 200) {
        alert("댓글 설정이 저장되었습니다.");
        onClose();
      } else {
        alert("댓글 설정 저장에 실패했습니다.");
      }
    } catch (err) {
      console.error("❌ 댓글 설정 저장 실패:", err);
      alert("에러가 발생했습니다.");
    }
  };

  // const handleCopyLink = () => {
  //   const linkText = postDetail?.postUrl?.trim();
  //   if (!linkText || linkText === "-" || linkText === "") {
  //     alert("❗ 복사할 수 있는 링크가 없습니다.");
  //     return;
  //   }

  //   try {
  //     const tempInput = document.createElement("input");
  //     tempInput.value = linkText;
  //     document.body.appendChild(tempInput);
  //     tempInput.focus();
  //     tempInput.select();

  //     const success = document.execCommand("copy");
  //     document.body.removeChild(tempInput);

  //     if (success) {
  //       alert("✅ 링크가 복사되었습니다.");
  //     } else {
  //       alert("❗ 복사에 실패했습니다.");
  //     }
  //   } catch (error) {
  //     console.error("❌ 복사 실패:", error);
  //     alert("❌ 복사에 실패했습니다. 브라우저 보안 설정을 확인해주세요.");
  //   }
  // };

  const handleCopyLink = () => {
    setPathToCopy(postDetail?.postUrl);
  };

  return (
    <Dialog
      open={open}
      onClose={e => {
        e.stopPropagation();
        onClose();
      }}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        게시 세부정보
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        {/* 제목 입력 */}
        <TextField multiline fullWidth variant="outlined" placeholder="텍스트(필수항목)" minRows={2} sx={{ mb: 3 }} />

        {/* 공개 버튼 영역 */}
        <Stack direction="row" spacing={1} sx={{ mb: 4 }}>
          <Button variant="outlined" size="small">
            공개설정
          </Button>
          <Button variant="outlined" size="small">
            {postDetail?.openYn === "Y" ? "공개" : "비공개"}
          </Button>
        </Stack>

        {/* 댓글 및 평가 옵션 */}
        <Typography fontSize="0.875rem" mb={1}>
          댓글 표시 여부 및 방법을 선택하세요.
        </Typography>
        <Stack direction="row" spacing={2} mb={3}>
          <Select size="small" fullWidth value={commentSetting} onChange={e => setCommentSetting(e.target.value)}>
            <MenuItem value="켜짐">켜짐</MenuItem>
            <MenuItem value="끔">끔</MenuItem>
          </Select>
          <Select size="small" fullWidth value={"기본"}>
            <MenuItem value="기본">기본</MenuItem>
            <MenuItem value="커스텀">커스텀</MenuItem>
          </Select>
        </Stack>

        {/* 통계 및 링크 정보 */}
        <Stack direction="row" spacing={2} mb={2}>
          <Box flex={1} textAlign="center">
            <Typography fontSize="0.875rem" color="text.secondary">
              좋아요
            </Typography>
            <Typography fontWeight={500}>{postDetail?.like || 0}</Typography>
          </Box>
          <Box flex={1} textAlign="center">
            <Typography fontSize="0.875rem" color="text.secondary">
              댓글
            </Typography>
            <Typography fontWeight={500}>{postDetail?.commentCount || 0}</Typography>
          </Box>
          <Box flex={1} textAlign="center">
            <Typography fontSize="0.875rem" color="text.secondary">
              답글
            </Typography>
            <Typography fontWeight={500}>{postDetail?.replyCount || 0}</Typography>
          </Box>
          <Box flex={1} textAlign="center">
            <Typography fontSize="0.875rem" color="text.secondary">
              링크
            </Typography>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{
                maxWidth: "100%",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                border: "1px solid #ddd",
                borderRadius: 1,
                padding: "6px 10px",
                backgroundColor: "#f9f9f9"
              }}
            >
              <Typography
                component="a"
                href={postDetail?.postUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                color="primary"
                fontWeight={500}
                sx={{
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  flexGrow: 1
                }}
              >
                {postDetail?.postUrl || "-"}
              </Typography>

              <Tooltip title="링크 복사">
                <IconButton size="small" onClick={handleCopyLink}>
                  <img src="/LinkCopyIcon.png" alt="링크 복사" width={24} height={24} />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={e => {
            e.stopPropagation();
            onClose();
          }}
        >
          변경 취소
        </Button>
        <Button variant="contained" color="primary" onClick={handleSave}>
          저장
        </Button>
      </DialogActions>
    </Dialog>
  );
}
