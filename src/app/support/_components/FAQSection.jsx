"use client";

import { useMemo } from "react";

import { Accordion, AccordionDetails, AccordionSummary, Stack, Typography } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronDown } from "lucide-react";

export default function FAQSection({ sections, keyword }) {
  const isMobile = useIsMobile();
  const filteredSections = useMemo(() => {
    if (!sections) return [];
    const k = keyword.trim().toLowerCase();
    if (!k) return sections;

    return sections
      .map(sec => {
        const titleHit = sec.title.toLowerCase().includes(k);
        const itemsHit = sec.items.filter(it => it.q.toLowerCase().includes(k) || it.a.toLowerCase().includes(k));
        if (titleHit) return sec;
        if (itemsHit.length) return { ...sec, items: itemsHit };
        return null;
      })
      .filter(Boolean);
  }, [sections, keyword]);

  if (!filteredSections.length) {
    return <Typography sx={{ color: "#999", textAlign: "center", py: 6 }}>검색 결과가 없어요.</Typography>;
  }

  // 모바일 레이아웃
  if (isMobile) {
    return (
      <Stack spacing={0}>
        {filteredSections.map((sec, idx) => {
          const summaryHeight = idx === 0 ? "40px" : "60px";
          const contentHeight = idx === 0 ? "40px" : "60px";
          const isLast = idx === filteredSections.length - 1;

          return (
            <Accordion
              key={`${sec.title}-${idx}`}
              disableGutters
              elevation={0}
              sx={{
                "&:before": { display: "none" },
                margin: 0,
                marginBottom: !isLast ? "10px" : 0,
                "&.Mui-expanded": {
                  margin: 0,
                  marginBottom: !isLast ? "10px" : 0
                }
              }}
            >
              <AccordionSummary
                expandIcon={<ChevronDown strokeWidth={1.5} size={20} stroke="var(--text-G7)" />}
                sx={theme => ({
                  px: 0,
                  py: 0,
                  minHeight: summaryHeight,
                  height: summaryHeight,
                  borderBottom: `1px solid ${theme.palette.border.line3}`,
                  "&.Mui-expanded": {
                    minHeight: summaryHeight,
                    height: summaryHeight
                  },
                  "& .MuiAccordionSummary-content": {
                    my: 0,
                    height: contentHeight,
                    minHeight: contentHeight,
                    display: "flex",
                    alignItems: "center"
                  },
                  "& .MuiAccordionSummary-content.Mui-expanded": {
                    my: 0,
                    height: contentHeight,
                    minHeight: contentHeight,
                    display: "flex",
                    alignItems: "center"
                  }
                })}
              >
                <Typography sx={theme => ({ fontSize: 16, fontWeight: 700, color: theme.palette.etc.textBlack })}>
                  {sec.title}
                </Typography>
              </AccordionSummary>

              <AccordionDetails sx={{ px: 0, pt: "10px", pb: 0 }}>
                <Stack spacing="10px">
                  {sec.items.map((it, i2) => (
                    <Stack key={`${it.q}-${i2}`} spacing={0.6}>
                      <Typography
                        sx={theme => ({ fontSize: isMobile ? 14 : 16, fontWeight: 500, color: theme.palette.etc.textBlack })}
                      >
                        {it.q}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="flex-start">
                        <Typography sx={{ fontSize: isMobile ? 12 : 14, lineHeight: 1.7 }}>•</Typography>
                        <Typography
                          sx={theme => ({
                            fontSize: isMobile ? 12 : 14,
                            color: theme.palette.etc.textBlack,
                            lineHeight: 1.7
                          })}
                        >
                          {it.a}
                        </Typography>
                      </Stack>
                    </Stack>
                  ))}
                </Stack>
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Stack>
    );
  }

  // 웹 레이아웃
  return (
    <Stack spacing={0}>
      {filteredSections.map((sec, idx) => (
        <Accordion
          key={`${sec.title}-${idx}`}
          disableGutters
          elevation={0}
          sx={{
            "&:before": { display: "none" },
            "&.Mui-expanded": {
              margin: 0
            }
          }}
        >
          <AccordionSummary
            expandIcon={<ChevronDown strokeWidth={1.5} size={20} stroke="var(--text-G7)" />}
            sx={theme => ({
              px: 0,
              py: 1.6,
              minHeight: 56,
              borderBottom: `1px solid ${theme.palette.border.line3}`,
              "&.Mui-expanded": {
                minHeight: 56
              },
              "& .MuiAccordionSummary-content": {
                my: 0
              },
              "& .MuiAccordionSummary-content.Mui-expanded": {
                my: 0
              }
            })}
          >
            <Typography sx={theme => ({ fontSize: 20, fontWeight: 700, color: theme.palette.etc.textBlack })}>
              {sec.title}
            </Typography>
          </AccordionSummary>

          <AccordionDetails sx={{ px: 0, pt: 2, pb: 2 }}>
            <Stack spacing={1.2}>
              {sec.items.map((it, i2) => (
                <Stack key={`${it.q}-${i2}`} spacing={0.6}>
                  <Typography sx={theme => ({ fontSize: 16, fontWeight: 500, color: theme.palette.etc.textBlack })}>
                    {it.q}
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography sx={theme => ({ fontSize: 14, color: theme.palette.etc.textBlack, lineHeight: 1.7 })}>
                      •
                    </Typography>
                    <Typography
                      sx={theme => ({
                        fontSize: 14,
                        color: theme.palette.etc.textBlack,
                        lineHeight: 1.7
                      })}
                    >
                      {it.a}
                    </Typography>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </AccordionDetails>
        </Accordion>
      ))}
    </Stack>
  );
}
