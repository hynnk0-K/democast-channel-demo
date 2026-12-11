"use client";

import { Box, Typography } from "@mui/material";

import { keyframes, useTheme } from "@mui/system";

import useThemeStore from "@/store/useThemeStore";

const highlightAnim = keyframes`
  0% { background-size: 0% 80%; }
  100% { background-size: 100% 80%; }
`;

export default function PostSummary({ summary }) {
  const theme = useTheme();
  const mode = useThemeStore(state => state.mode);
  if (!summary) return null;

  const header = "● 핵심포인트";

  const lines = [
    header,
    ...summary
      .replace(/^"|"$/g, "")
      .split(/\n\s*(?=-)|\\n\s*(?=-)/g)
      .map(line => line.trim())
      .filter(line => line.length > 0)
  ];
  let cumulativeDelay = 0;

  return (
    <Box sx={{ marginTop: "-10px" }}>
      {lines.map((line, lineIndex) => {
        const chars = line.split("");

        const charDelayGap = 0.03;
        const highlightDuration = 0.6;

        const totalLineTime = chars.length * charDelayGap + highlightDuration;
        const lineStartDelay = cumulativeDelay;
        cumulativeDelay += totalLineTime;

        const isHeader = lineIndex === 0;

        return (
          <Typography
            key={lineIndex}
            sx={{
              display: "block",
              marginBottom: "8px",
              lineHeight: 1.5,
              color: theme.palette.etc.textBlack
            }}
          >
            {chars.map((char, idx) => {
              const delay = lineStartDelay + idx * charDelayGap;

              return (
                <Box
                  key={idx}
                  component="span"
                  sx={{
                    display: "inline-block",
                    backgroundImage:
                      mode === "DARK"
                        ? "linear-gradient(90deg, rgba(87, 125, 53, 1), rgba(87, 125, 53, 1))"
                        : "linear-gradient(90deg, rgba(153,255,153,1), rgba(153,255,153,1))",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "0 80%",
                    backgroundSize: "0% 80%",
                    animation: `${highlightAnim} 0.1s ease forwards`,
                    animationDelay: `${delay}s`,
                    ...(isHeader ? theme.typography.variable.defaultBold150 : theme.typography.variable.defaultRegular180),
                    color: theme.palette.etc.textBlack
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </Box>
              );
            })}
          </Typography>
        );
      })}
    </Box>
  );
}
