"use client";

import { useRef, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import { CardMenuPopper } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";
import parse from "html-react-parser";
import { EllipsisVertical, MessageCircle } from "lucide-react";

import useHomeStore from "@/store/homeStore";

import { timeAgo } from "@/utils/date";
import { extractIframe, extractText } from "@/utils/parseHtml";

import CommonModal from "./CommonModal";

export default function HomePostCard({ item, fetchData, handleSubscribe, handleLikeClick, handleUpdateCommentCountUI }) {
  const theme = useTheme();
  const [commonModalState, setCommonModalState] = useState(false);
  const setFunctionPostModal = useHomeStore(state => state.setFunctionPostModal);
  const openPostModal = useHomeStore(state => state.openPostModal);
  const router = useRouter();

  const anchorRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const videos = extractIframe(item.article);
  const textOnly = extractText(item.article);
  const hasVideo = !!videos;

  const isMobile = useIsMobile();

  const handleMenuToggle = e => {
    e.stopPropagation();
    setMenuOpen(prev => !prev);
  };

  const handleMenuClose = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <Box
        sx={{
          cursor: "pointer",
          gap: "14px",
          display: "flex"
        }}
        onClick={() => {
          setFunctionPostModal(handleSubscribe, handleLikeClick, handleUpdateCommentCountUI);
          openPostModal(`/main/live/${item?.id}`, {
            params: { type: item.type }
          });
        }}
      >
        <Box
          sx={{
            width: "25px",
            height: "25px",
            borderRadius: "50%",
            overflow: "hidden",
            position: "relative",
            flexShrink: 0
          }}
          onClick={e => {
            e.stopPropagation();
            router.push(`/home/channel/${item.handle}`);
          }}
        >
          <Image
            src={item.channelImage || "/img-channel-default.png"}
            alt="프로필이미지"
            fill
            priority
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Stack sx={{ flexGrow: 1, ...theme.layouts.flexColumn, gap: "14px" }}>
          <Stack sx={{ gap: "8px" }}>
            <Box sx={{ ...theme.layouts.flexContainerBetween }}>
              <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                <Typography
                  className="text-max-1line"
                  sx={{
                    ...theme.typography.variable.smMedium100,
                    borderBottom: theme.presets.createBorder(theme.palette.etc.textBlack),
                    color: theme.palette.etc.text4,
                    ...(isMobile && {
                      maxWidth: "100px"
                    })
                  }}
                  onClick={e => {
                    e.stopPropagation();
                    router.push(`/home/channel/${item.handle}`);
                  }}
                >
                  {item.channelName && !isMobile ? `${item.channelName}, ${item.userDisplayName}` : item.userDisplayName}
                </Typography>
                <Typography
                  sx={{
                    ...theme.typography.variable.smRegular100,
                    color: theme.palette.etc.text9
                  }}
                >
                  {timeAgo(item.uploadDate)}
                </Typography>
                {item.userGrade == 2 && <Image src="/icon-premium-badge.svg" alt="유표회원뱃지" width={14} height={14} />}
              </Box>
              <Stack direction="row" sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                {item.isSubscribe !== "Y" && (
                  <Button
                    variant="text"
                    sx={{
                      ...theme.typography.variable.xsRegular150,
                      color: theme.palette.brand.primary
                    }}
                    onClick={e => {
                      e.stopPropagation();
                      handleSubscribe(item?.channelId, item?.channelName, item?.userGrade);
                    }}
                  >
                    구독하기
                  </Button>
                )}

                <Button variant="text" ref={anchorRef} sx={{ minWidth: "auto" }} onClick={handleMenuToggle}>
                  <EllipsisVertical size={16} strokeWidth={1.5} color={theme.palette.etc.text9} />
                </Button>
                <CardMenuPopper
                  anchorEl={anchorRef.current}
                  open={menuOpen}
                  onClose={handleMenuClose}
                  placement="bottom-start"
                  cardData={item}
                  isHome={true}
                  setCommonModalState={setCommonModalState}
                  refetch={fetchData}
                  handleSubscribe={handleSubscribe}
                />
              </Stack>
            </Box>
            <Box>
              <Typography
                className={isMobile ? "text-max-2line" : "text-max-1line"}
                sx={{ ...theme.typography.variable.defaultBold180 }}
              >
                {item.title}
              </Typography>

              <Box className={`post-list-item ${isMobile ? "text-max-2line" : "text-max-3line"}`}>{parse(textOnly)}</Box>

              <Box sx={{ paddingRight: "30px" }}>
                {hasVideo ? (
                  <Box
                    sx={{
                      maxWidth: "558px",
                      maxHeight: "305px",
                      aspectRatio: "16 / 9",
                      width: "100%",

                      "& iframe, & video": {
                        width: "100%",
                        height: "100%",
                        border: "none",
                        borderRadius: "10px"
                      },

                      [theme.breakpoints.down(400)]: {
                        maxWidth: "278px",
                        maxHeight: "152px",
                        aspectRatio: "278 / 152"
                      }
                    }}
                  >
                    {parse(videos)}
                  </Box>
                ) : (
                  <>
                    {(item.path || item.liveImagePath) && (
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
                          src={
                            Number(item.channelId) === 9999 ? item.liveImagePath || item.path : item.path || item.liveImagePath
                          }
                          alt="게시물 이미지"
                          fill
                          style={{ objectFit: "cover" }}
                          loading="lazy"
                        />
                      </Box>
                    )}
                  </>
                )}
              </Box>
            </Box>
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
              onClick={e => {
                e.preventDefault();
                e.stopPropagation();
                handleLikeClick(item.id);
              }}
            >
              <Image src={`/icon-like${item.isLike === "Y" ? "-active" : ""}.svg`} alt="좋아요 아이콘" width={18} height={18} />
              <Typography
                sx={{
                  ...theme.typography.variable.xsRegular120,
                  fontFamily: "Pretendard, sans-serif",
                  color: theme.palette.etc.text9
                }}
              >
                {item.like ?? 0}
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
                {item.commentCount || "0"}
              </Typography>
            </Button>
          </Box>
        </Stack>
      </Box>
      <CommonModal
        open={commonModalState}
        onClose={setCommonModalState}
        title="구독취소 확인"
        content="구독을 취소하시겠습니까?"
        onConfirm={() => handleSubscribe(item?.channelId, item?.channelName, item?.userGrade)}
        type="alert"
      />
    </>
  );
}
