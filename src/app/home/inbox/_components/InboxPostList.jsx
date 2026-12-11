"use client";

import { Box, Stack } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

import CollectedPostItem from "./CollectedPostItem";

const tabList = [
  { label: "받은 게시물", url: "mypost" },
  { label: "미디어 게시물", url: "mypost-media" },
  { label: "보관 게시물", url: "mypost-storage" }
];

export default function InboxPostList({ filteredData, selTabIndex, refetch }) {
  const isMobile = useIsMobile();
  if (!filteredData?.length)
    return (
      <Box
        sx={theme => ({
          marginTop: "40px",
          textAlign: "center",
          ...theme.typography.variable.defaultRegular160,
          ...(isMobile && { fontSize: "14px" })
        })}
      >
        게시물이 없습니다.
      </Box>
    );

  return (
    <Stack sx={{ width: "100%", ...(isMobile && { padding: "0 22px" }) }}>
      {filteredData.map((item, i) => (
        <CollectedPostItem
          key={i}
          item={item}
          isMyPost={tabList[selTabIndex].label === "받은 게시물"}
          isMedia={tabList[selTabIndex].url === "mypost-media"}
          isSaved={tabList[selTabIndex].url === "mypost-storage"}
          refetch={refetch}
          isFirst={i === 0}
        />
      ))}
    </Stack>
  );
}
