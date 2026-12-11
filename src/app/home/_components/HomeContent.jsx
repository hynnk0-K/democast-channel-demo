"use client";

import { useEffect, useRef, useState } from "react";

import { useRouter } from "next/navigation";

import { Box, Stack, useTheme } from "@mui/material";

import { HomePostCard, RecommendationCardV2 } from "@/components/common";

import { PopularChannel, RecommendChannel } from "@/app/home/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

export default function HomeContent() {
  const theme = useTheme();
  const { data: session } = useSession();
  const isWelcome = useAuthStore(state => state.isWelcome);
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const [cardData, setCardData] = useState([]);
  const [homeData, setHomeData] = useState([]);
  const [popularList, setPopularList] = useState([]);
  const [recommendList, setRecommendList] = useState([]);

  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const loaderRef = useRef(null);
  const router = useRouter();

  const isMobile = useIsMobile();

  const homeCategoryId = useHomeStore(state => state.homeCategoryId);

  const fetchData = async () => {
    setLoading(true);
    try {
      const url = homeCategoryId === 0 ? "/main" : "/main/demotv";
      const res = await api.get(url);
      if (res.status === 200) {
        setCardData(res?.data.cardReadResponse);
        setHomeData(res?.data.underDataListResponse);
        setPopularList(res?.data.popularListResponse || []);
        setRecommendList(res?.data.recommendListResponse || []);

        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      console.error("데이터 불러오기 실패:", error);
    }
  };

  useEffect(() => {
    if (isWelcome) return;
    fetchData();
  }, [session?.user.accessToken, homeCategoryId, isWelcome]);

  const fetchMoreData = async () => {
    if (loading) return;
    if (!hasMore) return;
    if (!homeData || homeData.length === 0) return;

    const lastItem = homeData[homeData.length - 1];
    if (!lastItem) return;

    setLoading(true);

    try {
      const postId = lastItem.id;
      const createAt = lastItem.uploadDate;
      const url = homeCategoryId === 0 ? "/main/post" : "/main/post/demotv";

      const res = await api.get(url, {
        params: { postId, createAt }
      });
      const nextData = res.data.data;

      if (nextData.length === 0) {
        setHasMore(false);
        return;
      }

      if (res?.data.returnCode === 200) {
        setHomeData(prev => [...prev, ...nextData]);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      console.error("무한 스크롤 실패:", error);
    }
  };

  const updateSubscribeUI = (channelId, isSubscribe) => {
    setCardData(prev => prev.map(item => (Number(item.channelId) === Number(channelId) ? { ...item, isSubscribe } : item)));
    setHomeData(prev => prev.map(item => (Number(item.channelId) === Number(channelId) ? { ...item, isSubscribe } : item)));
    setPopularList(prev => prev.map(item => (Number(item.channelId) === Number(channelId) ? { ...item, isSubscribe } : item)));
    setRecommendList(prev => prev.map(item => (Number(item.channelId) === Number(channelId) ? { ...item, isSubscribe } : item)));
  };

  const updateCommentCountUI = (id, commentCount) => {
    setHomeData(prev => prev.map(item => (Number(item.id) === Number(id) ? { ...item, commentCount } : item)));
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
    setHomeData(prev =>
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
    if (!loaderRef.current) return;
    if (loading) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          fetchMoreData();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(loaderRef.current);

    return () => {
      observer.disconnect();
    };
  }, [homeData, loading]);

  return (
    <Box sx={{ ...theme.layouts.flexColumn }}>
      <Box>
        <RecommendationCardV2 item={cardData} fetchData={fetchData} handleSubscribe={handleSubscribe} />

        <Stack
          sx={{
            marginTop: "40px",
            flexGrow: 1,
            ...theme.layouts.flexColumn,
            gap: "30px",
            ...(isMobile && {
              marginTop: "18px"
            })
          }}
        >
          <Stack
            sx={{
              ...theme.layouts.flexColumn,
              alignItems: "center",
              gap: "30px",
              "& > *": {
                borderBottom: theme.presets.createBorder(),
                paddingBottom: "30px",
                ...(isMobile && {
                  paddingBottom: "30px"
                })
              },
              ...(isMobile && {
                gap: "30px"
              })
            }}
          >
            {homeData.map((item, index) => (
              <Stack
                key={index}
                sx={{
                  width: "100%",
                  maxWidth: "720px"
                }}
              >
                <HomePostCard
                  item={item}
                  fetchData={fetchData}
                  handleSubscribe={handleSubscribe}
                  handleLikeClick={handleLikeClick}
                  handleUpdateCommentCountUI={updateCommentCountUI}
                />

                {homeCategoryId === 0 && index === 3 && popularList.length > 0 && (
                  <PopularChannel popularList={popularList} onSubscribe={handleSubscribe} />
                )}

                {homeCategoryId === 0 && index === 7 && recommendList.length > 0 && (
                  <RecommendChannel recommendList={recommendList} onSubscribe={handleSubscribe} />
                )}
              </Stack>
            ))}

            <Box ref={loaderRef} sx={{ height: "10px" }} />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
