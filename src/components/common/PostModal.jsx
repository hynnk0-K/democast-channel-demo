"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Dialog, DialogContent, DialogTitle, Stack, Typography, useTheme } from "@mui/material";

import AuthPromptOverlay from "@/components/common/AuthPromptOverlay";
import CardMenuPopper from "@/components/common/CardMenuPopper";
import PostLabel from "@/components/common/PostLabel";

import useIsMobile from "@/hooks/useIsMobile";
import parse from "html-react-parser";
import { ChevronLeft, EllipsisVertical, MessageCircle, X } from "lucide-react";
import { useSession } from "next-auth/react";

import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";
import useThemeStore from "@/store/useThemeStore";

import api from "@/utils/api";
import { formatKoreanDate } from "@/utils/date";
import { devLog } from "@/utils/log";

import CommentList from "./CommentList";
import OriginalModal from "./OriginalModal";
import PostSummary from "./PostSummary";

export default function PostModal() {
  const theme = useTheme();
  const { data: session } = useSession();
  const postUrl = useHomeStore(state => state.postUrl);
  const postParams = useHomeStore(state => state.postParams);
  const isPostModalState = useHomeStore(state => state.isPostModalState);
  const closePostModal = useHomeStore(state => state.closePostModal);
  const closeSearchModal = useHomeStore(state => state.closeSearchModal);
  const mode = useThemeStore(state => state.mode);
  const isMobile = useIsMobile();
  const router = useRouter();
  const [postData, setPostData] = useState({});

  const anchorRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const [overlayState, setOverlayState] = useState(true);
  const hasCheckedOverlay = useRef(false);

  const [originData, setOriginData] = useState("");
  const [originModal, setOriginModal] = useState(false);

  const contentRef = useRef(null);

  const subscribeFn = useHomeStore(state => state.subscribeFn);
  const likeFn = useHomeStore(state => state.likeFn);
  const updateCommentCountFn = useHomeStore(state => state.updateCommentCountFn);

  const [loading, setLoading] = useState(false);

  const fetchPostDetail = async () => {
    setLoading(true);
    try {
      const res = await api.get(postUrl, postParams);
      if (res?.data.returnCode === 200) {
        setPostData(res?.data?.data);
        hasCheckedOverlay.current = false;
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      devLog("error", "🔻 실시간 게시물 상세 조회 실패", error);
      useSnackbarStore.getState().showSnackbar("게시물을 불러오지 못했습니다.", "error");
    }
  };
  useEffect(() => {
    if (!isPostModalState) return;
    fetchPostDetail();
  }, [isPostModalState, postUrl, postParams]);

  useEffect(() => {
    if (!isPostModalState) return;
    if (!postData?.membershipType) return;
    if (hasCheckedOverlay.current) return;

    hasCheckedOverlay.current = true;

    const isMyPost = session?.user.channelList.some(c => c.channelId === Number(postData.channelId));

    const isNonMember = postData.membershipType === "NON_MEMBER";
    const isFreeMember = postData.membershipType === "FREE_MEMBER" && postData.isPay === "Y";
    const isMember = postData.membershipType === "MEMBER" && session?.user.accessToken;
    const isPayMember = postData.membershipType === "PAID_MEMBER" && postData.isSubscribe === "Y" && postData.isPay === "Y";

    if (isMyPost || isNonMember || isPayMember || isMember || isFreeMember) {
      setOverlayState(false);
      return;
    }
    setOverlayState(true);
  }, [postData, session?.user.accessToken, isPostModalState]);

  useEffect(() => {
    if (overlayState && contentRef.current) {
      contentRef.current.scrollTo({ top: 0 });
    }
  }, [overlayState]);

  const handleSubscribe = async () => {
    const nextIsSubscribe = await subscribeFn(postData.channelId, postData.channelName, postData.userGrade);

    if (!nextIsSubscribe) return;

    setPostData(prev => ({
      ...prev,
      isSubscribe: nextIsSubscribe
    }));
  };

  const handleLikeButton = () => {
    likeFn(postData.id);
    setPostData(prev => {
      if (!prev?.id) return prev;

      const isLiked = prev.isLike === "Y";

      return {
        ...prev,
        isLike: isLiked ? "N" : "Y",
        like: isLiked ? Math.max((prev.like ?? 1) - 1, 0) : (prev.like ?? 0) + 1
      };
    });
  };

  return (
    <Dialog
      open={isPostModalState}
      onClose={closePostModal}
      maxWidth={false}
      fullWidth={false}
      PaperProps={{
        sx: {
          position: "fixed",
          top: 20,
          bottom: 20,
          left: 92,
          right: 20,
          margin: 0,
          borderRadius: "12px",
          maxWidth: "calc(100svw - 92px)",
          maxHeight: "calc(100vh - 40px)",
          ...theme.layouts.flexColumn,
          overflow: "hidden",
          zIndex: 60,
          ...(isMobile && {
            maxWidth: "100svw",
            maxHeight: "100svh",
            inset: 0,
            borderRadius: 0
          })
        }
      }}
    >
      <DialogTitle
        sx={{
          borderBottom: theme.presets.createBorder(),
          ...theme.layouts.flexAlignCenter,
          gap: "10px",
          minHeight: "80px",
          maxHeight: "80px",
          boxSizing: "border-box",
          ...(isMobile && {
            gap: "10px",
            boxSizing: "border-box",
            padding: "0 22px",
            minHeight: "66px",
            maxHeight: "66px",
            border: 0
          })
        }}
      >
        {isMobile ? (
          <Button variant="text" sx={{ width: "24px", height: "24px" }} onClick={closePostModal}>
            <ChevronLeft size={24} color={theme.palette.etc.textBlack} strokeWidth={2} />
          </Button>
        ) : (
          <>
            <Button
              onClick={closePostModal}
              variant="text"
              sx={{
                position: "absolute",
                left: "24px",
                top: "24px",
                width: "32px",
                height: "32px",
                boxSizing: "border-box",
                backgroundColor: theme.palette.gray.G33,
                ...theme.layouts.flexContainerCenter,
                "&:hover": {
                  backgroundColor: theme.palette.gray.G40
                },
                ...(isMobile && {
                  minWidth: 0
                })
              }}
            >
              <X size={20} color={theme.palette.etc.textBlack} strokeWidth={1.5} />
            </Button>
            <Box
              sx={{
                flexGrow: 1,
                ...theme.layouts.flexContainerCenter,
                paddingLeft: "-32px"
              }}
            >
              <Box
                sx={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  cursor: "pointer",
                  position: "relative"
                }}
                onClick={e => {
                  e.stopPropagation();
                  closeSearchModal();
                  closePostModal();
                  router.push(`/home/channel/${postData?.handle}`);
                }}
              >
                <Image
                  src={postData?.channelImage || "/img-channel-default.png"}
                  alt="프로필이미지"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </Box>
            </Box>
          </>
        )}
      </DialogTitle>

      <DialogContent
        ref={contentRef}
        sx={{
          position: "relative",
          overflow: overlayState ? "hidden" : "",
          ...(isMobile && {
            padding: "0 22px"
          }),
          ...(mode !== "DARK" && {
            backgroundImage: `url('/img-main-background2.png')`,
            backgroundSize: "80% 80%",
            backgroundPosition: "left bottom",
            backgroundRepeat: "no-repeat"
          })
        }}
      >
        {loading ? (
          <Box></Box>
        ) : (
          <Box
            sx={{
              ...theme.layouts.flexColumn,
              gap: "30px",
              maxWidth: "600px",
              width: "100%",
              margin: "50px auto",
              ...(isMobile && {
                margin: "8px auto"
              })
            }}
          >
            {/* 타이틀 */}
            <Stack sx={{ gap: isMobile ? "36px" : "30px" }}>
              <Box
                sx={{
                  ...(!isMobile && postData.membershipType !== "NON_MEMBER" && { position: "relative", paddingLeft: "72px" })
                }}
              >
                {postData.membershipType !== "NON_MEMBER" && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      ...(isMobile && {
                        position: "static",
                        display: "inline-block",
                        verticalAlign: "top",
                        marginRight: "15px"
                      })
                    }}
                  >
                    <PostLabel membershipType={postData.membershipType} />
                  </Box>
                )}

                <Typography
                  component={isMobile ? "span" : "p"}
                  sx={{
                    ...theme.typography.variable.xxxxxlBold150,
                    ...(isMobile && {
                      display: "inline",
                      ...theme.typography.variable.xxxxlBold150
                    })
                  }}
                >
                  {postData.title}
                </Typography>
              </Box>
              <Box
                sx={{
                  ...theme.layouts.flexContainerBetween,
                  paddingBottom: "30px",
                  borderBottom: theme.presets.createBorder(),
                  marginTop: "30px",
                  ...(isMobile && {
                    alignItems: "flex-end"
                  })
                }}
              >
                <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                  <Box
                    sx={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      overflow: "hidden",
                      position: "relative",
                      flexShrink: 0,
                      cursor: "pointer"
                    }}
                    onClick={e => {
                      e.stopPropagation();
                      closeSearchModal();
                      closePostModal();
                      router.push(`/home/channel/${postData.handle}`);
                    }}
                  >
                    <Image
                      src={postData.userImagePath || "/icon-profile.svg"}
                      alt="프로필이미지"
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                  <Stack sx={{ gap: "4px" }}>
                    <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                      <Typography
                        sx={{
                          ...theme.typography.variable.smMedium100,
                          borderBottom: theme.presets.createBorder(theme.palette.etc.textBlack),
                          cursor: "pointer",
                          ...(isMobile && {
                            ...theme.typography.variable.fix13Medium150
                          })
                        }}
                        onClick={e => {
                          e.stopPropagation();
                          closeSearchModal();
                          closePostModal();
                          router.push(`/home/channel/${postData.handle}`);
                        }}
                      >
                        {postData.channelName ? `${postData.channelName}, ${postData.userDisplayName}` : postData.userDisplayName}
                      </Typography>
                      {postData.userGrade === 2 && (
                        <Image src="/icon-premium-badge.svg" alt="유표회원뱃지" width={14} height={14} />
                      )}
                    </Box>
                    <Typography
                      sx={{
                        ...theme.typography.variable.smRegular100,
                        color: theme.palette.etc.text7,
                        ...(isMobile && {
                          ...theme.typography.variable.xsRegular100
                        })
                      }}
                    >
                      {postData?.uploadDate ? formatKoreanDate(postData.uploadDate) : formatKoreanDate(postData.createAt)}
                    </Typography>
                  </Stack>
                </Box>
                <Box
                  ref={anchorRef}
                  sx={{
                    ...theme.layouts.flexAlignCenter,
                    gap: "18px",
                    ...(isMobile && {
                      alignItems: "flex-end"
                    })
                  }}
                >
                  {postData.origin && (
                    <Stack
                      sx={{
                        ...(isMobile && {
                          alignItems: "center",
                          gap: "4px"
                        })
                      }}
                    >
                      {isMobile && <Typography sx={{ ...theme.typography.variable.xxsRegular100 }}>원문 보기</Typography>}
                      <Button
                        variant="text"
                        sx={{
                          width: "44px",
                          height: "44px",
                          backgroundColor: theme.palette.background.default,
                          boxShadow: "0px 0px 3px 0px #00000026",
                          borderRadius: "100%",
                          ...(isMobile && {
                            borderRadius: "10px",
                            backgroundColor: theme.palette.gray.G20,
                            width: "42px",
                            height: "40px"
                          })
                        }}
                        onClick={() => {
                          setOriginData(postData?.origin);
                          setOriginModal(true);
                        }}
                      >
                        <Image src="/icon-show-origin.svg" alt="원문 보기 메뉴" width={22} height={22} />
                      </Button>
                    </Stack>
                  )}
                  <Button variant="text" sx={{ minWidth: "auto", padding: "4px" }} onClick={() => setMenuOpen(true)}>
                    <EllipsisVertical size={16} color={theme.palette.etc.text9} />
                  </Button>
                </Box>
                <CardMenuPopper
                  anchorEl={anchorRef.current}
                  open={menuOpen}
                  onClose={() => setMenuOpen(false)}
                  cardData={postData}
                  refetch={fetchPostDetail}
                  isDisablePortal={true}
                  handleSubscribe={handleSubscribe}
                />
              </Box>
            </Stack>

            <Stack sx={{ gap: "20px" }}>
              {postData.summary && <PostSummary summary={postData.summary} />}
              {postData.article && (
                <Box sx={{ ...theme.layouts.flexColumn, gap: "8px" }}>
                  {Number(postData?.channelId) === 9999 && (
                    <Typography sx={{ color: theme.palette.etc.textBlack, ...theme.typography.variable.defaultBold150 }}>
                      ● {postData?.title}
                    </Typography>
                  )}
                  <div
                    className="post-detail-box"
                    style={{ ...(Number(postData?.channelId) === 9999 && { whiteSpace: "pre-line" }) }}
                  >
                    {parse(postData.article)}
                  </div>
                </Box>
              )}

              {(postData?.liveImagePath || postData?.path) && Number(postData.channelId) === 9999 && (
                <Box
                  sx={{
                    width: "100%",
                    maxWidth: "600px",
                    aspectRatio: "3 / 2",
                    position: "relative",
                    borderRadius: "10px",
                    overflow: "hidden"
                  }}
                >
                  <Image
                    src={postData?.liveImagePath ?? postData?.path}
                    alt="라이브 이미지"
                    fill
                    priority
                    style={{ objectFit: "cover" }}
                  />
                </Box>
              )}
            </Stack>
            {!(Number(postData?.channelId) === 9999 || postData?.isComment === "N") && (
              <Stack sx={{ gap: "8px", marginTop: "-16px" }}>
                <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "16px" }}>
                  <Button
                    variant="text"
                    sx={{
                      ...theme.layouts.flexAlignCenter,
                      gap: "8px",
                      "&:hover": {
                        color: theme.palette.brand.primary
                      }
                    }}
                    onClick={handleLikeButton}
                  >
                    <Image
                      src={`/icon-like${postData.isLike === "Y" ? "-active" : ""}.svg`}
                      alt="좋아요 아이콘"
                      width={18}
                      height={18}
                    />
                    <Typography
                      sx={{
                        ...theme.typography.variable.xsRegular120,
                        fontFamily: "Pretendard, sans-serif"
                      }}
                    >
                      {postData.like}
                    </Typography>
                  </Button>
                  <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                    <MessageCircle size={18} strokeWidth={1.5} color={theme.palette.etc.text9} />
                    <Typography
                      sx={{
                        ...theme.typography.variable.xsRegular120,
                        fontFamily: "Pretendard, sans-serif"
                      }}
                    >
                      {postData.commentCount || "0"}
                    </Typography>
                  </Box>
                </Box>

                <CommentList
                  postData={postData}
                  setPostData={setPostData}
                  overlayState={overlayState}
                  updateCommentCountFn={updateCommentCountFn}
                />
              </Stack>
            )}
          </Box>
        )}
        {overlayState && (
          <AuthPromptOverlay
            handleClose={closePostModal}
            isPay={postData.isPay}
            isSubscribe={postData.isSubscribe}
            membershipType={postData.membershipType}
            channelId={postData.channelId}
            userDisplayName={postData.userDisplayName}
            channelName={postData.channelName}
            setOverlayState={setOverlayState}
          />
        )}
      </DialogContent>
      <OriginalModal open={originModal} onClose={() => setOriginModal(false)} text={originData} title={postData.title} />
    </Dialog>
  );
}
