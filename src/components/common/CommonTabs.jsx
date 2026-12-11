"use client";

import { Tab, Tabs, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

export default function CommonTabs({
  tabItems,
  selectedTab,
  onChange,
  gap,
  width,
  isBottomBorder = false,
  height,
  labelSx,
  tabSx,
  forceFullWidth = false
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const forceOnThisDevice = isMobile && forceFullWidth;
  const variant = forceOnThisDevice ? "fullWidth" : isMobile ? "scrollable" : "fullWidth";

  // const variant = forceFullWidth ? "fullWidth" : isMobile ? "scrollable" : "fullWidth";

  return (
    <Tabs
      value={selectedTab}
      onChange={onChange}
      variant={variant}
      scrollButtons={false}
      TabIndicatorProps={{
        sx: { backgroundColor: theme.palette.etc.textBlack }
      }}
      sx={{
        width: "100%",
        minHeight: 32,
        borderBottom: isBottomBorder ? `1px solid ${theme.palette.border.line3}` : "none",

        ...(forceOnThisDevice && {
          "& .MuiTabs-scroller": {
            overflowX: "hidden !important"
          }
        }),

        "&::-webkit-scrollbar": {
          display: "none"
        },
        scrollbarWidth: "none",
        msOverflowStyle: "none",

        "& .MuiTabs-flexContainer": {
          gap
        }
      }}
    >
      {tabItems.map((tab, index) => {
        const selected = selectedTab === index;

        const isForce = forceOnThisDevice;

        return (
          <Tab
            key={index}
            disabled={tab.disabled}
            label={
              <Typography
                sx={{
                  color: theme.palette.etc.textBlack,
                  font: selected ? theme.typography.variable.defaultBold140 : theme.typography.variable.defaultRegular140,
                  fontSize: isMobile ? "15px" : "1rem",
                  whiteSpace: "nowrap",
                  ...(typeof labelSx === "function" ? labelSx(theme, { selected, index }) : labelSx || {})
                }}
              >
                {tab.title}
              </Typography>
            }
            sx={{
              color: theme.palette.etc.textBlack,
              maxWidth: width,
              minWidth: 0,
              minHeight: height || 32,
              py: "5.5px",
              textTransform: "none",

              ...(typeof tabSx === "function" ? tabSx(theme, { selected, index }) : tabSx || {}),

              ...(isForce && {
                flex: 1,
                maxWidth: "none"
              }),

              ...(!isForce && {
                [theme.breakpoints.down("md")]: {
                  flex: "0 0 auto",
                  width: "auto",
                  minWidth: "110px !important",
                  height: "32px",
                  px: "12px"
                }
              })
            }}
          />
        );
      })}
    </Tabs>
  );
}
