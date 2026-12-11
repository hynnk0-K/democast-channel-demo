"use client";

import { useCallback, useEffect, useState } from "react";

import { Tab, Tabs, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import api from "@/utils/api";

import { ActivityList } from "./index";

export default function ActivityContent() {
  const theme = useTheme();
  const [selTab, setSelTab] = useState("post");
  const [loading, setLoading] = useState(false);
  const [activityList, setActivityList] = useState([]);
  const [activityPostList, setActivityPostList] = useState([]);
  const { data: session } = useSession();
  const [refreshCount, setRefreshCount] = useState(0);
  const isMobile = useIsMobile();
  const fetchData = useCallback(async () => {
    if (!session?.user.accessToken) return;

    setLoading(true);
    try {
      const res = await api.get("/activity", {
        headers: { Authorization: `Bearer ${session?.user.accessToken}` }
      });

      const { returnCode, data } = res.data;

      if (returnCode === 200) {
        const allComments = data.activityList.flatMap(item =>
          (item.commentList || []).map(v => ({
            data: v, // 댓글 데이터
            postData: item // 부모 activity 데이터
          }))
        );
        const sortedComments = allComments.sort((a, b) => new Date(b.data.commentAt) - new Date(a.data.commentAt));

        setActivityList(sortedComments || []);
        setActivityPostList(data.activityPostList || []);
        setLoading(false);
      }
    } catch (err) {
      setLoading(false);
      console.error("게시물 조회 실패", err);
    }
  }, [session?.user.accessToken]);

  useEffect(() => {
    fetchData();
  }, [fetchData, refreshCount]);

  return (
    <>
      <Tabs
        value={selTab}
        onChange={(_, newValue) => setSelTab(newValue)}
        variant="fullWidth"
        TabIndicatorProps={{ style: { backgroundColor: theme.palette.etc.text1 } }}
        sx={{
          flexShrink: 0,
          marginTop: isMobile ? undefined : "30px",

          borderBottom: theme.presets.createBorder(),
          width: "100%",
          minHeight: "32px",
          maxHeight: "32px",
          "& .MuiButtonBase-root": {
            whiteSpace: "nowrap",
            padding: 0,
            minHeight: "32px",
            maxHeight: "32px",
            color: `${theme.palette.etc.text1} !important`,
            ...theme.typography.variable.smMedium150,
            ...(isMobile && {
              fontSize: "15px"
            })
          },
          "& .Mui-selected": {
            ...theme.typography.variable.smExtraBold150,
            ...(isMobile && {
              fontSize: "15px"
            })
          },
          ...(isMobile && {
            padding: "0 22px",
            marginBottom: "18px"
          })
        }}
      >
        <Tab label="나의 게시글" value="post" />
        <Tab label="내가 쓴 답글" value="comment" />
      </Tabs>

      <ActivityList
        loading={loading}
        activityList={activityList}
        activityPostList={activityPostList}
        selTab={selTab}
        onRefresh={() => setRefreshCount(c => c + 1)}
      />
    </>
  );
}
