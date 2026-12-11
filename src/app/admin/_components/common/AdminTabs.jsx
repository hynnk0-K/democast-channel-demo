"use client";

import { Tab, Tabs, Typography, useMediaQuery, useTheme } from "@mui/material";

export default function AdminTabs({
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
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const variant = forceFullWidth ? "fullWidth" : isMobile ? "scrollable" : "fullWidth";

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
        px: "30px",
        width: "100%",
        minHeight: 32,
        bgcolor: theme.palette.background.admin,
        borderBottom: isBottomBorder ? `1px solid ${theme.palette.border.line3}` : "none",

        ...(forceFullWidth && {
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

        const isForce = forceFullWidth;

        return (
          <Tab
            key={index}
            disabled={tab.disabled}
            label={
              <Typography
                sx={{
                  color: theme.palette.etc.textBlack,
                  font: selected ? theme.typography.variable.defaultBold140 : theme.typography.variable.defaultRegular140,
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
              pt: "0px",
              pb: "12px",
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
