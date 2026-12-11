"use client";

import { useState } from "react";

import { Accordion, AccordionDetails, AccordionSummary, useTheme } from "@mui/material";
import { ChevronDown } from "lucide-react";

import useIsMobile from "@/hooks/useIsMobile";

import MySentGiftsSection from "./MySentGiftsSection";
import ReceivedGiftsSection from "./ReceivedGiftsSection";

const GiftSection = ({ onUseSuccess }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = useState(false);

  return (
    <Accordion
      expanded={expanded}
      onChange={() => setExpanded(!expanded)}
      disableGutters
      elevation={0}
      sx={{ "&::before": { display: "none" } }}
    >
      <AccordionSummary
        sx={{
          ...theme.typography.variable.lgBold100,
          fontSize: isMobile ? "0.875rem" : "1.125rem",
          borderBottom: isMobile ? theme.presets.createBorder() : "none",
          padding: isMobile ? "16px 0" : "26px 0",
          minHeight: "auto",
          margin: 0,
          backgroundColor: "transparent",
          "& .MuiAccordionSummary-content": { margin: 0, padding: 0, minHeight: "auto" },
          boxSizing: "border-box"
        }}
        expandIcon={<ChevronDown strokeWidth={1.5} size={isMobile ? 20 : 24} color={theme.palette.etc.textBlack} />}
      >
        선물함
      </AccordionSummary>
      <AccordionDetails sx={{ padding: isMobile ? "0 0 12px" : "0" }}>
        {/* 받은 선물 섹션 */}
        <ReceivedGiftsSection onUseSuccess={onUseSuccess} />

        {/* My 선물하기 섹션 */}
        <MySentGiftsSection />
      </AccordionDetails>
    </Accordion>
  );
};

export default GiftSection;