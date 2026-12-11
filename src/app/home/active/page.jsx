"use client";

import { Box } from "@mui/material";

import ActivityContent from "@/app/home/(active)/_components/ActivityContent";

export default function ActivePage() {
  return (
    <Box
      sx={{
        display: "flex",
        overflowY: "auto",
        height: "100%",
        width: "calc(100% + 44px)",
        marginLeft: "-22px",
        marginRight: "-22px"
      }}
    >
      {/* 컨텐츠 영역 */}
      <Box sx={{ width: "100%", display: "flex", flexDirection: "column" }}>
        <ActivityContent />
      </Box>
    </Box>
  );
}
