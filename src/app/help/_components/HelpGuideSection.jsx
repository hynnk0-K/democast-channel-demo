"use client";

import { useState } from "react";

import { Box, Divider, Stack, Typography } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { Minus, Plus } from "lucide-react";

export default function HelpGuideSection({ title, description, linkText, onClick }) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <Stack spacing={"12px"}>
      <Stack direction={"row"} justifyContent={"space-between"} alignItems="center">
        <Typography
          sx={theme => ({
            ...(isMobile ? theme.typography.variable.defaultBold100 : theme.typography.variable.xlBold100)
          })}
        >
          {title}
        </Typography>

        <Box
          sx={theme => ({
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            width: isMobile ? "18px" : "28px",
            height: isMobile ? "18px" : "28px",
            backgroundColor: theme.palette.brand.primary,
            borderRadius: isMobile ? "4px" : "6px",
            ...theme.layouts.flexContainerCenter
          })}
          onClick={() => setOpen(prev => !prev)}
          aria-label="toggle link text"
        >
          {open ? <Minus color="#fff" size={isMobile ? 16 : 22} /> : <Plus color="#fff" size={isMobile ? 16 : 22} />}
        </Box>
      </Stack>

      <Divider />

      <Stack spacing={"10px"}>
        <Typography
          sx={theme => ({
            ...(isMobile ? theme.typography.variable.smMedium130 : theme.typography.variable.defaultMedium100),
            whiteSpace: "pre-line"
          })}
        >
          {description}
        </Typography>

        {open && (
          <Typography
            onClick={onClick}
            sx={theme => ({
              ...(isMobile ? theme.typography.variable.fix13Medium100 : theme.typography.variable.defaultMedium100),
              color: theme.palette.brand.primary,
              cursor: "pointer"
            })}
          >
            {linkText}
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}
