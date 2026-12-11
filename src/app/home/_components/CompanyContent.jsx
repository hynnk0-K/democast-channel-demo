"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useRouter } from "next/navigation";

import { Box, Stack, useTheme } from "@mui/material";

import { PostCard } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";
import dayjs from "dayjs";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

export default function CompanyContent() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [data, setData] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();
  const router = useRouter();
  const openLoginModal = useAuthStore(state => state.openLoginModal);

  const loaderRef = useRef(null);

  const homeCategoryId = useHomeStore(state => state.homeCategoryId);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get("/post", {
        params: { categoryId: homeCategoryId }
      });
      if (res.status === 200) {
        setData(res?.data);
        setLoading(false);
        setHasMore(true);
      }
    } catch (error) {
      setLoading(false);
      setHasMore(false);
      console.error("카테고리 데이터 조회 실패:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [homeCategoryId]);

  const fetchMoreData = useCallback(async () => {
    if (loading || !hasMore || data.length === 0) return;

    const lastItem = data[data.length - 1];
    if (!lastItem) return;

    setLoading(true);

    try {
      const res = await api.get("/post", {
        params: {
          categoryId: homeCategoryId,
          postId: lastItem.id,
          createAt: dayjs(lastItem.createAt).format("YYYY-MM-DD HH:mm:ss")
        }
      });

      const nextData = res.data;

      if (!nextData || nextData.length === 0) {
        setHasMore(false);
        return;
      }

      setData(prev => [...prev, ...nextData]);
    } catch (error) {
      console.error("무한 스크롤 실패:", error);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, data, homeCategoryId]);

  const updateSubscribeUI = (channelId, isSubscribe) => {
    setData(prev => prev.map(item => (item.channelId === channelId ? { ...item, isSubscribe } : item)));
  };

  const updateCommentCountUI = (id, commentCount) => {
    setData(prev => prev.map(item => (item.id === id ? { ...item, commentCount } : item)));
  };

  const handleSubscribe = async (channelId, channelName, userGrade) => {
    if (!session?.user?.accessToken) {
      router.push("/home");
      return openLoginModal();
    }

    try {
      const res = await api.post(`/channel/subscribe`, {
        channelId,
        userId: session?.user.userId
      });

      if (res?.data?.returnCode === 200) {
        const message = res.data.data;

        if (message.includes("취소")) {
          useSnackbarStore.getState().showSnackbar(`${channelName}채널 구독을 취소했어요.`);
        } else if (message.includes("되었")) {
          if (userGrade === 2) {
            useSnackbarStore
              .getState()
              .showSnackbar(`${channelName}채널을 구독했어요. 유료 콘텐츠를 클릭하면, 결제 후 콘텐츠를 확인할 수 있어요.`);
          } else {
            useSnackbarStore.getState().showSnackbar(`${channelName}채널을 구독했어요.`);
          }
        }
        const nextIsSubscribe = message.includes("취소") ? "N" : "Y";
        updateSubscribeUI(channelId, nextIsSubscribe);

        return nextIsSubscribe;
      }
    } catch (error) {
      console.error("구독 실패:", error);
    }
  };

  const updateLikeUI = postId => {
    setData(prev =>
      prev.map(item => {
        if (item.id !== postId) return item;

        const isLiked = item.isLike === "Y";

        return {
          ...item,
          isLike: isLiked ? "N" : "Y",
          like: isLiked ? (item.like ?? 1) - 1 : (item.like ?? 0) + 1
        };
      })
    );
  };

  const handleLikeClick = async id => {
    if (!session?.user.accessToken) {
      router.push("/home");
      return openLoginModal();
    }

    try {
      const res = await api.post(
        "/post/like",
        {
          userId: session?.user.userId,
          postId: id
        },
        {
          headers: {
            Authorization: `Bearer ${session?.user.accessToken}`
          }
        }
      );

      if (res.data === "변경됨") {
        updateLikeUI(id);
      }
    } catch (error) {
      console.error("좋아요 실패:", error);
    }
  };

  useEffect(() => {
    if (!loaderRef.current || loading || !hasMore) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) fetchMoreData();
      },
      { rootMargin: "200px" }
    );

    observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [fetchMoreData, loading, hasMore]);

  return (
    <Box
      sx={{
        paddingBottom: "30px",
        gap: "30px",
        width: "100%"
      }}
    >
      <Stack
        sx={{
          margin: "auto",
          width: "100%",
          maxWidth: "720px",
          ...theme.layouts.flexColumn,
          gap: "30px",
          "& > *": {
            borderBottom: theme.presets.createBorder(),
            paddingBottom: "30px"
          }
        }}
      >
        {data.length === 0 ? (
          <Box
            sx={theme => ({
              marginTop: "40px",
              textAlign: "center",
              ...theme.typography.variable.defaultRegular160,
              borderBottom: "none !important",
              ...(isMobile && { fontSize: "14px" })
            })}
          >
            게시물이 없습니다.
          </Box>
        ) : (
          <>
            {data.map((post, i) => (
              <PostCard
                key={i}
                item={post}
                fetchData={fetchData}
                handleSubscribe={handleSubscribe}
                handleLikeClick={handleLikeClick}
                handleUpdateCommentCountUI={updateCommentCountUI}
              />
            ))}
            {hasMore && <Box ref={loaderRef} sx={{ height: "10px" }} />}
          </>
        )}
      </Stack>
    </Box>
  );
}
