"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import Image from "next/image";
import { redirect } from "next/navigation";

import { Avatar, Box, Button, Modal, Stack, Typography, useTheme } from "@mui/material";

import { PostComment } from "@/components/common";

import { X } from "lucide-react";

import useAuthStore from "@/store/authStore";
import useSnackbarStore from "@/store/snackbarStore";

import adminApi from "@/utils/adminApi";
import api from "@/utils/api";
import { timeAgo } from "@/utils/date";
import { devLog } from "@/utils/log";
import { parsePostHtmlContent } from "@/utils/parsePostHtmlContent";
import { stripHtmlTags } from "@/utils/striptHtmlTags";

import "./PostDetailModal.css";

export default function AdminContentPostDetailModal({ open, handleClose, id, targetCommentId = "", cardType }) {
  const theme = useTheme();
  const commentRefs = useRef({});
  const [postDetail, setPostDetail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const hideComments = false;
  useEffect(() => {
    fetchPostDetail();
  }, [open, id]);

  useEffect(() => {
    if (open && targetCommentId) {
      // console.log("이동", targetCommentId);
      setTimeout(() => {
        const targetEl = commentRefs.current[targetCommentId];
        // console.log("targetEl", targetEl);
        if (targetEl) {
          // console.log("✅ 스크롤 이동 중");
          targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          console.warn("❌ 타겟 댓글 DOM을 찾을 수 없습니다:", targetCommentId);
        }
      }, 400); // DOM 렌더링 완료 후
    }
  }, [open, postDetail, targetCommentId]);

  const fetchPostDetail = async () => {
    if (!open || !id) return;
    setIsLoading(true); // 시작할 때 true
    try {
      const res = await adminApi.get(`/post/${id}`);
      const detailData = res?.data?.data;
      if (detailData) {
        const processedData = {
          ...detailData,
          uploadDate: timeAgo(detailData.createAt)
        };

        if (typeof onViewed === "function") {
          onViewed();
        }

        setPostDetail(processedData);
      }
    } catch (error) {
      devLog("error", "🔻 실시간 게시물 상세 조회 실패", error);
    } finally {
      setIsLoading(false); // 끝나면 false
    }
  };

  const handleSubmitComment = async newComment => {
    if (!newComment.trim()) return;
    try {
      const payload = {
        commentId: 0,
        postId: id,
        comment: newComment,
        createId: useAuthStore.getState().userId,
        parentCommentId: 0
      };
      await api.post("/post/comment", payload);

      // 기존 postDetail을 덮어씌우지 말고, commentList만 새로 불러와서 교체
      const res = await api.get(`/post/${id}`);
      const newComments = res?.data?.data?.commentList || [];
      const newCommentCount = res?.data?.data?.commentCount || [];

      setPostDetail(prev => ({
        ...prev,
        commentList: newComments, // ✅ commentList만 새로 바꿔
        commentCount: newCommentCount || prev.commentCount
      }));
    } catch (error) {
      devLog("error", "댓글 작성 실패", error);
    }
  };

  const handleSubscribe = async () => {
    try {
      const res = await api.post(`/channel/subscribe`, {
        channelId: postDetail.channelId,
        userId: useAuthStore.getState().userId
      });
      if (res) useSnackbarStore.getState().showSnackbar(res.data.data);
    } catch (error) {
      devLog("error", "🔻 실시간 게시물 상세 조회 실패", error);
    }
  };

  const handleLikeButton = async () => {
    if (!accessToken) return;

    const payload = {
      userId: useAuthStore.getState().userId,
      postId: postDetail.id
    };
    const isCurrentlyLiked = postDetail.isLike === "Y";

    try {
      const res = await api.post("/post/like", payload);

      if (res.data === "변경됨") {
        setPostDetail(prev => ({
          ...prev,
          isLike: isCurrentlyLiked ? "N" : "Y",
          like: Math.max(0, (prev.like || 0) + (isCurrentlyLiked ? -1 : 1))
        }));
      }
    } catch (error) {
      devLog("error", "좋아요 토글 실패", error);
    }
  };

  const articleText = postDetail?.article || postDetail?.origin || "";
  const listSummary = postDetail?.summary || "";

  // 1. iframe 추출
  const parsedHtml = useMemo(() => parsePostHtmlContent(articleText), [articleText]);
  const iframeRegex = /<iframe.*?<\/iframe>/gi;
  const iframeMatches = useMemo(() => articleText.match(iframeRegex), [articleText]);
  const textWithoutIframe = useMemo(() => articleText.replace(iframeRegex, ""), [articleText]);
  const cleanText = useMemo(() => stripHtmlTags(textWithoutIframe), [textWithoutIframe]);
  const articleParts = useMemo(() => (cleanText.includes("**") ? cleanText.split("**") : null), [cleanText]);
  const iframeContent = useMemo(() => (iframeMatches ? iframeMatches.join("") : ""), [iframeMatches]);

  if (!id || !postDetail || isLoading) return null;

  const ModalLayout = ({ children }) => (
    <Box
      sx={{
        width: "90%",
        height: "90%",
        bgcolor: theme.palette.background.paper,
        mx: "auto",
        my: "5vh",
        overflow: "auto",
        borderRadius: 2
      }}
    >
      {children}
    </Box>
  );

  return (
    <Modal
      open={open}
      onClose={handleClose}
      // BackdropProps={{ sx: { backgroundColor: "transparent" } }}
      disableScrollLock={false}
    >
      <ModalLayout>
        <Stack sx={{ width: "100%", position: "relative" }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ borderBottom: theme.presets.createBorder(), px: "20px" }}
          >
            <Box>
              <Button
                onClick={handleClose}
                variant="text"
                sx={{
                  position: "absolute",
                  left: "24px",
                  top: "24px",
                  width: "32px",
                  height: "32px",
                  boxSizing: "border-box",
                  ...theme.layouts.flexContainerCenter,
                  transition: "all 0.2s",
                  "&:hover": {
                    bgcolor: theme.palette.gray?.G12 || "#f7f7f7"
                  }
                }}
              >
                <X size={20} color={theme.palette.etc.textBlack} strokeWidth={1.5} />
              </Button>
            </Box>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ py: "20px" }}>
              <Box
                sx={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  cursor: "pointer",
                  position: "relative"
                }}
              >
                <Image
                  src={postDetail?.channelImage || "/img-channel-default.png"}
                  alt="PrimeIcon"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </Box>
              <Typography fontSize="1.5rem" fontWeight="bold">
                {postDetail?.createId || ""}
              </Typography>
            </Stack>
            <Box sx={{ width: "24px" }} />
          </Stack>
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              p: 3,
              pb: 8,
              "&::-webkit-scrollbar": { width: "8px" },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "hsla(0, 0%, 87%, 0.5)",
                borderRadius: "10px"
              },
              "&::-webkit-scrollbar-track": { backgroundColor: "transparent" }
            }}
          >
            <Stack sx={{ alignItems: "center" }}>
              <Stack sx={{ maxWidth: "720px", width: "100%" }}>
                <Typography
                  sx={{
                    fontFamily: "Noto Sans KR",
                    fontWeight: 500,
                    fontSize: "1.5rem",
                    lineHeight: "150%"
                  }}
                >
                  {postDetail.title || ""}
                </Typography>
                <Stack direction="row" spacing="20px" sx={{ mt: "16px" }}>
                  <Avatar
                    src={postDetail?.channelImage || "/img-channel-default.png"}
                    alt="OnAirIcon"
                    sx={{ width: 36, height: 36 }}
                  />
                  <Stack direction="row" spacing="10px" sx={{ alignItems: "center", width: "100%", minWidth: { md: "664px" } }}>
                    <Typography sx={{ fontWeight: 500, fontSize: "0.875rem", color: theme.palette.etc.textBlack }}>
                      {postDetail?.channelName}
                    </Typography>
                    <Typography sx={{ fontWeight: 400, fontSize: "0.75rem", color: theme.palette.etc.text7 }}>
                      {postDetail?.uploadDate || ""}
                    </Typography>
                  </Stack>
                </Stack>
                {iframeContent && <Box sx={{ mt: 3 }} dangerouslySetInnerHTML={{ __html: iframeContent }} />}
                {postDetail.summary && (
                  <Box
                    sx={{
                      mt: "18px",
                      userSelect: "none", // 부모 박스에도 막기
                      WebkitUserSelect: "none",
                      MozUserSelect: "none",
                      msUserSelect: "none"
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.9375rem",
                        lineHeight: "195%",
                        fontWeight: 400,
                        whiteSpace: "pre-line",
                        userSelect: "none", // 기본
                        WebkitUserSelect: "none", // Safari
                        MozUserSelect: "none", // Firefox
                        msUserSelect: "none" // IE
                      }}
                    >
                      ●핵심포인트
                    </Typography>
                  </Box>
                )}
                <Box>
                  {listSummary &&
                    typeof listSummary === "string" &&
                    listSummary
                      .replace(/^\[|\]$/g, "")
                      .split(/",\s*"/)
                      .map((item, index) => (
                        <Typography
                          key={index}
                          sx={{
                            fontSize: "0.9375rem",
                            lineHeight: "195%",
                            fontWeight: 400,
                            whiteSpace: "pre-line",
                            userSelect: "none", // 기본
                            WebkitUserSelect: "none", // Safari
                            MozUserSelect: "none", // Firefox
                            msUserSelect: "none" // IE
                          }}
                        >
                          {item
                            .replace(/^"|"$/g, "")
                            .split("")
                            .map((char, i) =>
                              char === "\n" ? <br key={i} /> : <span key={i}>{char === " " ? "\u00A0" : char}</span>
                            )}
                        </Typography>
                      ))}
                </Box>
                <Box
                  sx={{
                    mt: "20px",
                    position: "relative",
                    userSelect: "none", // 부모 박스에도 막기
                    WebkitUserSelect: "none",
                    MozUserSelect: "none",
                    msUserSelect: "none"
                  }}
                >
                  {articleParts ? (
                    <>
                      {articleParts[1] && (
                        <Typography
                          onCopy={e => e.preventDefault()}
                          onCut={e => e.preventDefault()}
                          onContextMenu={e => e.preventDefault()}
                          sx={{
                            fontSize: "0.9375rem",
                            lineHeight: "195%",
                            fontWeight: 400,
                            whiteSpace: "pre-line",
                            userSelect: "none",
                            WebkitUserSelect: "none",
                            MozUserSelect: "none",
                            msUserSelect: "none"
                          }}
                        >
                          ●{articleParts[1]}
                        </Typography>
                      )}
                      {articleParts[2] && (
                        <Typography
                          onCopy={e => e.preventDefault()}
                          onCut={e => e.preventDefault()}
                          onContextMenu={e => e.preventDefault()}
                          sx={{
                            fontSize: "0.9375rem",
                            lineHeight: "195%",
                            fontWeight: 400,
                            whiteSpace: "pre-line",
                            fontSize: "0.9375rem",
                            lineHeight: "195%",
                            fontWeight: 400,
                            whiteSpace: "pre-line",
                            userSelect: "none", // ✅ 드래그 금지
                            WebkitUserSelect: "none",
                            MozUserSelect: "none",
                            msUserSelect: "none"
                          }}
                        >
                          {articleParts[2].trim()}
                        </Typography>
                      )}
                    </>
                  ) : (
                    <Box
                      onCopy={e => e.preventDefault()}
                      onCut={e => e.preventDefault()}
                      onContextMenu={e => e.preventDefault()}
                      sx={{
                        fontSize: "0.9375rem",
                        lineHeight: "195%",
                        fontWeight: 400,
                        whiteSpace: "pre-line",
                        wordBreak: "break-word", // ✅ 추가
                        overflowWrap: "break-word", // ✅ 추가
                        userSelect: "none", // ✅ 드래그 금지
                        WebkitUserSelect: "none",
                        MozUserSelect: "none",
                        msUserSelect: "none"
                      }}
                    >
                      {parsedHtml}
                    </Box>
                  )}
                </Box>
                <>
                  {postDetail?.path && (
                    <Image
                      src={postDetail.path}
                      alt="DetailPostImage"
                      layout="responsive"
                      width={900}
                      height={500}
                      style={{ borderRadius: "8px", marginTop: "20px" }}
                    />
                  )}
                  {!hideComments && (
                    <Stack sx={{ mt: 5 }} spacing={2.5}>
                      <Stack direction={"row"} sx={{ alignItems: "center" }} spacing={"32px"}>
                        <Stack
                          // onClick={handleLikeButton}
                          direction={"row"}
                          sx={{ alignItems: "center", cursor: "pointer" }}
                          spacing={1}
                        >
                          <Image
                            src={"/HeartIcon.png"}
                            alt={"HeartIcon"}
                            width={24}
                            height={24}
                            style={{
                              filter:
                                postDetail.isLike === "Y"
                                  ? "invert(24%) sepia(90%) saturate(6000%) hue-rotate(340deg) brightness(90%) contrast(100%)"
                                  : "none"
                            }}
                          />
                          <Typography
                            sx={{
                              fontFamily: "Pretendard, sans-serif",
                              fontWeight: 400,
                              fontSize: "0.75rem",
                              lineHeight: "120%"
                            }}
                          >
                            {postDetail.like || "0"}
                          </Typography>
                        </Stack>
                      </Stack>
                      <Stack spacing={1.25}>
                        <Stack direction="row" spacing="5.34px">
                          <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>댓글</Typography>
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: "1rem",
                              color: "hsla(208, 100%, 28%, 1)"
                            }}
                          >
                            {postDetail?.commentCount || "0"}
                          </Typography>
                        </Stack>
                        {/* <PostCommentInput handleSubmitComment={handleSubmitComment} /> */}
                      </Stack>
                      <Stack spacing={2.5}>
                        {Array.isArray(postDetail.commentList) &&
                          postDetail.commentList.map((comment, index) => (
                            <div
                              key={index}
                              ref={el => {
                                if (el) commentRefs.current[comment.commentId] = el;
                              }}
                            >
                              <PostComment
                                name={comment.createId || "익명"}
                                time={timeAgo(comment.createdAt)}
                                roll={comment.roll || ""}
                                comment={comment.comment || ""}
                                isLike={comment.isLike}
                                heartCnt={comment.like || 0}
                                commentId={comment.commentId}
                                postId={postDetail.id}
                                children={comment.children || []}
                                refreshComments={fetchPostDetail}
                                commentRefs={commentRefs}
                              />
                            </div>
                          ))}
                      </Stack>
                    </Stack>
                  )}
                </>
              </Stack>
            </Stack>
          </Box>
        </Stack>
      </ModalLayout>
    </Modal>
  );
}
