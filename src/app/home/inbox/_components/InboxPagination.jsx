"use client";

import { Box, Button, useTheme } from "@mui/material";

import { ChevronFirst, ChevronLast } from "lucide-react";

export default function InboxPagination({ pageInfo, onChange }) {
  const theme = useTheme();
  const { number, totalElements, totalPages } = pageInfo;
  const hasPagination = totalElements > 0;

  if (!hasPagination) return null;

  return (
    <Box sx={{ ...theme.layouts.flexContainerCenter, gap: "6px", height: "24px", padding: "30px 0", marginTop: "auto" }}>
      <Button variant="text" disabled={number === 0} onClick={() => onChange(number - 1)}>
        <ChevronFirst size={20} color={theme.palette.etc.text7} strokeWidth={2} />
      </Button>
      {totalPages > 0 &&
        Array.from({ length: totalPages }, (_, i) => (
          <Button
            variant="text"
            sx={{
              ...(i === number
                ? { ...theme.typography.variable.smBold140, textDecoration: "underline" }
                : { ...theme.typography.variable.smRegular140 })
            }}
            key={i}
            onClick={() => onChange(i)}
          >
            {i + 1}
          </Button>
        ))}
      <Button variant="text" disabled={number >= totalPages - 1} onClick={() => onChange(number + 1)}>
        <ChevronLast size={20} color={theme.palette.etc.text7} strokeWidth={2} />
      </Button>
    </Box>
  );
}
