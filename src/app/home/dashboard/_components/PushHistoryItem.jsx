"use client";

import { Box, Stack, Typography } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

const GRID_TEMPLATE_PUSH = "60px 1fr 180px 80px 100px";
const GRID_MOBILE_TEMPLATE_PUSH = "60px 400px 180px 80px 100px";

export default function PushHistoryItem({ no, title, sentAt, count, status, border = false, clickable = false, onClick }) {
  const isMobile = useIsMobile();
  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={{ xs: 2, sm: 0 }}
      onClick={() => {
        if (clickable) onClick?.();
      }}
      sx={theme => ({
        display: "grid",
        gridTemplateColumns: isMobile ? GRID_MOBILE_TEMPLATE_PUSH : GRID_TEMPLATE_PUSH,
        cursor: clickable ? "pointer" : "default",
        width: "100%",
        height: isMobile ? "42px" : "42px",
        borderBottom: `1px solid ${theme.palette.border.line3}`,
        "&:last-of-type": { borderBottom: "none" },
        border: border ? `1px solid ${theme.palette.border.line3}` : "none",
        "&:hover": clickable ? { bgcolor: "hsla(0, 0%, 97%, 1)" } : undefined
      })}
    >
      {/* 번호 */}
      <Box textAlign="center" sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography sx={{ fontSize: "0.8125rem", fontWeight: 400 }}>{no}</Typography>
      </Box>

      {/* 콘텐츠 — 줄임(...) 처리 */}
      <Box
        sx={{
          px: "15px",
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
          display: "flex",
          alignItems: "center"
        }}
      >
        <Typography
          sx={theme => ({
            fontSize: "0.8125rem",
            fontWeight: 400,
            color: theme.palette.etc.text12
          })}
        >
          {title}
        </Typography>
      </Box>

      {/* 발송시각 */}
      <Box textAlign="center" sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography sx={{ fontSize: "0.8125rem", fontWeight: 400 }}>{sentAt}</Typography>
      </Box>

      {/* 건수 */}
      <Box textAlign="center" sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography sx={{ fontSize: "0.8125rem", fontWeight: 400 }}>{count}</Typography>
      </Box>

      {/* 발송상태 */}
      <Box textAlign="center" sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography sx={{ fontSize: "0.8125rem", fontWeight: 400 }}>{status}</Typography>
      </Box>
    </Stack>
  );
}
