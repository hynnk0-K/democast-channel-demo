"use client";

import { Box, Tab, Tabs, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

import InboxFilters from "./InboxFilter";

const tabList = [
  { label: "받은 게시물", url: "mypost" },
  { label: "미디어 게시물", url: "mypost-media" },
  { label: "보관 게시물", url: "mypost-storage" }
];

export default function InboxTabs({
  selTabIndex,
  setSelTabIndex,
  selChannelAuthor,
  setSelChannelAuthor,
  paramsSort,
  setParamsSort,
  paramsSize,
  setParamsSize,
  channelAuthorList,
  setPage
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        backgroundColor: theme.palette.background.default,
        padding: isMobile ? "0 22px" : "30px 0 0",
        marginBottom: "10px",
        ...(isMobile && { marginBottom: 0 })
      }}
    >
      <Tabs
        value={selTabIndex}
        onChange={(_, newValue) => setSelTabIndex(newValue)}
        variant="fullWidth"
        TabIndicatorProps={{ style: { backgroundColor: theme.palette.etc.text1 } }}
        sx={{
          flexShrink: 0,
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
            ...theme.typography.variable.smBold150,
            ...(isMobile && {
              fontSize: "15px"
            })
          },
          ...(isMobile && {
            marginBottom: "18px",
            width: "calc(100% + 44px)",
            marginLeft: isMobile ? "-22px" : 0,
            marginRight: isMobile ? "-22px" : 0,
            padding: "0 22px"
          })
        }}
      >
        {tabList.map(tab => (
          <Tab key={tab.label} label={tab.label} />
        ))}
      </Tabs>

      <InboxFilters
        selChannelAuthor={selChannelAuthor}
        setSelChannelAuthor={setSelChannelAuthor}
        paramsSort={paramsSort}
        setParamsSort={setParamsSort}
        paramsSize={paramsSize}
        setParamsSize={setParamsSize}
        channelAuthorList={channelAuthorList}
        setPage={setPage}
      />
    </Box>
  );
}
