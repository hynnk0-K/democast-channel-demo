"use client";

import { Box, Button, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronFirst, ChevronLast } from "lucide-react";

export default function CustomPagination({ currentPage, totalPages, onPageChange, isMobile: isMobileProp }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const pageGroupSize = isMobile ? 3 : 10;

  const currentGroup = Math.floor((currentPage - 1) / pageGroupSize);
  const groupStart = currentGroup * pageGroupSize + 1;
  const groupEnd = Math.min(groupStart + pageGroupSize - 1, totalPages);

  const pageNumbers = [];
  for (let i = groupStart; i <= groupEnd; i++) {
    pageNumbers.push(i);
  }

  // 이전/다음 페이지 가능 여부
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  // 1씩 이동
  const goToPrev = () => {
    if (hasPrev) {
      onPageChange(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (hasNext) {
      onPageChange(currentPage + 1);
    }
  };

  if (totalPages <= 0) return null;

  return (
    <Box 
      sx={{ 
        ...theme.layouts.flexContainerCenter, 
        gap: isMobile ? "26px" : "6px",
        height: isMobile ? "24px" : "20px", 
        marginTop: "auto" 
      }}
    >
      <Button 
        variant="text" 
        disabled={!hasPrev}  // 첫 페이지면 비활성화
        onClick={goToPrev}
        sx={{
          minWidth: "24px",
          maxWidth: "24px",
          width: "24px",
          height: "24px",
          p: 0
        }}
      >
        <ChevronFirst size={24} color={theme.palette.etc.text7} strokeWidth={2} />
      </Button>

      {pageNumbers.map(pageNum => {
        const isSelected = pageNum === currentPage;
        
        return (
          <Button
            variant="text"
            sx={{
              minWidth: isMobile ? "20px" : "18px",
              maxWidth: isMobile ? "20px" : "18px",
              width: isMobile ? "20px" : "18px",
              height: "20px",
              p: 0,
              borderRadius: isMobile ? "4px" : 0,
              ...(isSelected
                ? isMobile 
                  ? {
                      // 모바일: 배경색 채우기
                      ...theme.typography.variable.smBold140,
                      color: theme.palette.border.line5,
                      bgcolor: theme.palette.gray.G20,
                      "&:hover": {
                        backgroundColor: theme.palette.border.line5
                      }
                    }
                  : {
                      // 웹: 밑줄
                      ...theme.typography.variable.smBold140, 
                      textDecoration: "underline",
                      color: theme.palette.border.line5
                    }
                : { 
                    ...theme.typography.variable.smRegular140,
                    color: theme.palette.etc.text7
                  })
            }}
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
          >
            {pageNum}
          </Button>
        );
      })}

      <Button 
        variant="text" 
        disabled={!hasNext}  // 마지막 페이지면 비활성화
        onClick={goToNext}
        sx={{
          minWidth: "24px",
          maxWidth: "24px",
          width: "24px",
          height: "24px",
          p: 0
        }}
      >
        <ChevronLast size={24} color={theme.palette.etc.text7} strokeWidth={2} />
      </Button>
    </Box>
  );
}