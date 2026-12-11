"use client";

import { useState } from "react";

import { Box, Divider, Stack, Typography } from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";


export default function AccordionImgSection({ title, content, onPageChange }) {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);


  return (
    <Stack sx={{ width: "100%" }}>
      {/* Header */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ cursor: "pointer", py: 2 }}
        onClick={() => setOpen(!open)}
      >
        <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "defaultBold100" : "xlBold100"] })}>{title}</Typography>

        <ExpandMoreIcon
          sx={{
            transition: "0.25s ease",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            color: "#000",
            fontSize: 24
          }}
        />
      </Stack>

      <Divider />

      {/* Body */}
      {open && (
          <Stack spacing={2} sx={theme => ({ py: isMobile ? 0 : 2, pt: isMobile ? 2 : 0 })}>

          <Box sx={theme => ({ borderRadius: "10px" })}>
            {Array.isArray(content) ? (
              content.map((html, i) => (
                <Typography
                  key={i}
                  sx={theme => ({
                    ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"],
                    whiteSpace: "pre-line",
                    "& img": {
                      maxWidth: "100%",
                      height: "auto",
                      display: "block",
                      margin: "10px auto"
                    }
                  })}
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              ))
            ) : (
              <Typography
                sx={theme => ({
                  ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"],
                  whiteSpace: "pre-line",
                  "& img": {
                    maxWidth: "100%",
                    height: "auto",
                    display: "block",
                    margin: "10px auto",
                    borderRadius: "10px"
                  }
                })}
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}
          </Box>
        </Stack>
      )}
    </Stack>
  );
}
