"use client";

import { useCallback, useEffect, useState } from "react";

import Image from "next/image";

import { Box, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import useIsMobile from "@/hooks/useIsMobile";

export default function AdminSendMySubscriptionList({ open, onClose, setValue, userDisplayName }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [searchData, setSearchData] = useState([]); // 검색 결과
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // 필명 검색
  const fetchSearchResults = useCallback(async keyword => {
    if (!keyword?.trim()) {
      setSearchData([]);
      return;
    }

    setHasSearched(true);
    setIsSearching(true);

    try {
      const results = await adminApis.getSearchDisplayName(keyword);
      setSearchData(results.data);
    } catch (error) {
      console.error("필명 검색 실패", error);
      setSearchData([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  // 검색어 변경 시 디바운스 검색
  useEffect(() => {
    if (!open) return;

    if (userDisplayName?.trim()) {
      setIsSearching(true);
    } else {
      setSearchData([]);
      setHasSearched(false);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(() => {
      if (userDisplayName?.trim()) {
        fetchSearchResults(userDisplayName);
      } else {
        setSearchData([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [userDisplayName, open, fetchSearchResults]);

  if (!open || !userDisplayName?.trim()) return null;

  return (
    <Box
      sx={{
        position: "absolute",
        left: 0,
        right: 0,
        top: "40px",
        minWidth: "350px",
        backgroundColor: theme.palette.background.paper,
        borderRadius: "10px",
        border: theme.presets.createBorder(),
        maxHeight: "400px",
        overflowY: "auto",
        zIndex: 30,
        padding: "6px 0",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        ...(isMobile && {
          minWidth: "266px"
        })
      }}
    >
      {isSearching ? (
        <Typography sx={{ textAlign: "center", py: 2, color: theme.palette.etc.text8, fontSize: "1rem" }}>검색 중...</Typography>
      ) : hasSearched && searchData.length === 0 ? (
        <Typography sx={{ textAlign: "center", py: 2, color: theme.palette.etc.text8, fontSize: "1rem" }}>
          검색 결과가 없습니다
        </Typography>
      ) : (
        searchData.map(item => (
          <Box
            key={item.userId}
            sx={{
              ...theme.layouts.flexAlignCenter,
              gap: "12px",
              padding: "10px 30px",
              minHeight: "70px",
              maxHeight: "70px",
              boxSizing: "border-box",
              cursor: "pointer",
              transition: "background-color 0.1s ease",
              "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
              ...(isMobile && {
                padding: "18px 20px",
                minHeight: "56px",
                maxHeight: "56px"
              })
            }}
            onClick={() => {
              setValue("receiverId", item.userId);
              setValue("userDisplayName", item.displayName);
              onClose();
            }}
          >
            {!isMobile && (
              <Box
                sx={{
                  width: isMobile ? "33px" : "40px",
                  height: isMobile ? "33px" : "40px",
                  borderRadius: "10px",
                  overflow: "hidden",
                  position: "relative",
                  flexShrink: 0
                }}
              >
                <Image src={item.imagePath || "/img-channel-default.png"} alt="프로필" fill style={{ objectFit: "cover" }} />
              </Box>
            )}

            <Typography
              sx={{
                ...theme.typography.variable.defaultMedium120,
                ...(isMobile && {
                  fontSize: "14px"
                })
              }}
            >
              {item.displayName}
            </Typography>
          </Box>
        ))
      )}
    </Box>
  );
}
