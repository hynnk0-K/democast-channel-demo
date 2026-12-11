"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

import { Box, Button, Stack, Tab, Tabs, Typography, useTheme } from "@mui/material";

import { ChannelInfoContent, ChannelPostContent, MorePopper } from "@/app/home/channel/[id]/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { useSessionUpdater } from "@/hooks/useSessionUpdater";
import { EllipsisVertical } from "lucide-react";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";
import { devLog } from "@/utils/log";

import { ChannelEditModal } from "./_components";

export default function ChannelPage() {
  const theme = useTheme();
  const closeFooter = useHomeStore(state => state.closeFooter);
  const isPostModalState = useHomeStore(state => state.isPostModalState);
  const { data: session } = useSession();
  const router = useRouter();
  const { id } = useParams();
  const isMobile = useIsMobile();
  const [data, setData] = useState({});

  const openLoginModal = useAuthStore(state => state.openLoginModal);
  // const toggleSubscribe = useHomeStore(state => state.toggleSubscribe);
  const [selTab, setSelTab] = useState("post");

  const anchorRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const [editModal, setEditModal] = useState(false);

  const [currentChannelId, setCurrentChannelId] = useState(null);
  const { updateChannelNameAndImage } = useSessionUpdater();

  const fetchPostDetail = async (channel = null) => {
    try {
      const res = await api.get(`/channel?handle=${id}`);

      if (res?.data.returnCode === 200) {
        setData(res?.data?.data);
        setCurrentChannelId(res?.data?.data.channelId);
        if (channel) {
          updateChannelNameAndImage(channel, res?.data?.data.channelName, res?.data?.data.channelImage);
        }
      }
    } catch (error) {
      devLog("error", "🔻 실시간 게시물 상세 조회 실패", error);
    }
  };

  useEffect(() => {
    if (isPostModalState) return;
    closeFooter();
    fetchPostDetail();
  }, [id, isPostModalState]);

  const handleSubscribe = async () => {
    if (!session?.user.accessToken) {
      return openLoginModal();
    }

    try {
      const res = await api.post(
        "/channel/subscribe",
        {
          channelId: currentChannelId,
          userId: session?.user.userId
        },
        {
          headers: {
            Authorization: `Bearer ${session?.user.accessToken}`
          }
        }
      );
      if (res.data.returnCode === 200) {
        useSnackbarStore.getState().showSnackbar(res?.data.data);
        fetchPostDetail();
        // toggleSubscribe(currentChannelId);
      }
    } catch (error) {
      devLog("error", "🔻 실시간 게시물 상세 조회 실패", error);
    }
  };

  const handleLikeClick = async (e, postId) => {
    e.stopPropagation();
    if (!session?.user.accessToken) {
      return openLoginModal();
    }

    try {
      const res = await api.post(
        "/post/like",
        {
          userId: session?.user.userId,
          postId
        },
        {
          headers: {
            Authorization: `Bearer ${session?.user.accessToken}`
          }
        }
      );

      if (res.data === "변경됨") {
        fetchPostDetail();
      }
    } catch (error) {
      devLog("error", "좋아요 클릭 실패", error);
    }
  };

  return (
    <Box
      sx={{
        ...theme.layouts.flexColumnStart,
        padding: "40px 0",
        ...(isMobile && { padding: 0 })
      }}
    >
      <Stack
        sx={{
          width: "100%",
          maxWidth: "720px",
          margin: "0 auto",
          ...theme.layouts.flexColumnStart,
          gap: "30px"
        }}
      >
        {/* 프로필 */}
        <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "10px", margin: isMobile ? "auto" : undefined }}>
          <Box
            sx={{
              flexShrink: 0,
              width: "60px",
              height: "60px",
              borderRadius: "10px",
              overflow: "hidden",
              position: "relative",
              backgroundColor: "#ddd",
              ...(isMobile && {
                borderRadius: "8px",
                width: "50px",
                height: "50px"
              })
            }}
          >
            <Image
              src={data?.channelImage ? data?.channelImage : "/img-channel-default.png"}
              alt="프로필이미지"
              fill
              priority
              style={{ objectFit: "cover" }}
            />
          </Box>

          <Box sx={{ ...theme.layouts.flexColumn, gap: "6px" }}>
            <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.xxlBold100,
                  ...(isMobile && {
                    fontSize: "18px"
                  })
                }}
              >
                {data?.profile?.channelName}
              </Typography>
            </Box>
            <Typography
              sx={{
                ...theme.typography.variable.defaultRegular100,
                color: theme.palette.etc.text7,
                ...(isMobile && {
                  fontSize: "14px"
                })
              }}
            >
              {data?.profile?.handle}
            </Typography>
          </Box>
        </Box>

        {/* 채널 이미지 */}
        <Box
          sx={{
            maxWidth: "720px",
            width: "100%",
            height: "350px",
            borderRadius: "16px",
            overflow: "hidden",
            position: "relative",
            flexShrink: 0,
            ...(isMobile && {
              width: "346px",
              height: "168px",
              margin: "0 auto"
            })
          }}
        >
          <Image
            src={data?.channelImage || "/img-channel-default.png"}
            alt="채널이미지"
            fill
            priority
            style={{ objectFit: "cover" }}
          />
        </Box>

        {/* 채널 정보 */}
        <Typography sx={{ ...theme.typography.variable.defaultRegular150, textAlign: "center", width: "100%" }}>
          {data?.channelInfo?.introduce}
        </Typography>
        <Box
          sx={{
            ...theme.layouts.flexAlignCenter,
            gap: "6px",
            padding: "8px 26px",
            border: theme.presets.createBorder(theme.palette.etc.text5, "0.5px"),
            borderRadius: "20px",
            margin: "0 auto",
            height: "30px",
            boxSizing: "border-box"
          }}
        >
          {data?.channelInfo?.channelGrade === 2 && (
            <Typography sx={{ ...theme.typography.variable.smBold100, color: theme.palette.brand.primary }}>
              Prime 채널입니다.
            </Typography>
          )}
          <Typography sx={{ ...theme.typography.variable.smMedium150, textAlign: "center" }}>
            구독자 {data?.subscribeCount}명
          </Typography>
        </Box>

        <Box sx={{ width: "100%", ...theme.layouts.flexContainerBetween, gap: "8px" }}>
          {data.isMyChannel === "Y" ? (
            <Box sx={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              <Button variant="default" sx={{ minWidth: "auto" }} onClick={() => router.push("/home/write")}>
                새 게시물 쓰기
              </Button>
              <Button
                variant="secondary"
                sx={{ minWidth: "auto" }}
                onClick={() => {
                  setEditModal(true);
                }}
              >
                채널 편집
              </Button>
            </Box>
          ) : (
            <Button variant="default" sx={{ minWidth: "auto", flexGrow: 1 }} onClick={handleSubscribe}>
              {data?.isSubscribe === "Y" ? "구독취소" : "구독하기"}
            </Button>
          )}
          <Button
            variant="text"
            ref={anchorRef}
            sx={{
              flexShrink: 0,
              minWidth: "auto",
              width: "40px",
              height: "40px",
              backgroundColor: theme.palette.gray.G8,
              borderRadius: "6px"
            }}
            onClick={() => setMenuOpen(prev => !prev)}
          >
            <EllipsisVertical size={24} color={theme.palette.etc.text9} />
          </Button>
          <MorePopper
            open={menuOpen}
            anchorEl={anchorRef.current}
            channelId={data.channelId}
            channelData={data}
            onClose={() => setMenuOpen(false)}
            isMyCannel={data.isMyChannel === "Y"}
            isPrime={data?.channelInfo?.channelGrade === 2}
          />
        </Box>

        <Stack sx={{ width: "100%" }}>
          <Tabs
            value={selTab}
            onChange={(_, newValue) => setSelTab(newValue)}
            variant="fullWidth"
            TabIndicatorProps={{ style: { backgroundColor: theme.palette.etc.text1 } }}
            sx={{
              flexShrink: 0,
              borderBottom: theme.presets.createBorder(),
              width: "100%",
              fontWeight: "400 !important",
              textTransform: "none",
              color: theme.palette.etc.text1,

              "& .MuiButtonBase-root": {
                ...theme.typography.variable.defaultRegular140,
                color: `${theme.palette.etc.text1} !important`
              },
              "& .Mui-selected": {
                fontWeight: "700 !important"
              }
            }}
          >
            {[
              { label: "게시물", value: "post" },
              { label: "채널소개", value: "info" }
            ].map(tab => (
              <Tab key={tab.value} label={tab.label} value={tab.value} sx={{}} />
            ))}
          </Tabs>

          <Box sx={{ marginTop: "10px", width: "100%" }}>
            {selTab === "post" && (
              <ChannelPostContent
                postList={data?.channelPost}
                userInfo={{ ...data?.profile, channelImage: data?.channelImage }}
                handleLikeClick={handleLikeClick}
              />
            )}
            {selTab === "info" && <ChannelInfoContent infoList={data?.channelInfo} channelId={data?.channelId} />}
          </Box>
        </Stack>
      </Stack>
      <ChannelEditModal
        open={editModal}
        onClose={() => setEditModal(false)}
        channelId={currentChannelId}
        onSuccess={fetchPostDetail}
      />
    </Box>
  );
}
