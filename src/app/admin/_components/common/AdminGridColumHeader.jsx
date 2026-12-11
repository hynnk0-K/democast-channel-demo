"use client";

import { Box, Stack, Typography, useTheme } from "@mui/material";

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";

// 기본 아이콘

export default function AdminGridColumHeader({ label, flex, onClick, sortable, direction, totalFlex }) {
  const theme = useTheme();
  const columnWidth = `${(flex / totalFlex) * 100}%`;
  const icon = !sortable ? null : direction === "asc" ? (
    <ArrowDropUpIcon fontSize="small" />
  ) : direction === "desc" ? (
    <ArrowDropDownIcon fontSize="small" />
  ) : (
    <UnfoldMoreIcon fontSize="small" />
  );

  return (
    <Stack
      direction={"row"}
      sx={theme => ({
        border: theme.presets.createBorder(),
        bgcolor: theme.palette.etc.text8,
        display: "flex",
        width: columnWidth,
        minWidth: columnWidth,
        maxWidth: columnWidth,
        alignItems: "center",
        justifyContent: "center",
        minHeight: "48px"
      })}
    >
      <Typography
        sx={theme => ({
          fontFamily: "Pretendard, sans-serif",
          ...theme.typography.adminGridHeader,
          color: theme.palette.etc.textWhite
        })}
      >
        {label}
      </Typography>
      <Box
        sx={{ cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
        onClick={sortable ? onClick : undefined}
      >
        {icon}
      </Box>
    </Stack>
  );
}
