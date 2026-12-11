"use client";

import { Box, Button, Drawer, Typography, useTheme } from "@mui/material";

import { X } from "lucide-react";

import useHomeStore from "@/store/homeStore";

import ActivityContent from "./_components/ActivityContent";

export default function ActivityPanel() {
  const theme = useTheme();
  const closeActivityPanel = useHomeStore(state => state.closeActivityPanel);
  const isActivityState = useHomeStore(state => state.isActivityState);

  return (
    <Drawer
      anchor="left"
      open={isActivityState}
      onClose={closeActivityPanel}
      PaperProps={{
        sx: {
          width: "486px",
          boxShadow: "none",
          borderLeft: theme.presets.createBorder(),
          ...theme.layouts.flexColumn,
          overflow: "hidden"
        }
      }}
    >
      <Box
        sx={{
          padding: "22px",
          ...theme.layouts.flexContainerBetween,
          borderBottom: theme.presets.createBorder(),
          maxHeight: "72px",
          paddingLeft: "72px"
        }}
      >
        <Typography sx={{ ...theme.typography.variable.xxlExtraBold100Caros }}>활동</Typography>

        <Button
          onClick={closeActivityPanel}
          variant="text"
          sx={{
            position: "absolute",
            right: "20px",
            top: "20px",
            width: "32px",
            height: "32px",
            boxSizing: "border-box",
            backgroundColor: theme.palette.gray.G33,
            ...theme.layouts.flexContainerCenter,
            "&:hover": {
              backgroundColor: theme.palette.gray.G40
            }
          }}
        >
          <X size={20} color={theme.palette.etc.textBlack} strokeWidth={1.5} />
        </Button>
      </Box>
      <ActivityContent />
    </Drawer>
  );
}
