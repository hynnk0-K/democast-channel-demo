"use client";

import { useState } from "react";

import { Stack, Typography } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

import ActivityCommentList from "./ActivityCommentList";
import ActivityPostList from "./ActivityPostList";

export default function ActivityList({ selTab, activityList, activityPostList, onRefresh }) {
  const isPostTab = selTab === "post";
  const isMobile = useIsMobile();
  const list = isPostTab ? activityPostList : activityList;
  const [openMenuId, setOpenMenuId] = useState(null);

  if (!list.length)
    return (
      <Typography
        sx={theme => ({
          textAlign: "center",
          marginTop: "40px",
          textAlign: "center",
          ...theme.typography.variable.defaultRegular160,
          ...(isMobile && { fontSize: "14px" })
        })}
      >
        활동 내용이 없습니다.
      </Typography>
    );

  return (
    <Stack
      sx={{
        paddingTop: isMobile ? "18px" : "30px",
        overflowY: "scroll",
        position: "relative",
        ...(isMobile &&
          isPostTab && {
            padding: "0 22px"
          }),
        ...(isMobile &&
          !isPostTab && {
            padding: "0 0 0 22px"
          })
      }}
    >
      {isPostTab
        ? list.map((v, i) => <ActivityPostList key={i} item={v} />)
        : list.map((v, i) => (
            <ActivityCommentList key={i} item={v} onRefresh={onRefresh} openMenuId={openMenuId} setOpenMenuId={setOpenMenuId} />
          ))}
    </Stack>
  );
}
