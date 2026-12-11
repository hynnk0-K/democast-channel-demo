"use client";

import { Box, MenuItem, Select, Tab, Tabs, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

export default function ResponsiveTabs({ tabItems, selectedTab, onChange }) {
  const theme = useTheme();
  const isMobile = useIsMobile(); // sm 이하를 모바일로 간주

  return (
    <Box sx={{ width: "100%" }}>
      {isMobile ? (
        <Select
          fullWidth
          value={selectedTab}
          onChange={e => onChange(null, e.target.value)}
          size="small"
          sx={{
            bgcolor: "#fff",
            borderRadius: "6px",
            mb: 1
          }}
        >
          {tabItems.map((tab, index) => (
            <MenuItem key={index} value={index} disabled={tab.disabled}>
              {tab.title}
            </MenuItem>
          ))}
        </Select>
      ) : (
        <Tabs
          value={selectedTab}
          onChange={onChange}
          variant="fullWidth"
          TabIndicatorProps={{
            sx: { backgroundColor: theme.palette.text.primary }
          }}
          sx={{
            borderBottom: "1px solid #e0e0e0",
            width: "100%"
          }}
        >
          {tabItems.map((tab, index) => (
            <Tab
              key={index}
              disabled={tab.disabled}
              label={
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    fontWeight: selectedTab === index ? 700 : 500,
                    whiteSpace: "nowrap",
                    color: theme.palette.text.primary
                  }}
                >
                  {tab.title}
                </Typography>
              }
              sx={{
                flexGrow: 1
              }}
            />
          ))}
        </Tabs>
      )}
    </Box>
  );
}
