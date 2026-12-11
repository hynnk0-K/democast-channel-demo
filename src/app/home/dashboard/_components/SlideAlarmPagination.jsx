"use client";

import { Box, IconButton, Stack, Typography } from "@mui/material";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export default function SlideAlarmPagination({ currentPage, totalPage, onPrev, onNext, align = "right" }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: align === "left" ? "flex-start" : "flex-end",
        alignItems: "center"
        // px: 1,
        // pt: 1,
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center">
        <IconButton size="small" onClick={onPrev} disabled={currentPage <= 1} sx={{ color: "grey.700" }}>
          <ChevronLeftIcon fontSize="small" />
        </IconButton>
        <Typography
          sx={{
            fontSize: "0.8125rem",
            color: "grey.800",
            fontWeight: 400
          }}
        >
          {currentPage}/{totalPage}
        </Typography>
        <IconButton size="small" onClick={onNext} disabled={currentPage >= totalPage} sx={{ color: "grey.700" }}>
          <ChevronRightIcon fontSize="small" />
        </IconButton>
      </Stack>
    </Box>
  );
}
