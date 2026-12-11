"use client";

import { useState } from "react";

import Image from "next/image";

import { Box, Divider, Stack, Typography, useTheme } from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import useIsMobile from "@/hooks/useIsMobile";


export default function AccordionSection({ title, content, image, linkText, onPageChange }) {
  const theme = useTheme();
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
          <Box sx={theme => ({ p: "10px 20px", borderRadius: "10px", bgcolor: theme.palette.gray.G12})}>
            {Array.isArray(content) ? (
              content.map((html, i) => (
                <Typography
                  key={i}
                  sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular150"], whiteSpace: "pre-line" })}
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              ))
            ) : (
              <Typography
                sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular150" : "defaultRegular160"], whiteSpace: "pre-line" })}
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}
          </Box>

          {image && (
            <Box
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                justifyContent: "space-between",
                alignItems: isMobile ? "center" : "stretch",
                gap: isMobile ? '42px' : 1
              }}
            >
              <Image
                src={image}
                alt="guide"
                width={isMobile ? 200 : 283}
                height={isMobile ? 165 : 233}
                style={{
                  width: "100%",
                  height: "auto",
                  maxWidth: isMobile ? "200px" : "283px"
                }}
              />
              <Box
                sx={{
                  width: "100%",
                  height: "64px",
                  m: isMobile ? 0 : "auto 40px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: `1px solid ${theme.palette.border.line3}`,
                  borderBottom: `1px solid ${theme.palette.border.line3}`,
                  cursor: onPageChange ? "pointer" : "default"
                }}
                onClick={onPageChange ? () => onPageChange() : undefined}
              >
                <Typography sx={theme => ({ ...theme.typography.variable[isMobile ? "smRegular100" : "defaultRegular100"] })}>{linkText}</Typography>
                <Image src={"/icon-arrow-right.svg"} alt="icon-arrow-right" width={16} height={16} />
              </Box>
            </Box>
          )}
        </Stack>
      )}
    </Stack>
  );
}
