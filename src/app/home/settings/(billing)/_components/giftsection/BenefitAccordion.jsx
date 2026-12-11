"use client";

import { useState } from "react";

import { Box, Collapse, Typography, useTheme } from "@mui/material";
import { ChevronDown, ChevronUp } from "lucide-react";
import useIsMobile from "@/hooks/useIsMobile";

const BenefitAccordion = ({ benefits = [], defaultOpen = false, width = "auto" }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.gray.G12,
        borderRadius: "6px",
        overflow: "hidden",
        width: width,
        flexShrink: 0        
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
          padding: "12px 16px",
          minWidth: "80px"
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
      >
        <Typography
          sx={{
            ...theme.typography.variable.smMedium100,
            fontSize: isMobile ? "0.75rem" : "0.875rem",
            color: theme.palette.etc.text5
          }}
        >
          혜택
        </Typography>
        {open ? (
          <ChevronUp size={16} color={theme.palette.etc.text5} strokeWidth={1.5} />
        ) : (
          <ChevronDown size={16} color={theme.palette.etc.text5} strokeWidth={1.5} />
        )}
      </Box>
      <Collapse in={open}>
        <Box
          component="ul"
          sx={{
            padding: "0 16px 12px 32px",
            margin: 0,
            backgroundColor: theme.palette.gray.G12
          }}
        >
          {benefits.map((benefit, idx) => (
            <Typography
              component="li"
              key={idx}
              sx={{
                ...theme.typography.variable.smRegular120,
                fontSize: isMobile ? "0.75rem" : "0.875rem",
                color: theme.palette.etc.text5,
                mb: "4px",
                "&:last-child": { mb: 0 }
              }}
            >
              {benefit}
            </Typography>
          ))}
        </Box>
      </Collapse>
    </Box>
  );
};

export default BenefitAccordion;