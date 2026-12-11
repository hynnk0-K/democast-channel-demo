"use client";

import { Box, Chip } from "@mui/material";

export const CATEGORIES = [
  "서비스 소개·이용 방법",
  "구매/환불",
  "판매회원",
  "채널 상품",
  "오류 및 피해접수",
  "상담",
  "가입·관리",
  "통신판매업 신고",
  "데모캐스트 콘텐츠"
];

export default function CategoryTabs({ activeCat, setActiveCat, isMobile = false }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: isMobile ? "nowrap" : "wrap",
        gap: 1.1,
        mb: isMobile ? 0 : 2,
        overflowX: "auto",
        justifyContent: isMobile ? "flex-start" : "space-between",
        pl: isMobile ? "22px" : 0,
        "&::-webkit-scrollbar": { display: "none" }
      }}
    >
      {CATEGORIES.map(cat => {
        const active = cat === activeCat;
        return (
          <Chip
            key={cat}
            label={cat}
            onClick={() => setActiveCat(cat)}
            sx={theme => ({
              borderRadius: "8px",
              fontSize: isMobile ? 12 : 14,
              fontWeight: 500,
              height: 30,
              flex: "1 1 auto",
              maxWidth: "fit-content",
              px: 0,
              bgcolor: active ? theme.palette.primary.main : "transparent",
              color: active ? "#fff" : "#666",
              border: active ? "none" : `1px solid ${theme.palette.gray?.G22}`,
              "&:hover": {
                bgcolor: active ? theme.palette.primary.main : theme.palette.gray?.G8
              },
              "& .MuiChip-label": {
                px: "17px",
                py: 0
              }
            })}
          />
        );
      })}
    </Box>
  );
}
