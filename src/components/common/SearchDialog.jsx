"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import { Box, Dialog, DialogContent, InputAdornment, Stack, TextField, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";
import { devLog } from "@/utils/log";

import BottomListSheet from "./BottomListSheet";

export default function SearchDialog() {
  const theme = useTheme();
  const isSearchModalState = useHomeStore(state => state.isSearchModalState);
  const closeSearchModal = useHomeStore(state => state.closeSearchModal);
  const openPostModal = useHomeStore(state => state.openPostModal);
  const inputRef = useRef(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    setData([]);
  }, [isSearchModalState]);

  if (!isSearchModalState) return null;

  const handleSearch = async () => {
    const value = inputRef.current?.value;
    if (!value.trim()) return useSnackbarStore.getState().showSnackbar("검색어를 입력해주세요.");
    setLoading(true);
    try {
      const res = await api.get("/search", {
        params: { channelName: value }
      });

      if (res?.data.returnCode === 200) {
        setData(res?.data?.data.channelList ?? []);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      devLog("error", "🔻 검색 실패", error);
    }
  };

  const handleKeyDown = e => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const content = (
    <Stack
      sx={{
        height: "100%",
        ...(isMobile && {
          height: "580px"
        })
      }}
    >
      <TextField
        inputRef={inputRef}
        autoFocus
        fullWidth
        placeholder="채널과 콘텐츠를 검색해보세요."
        onKeyDown={handleKeyDown}
        sx={{
          width: "100%",
          flexShrink: 0,
          "& .MuiOutlinedInput-root": {
            ...theme.layouts.flexAlignCenter,
            gap: "20px",
            height: "70px",
            padding: "20px",
            borderBottom: theme.presets.createBorder("#DCDFE6"),
            ...theme.typography.variable.lgRegular140,
            borderRadius: 0
          },
          "& fieldset": {
            border: "none !important"
          },
          "&:hover fieldset": {
            border: "none !important"
          },

          "&:hover": {
            outline: "none !important",
            boxShadow: "none !important"
          },
          "& .MuiInputBase-input": {
            padding: "0 !important",
            color: theme.palette.etc.text12,
            ...theme.typography.variable.lgRegular140
          }
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Image alt="검색" src={"/icon-search-gray.svg"} width={20} height={20} />
            </InputAdornment>
          )
        }}
      />

      {loading ? (
        <Box></Box>
      ) : (
        <Box sx={{ ...theme.layouts.flexColumn, flexGrow: 1, overflowY: "auto" }}>
          {data.length === 0 && !inputRef.current?.value?.trim() && (
            <Typography
              sx={{
                margin: "auto",
                textAlign: "center",
                ...theme.typography.variable.xxxxlBold140,
                color: "#E1E1E1",
                ...(isMobile && { margin: "108px auto auto" })
              }}
            >
              시장 트랜드,
              <br />
              전문가 인사이트,
              <br />
              핵심 전략까지 한눈에!
              <br />
              지금 검색해보세요.
            </Typography>
          )}

          {/* 검색 후 결과 없음 */}
          {data.length === 0 && inputRef.current?.value?.trim() && (
            <Typography
              sx={{
                margin: "auto",
                textAlign: "center",
                ...theme.typography.variable.xxxxlBold140,
                color: "#E1E1E1"
              }}
            >
              검색 결과가 없습니다.
            </Typography>
          )}

          {data.length > 0 && (
            <Stack sx={{ flexGrow: 1, paddingTop: "20px" }}>
              {data.map(v => (
                <Box
                  key={v.postId}
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "10px 30px",
                    cursor: "pointer",
                    transition: "background-color 0.1s ease",
                    "&:hover": { backgroundColor: theme.palette.gray.G12 },
                    justifyContent: "flex-start"
                  }}
                  onClick={() => {
                    openPostModal(`/post/${v.postId}`);
                  }}
                >
                  <Box
                    sx={{
                      width: "40px",
                      height: "40px",
                      position: "relative",
                      borderRadius: "10px",
                      overflow: "hidden",
                      flexShrink: 0
                    }}
                  >
                    <Image
                      src={
                        v.image
                          ? v.image.startsWith("https") || v.image.startsWith("/")
                            ? v.image
                            : atob(v.image)
                          : "/img-channel-default.png"
                      }
                      alt="프로필 아이콘"
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                  <Box sx={{ ...theme.layouts.flexColumn, gap: "6px" }}>
                    <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                      <Typography
                        className="text-max-2line"
                        sx={{
                          ...theme.typography.variable.smMedium120
                        }}
                      >
                        {v.userDisplayName ? `${v.channelName},${v.userDisplayName}` : v.channelName}
                      </Typography>

                      {v.userGrade === 2 && <Image src="/icon-premium-badge.svg" alt="유료회원뱃지" width={14} height={14} />}
                    </Box>
                    <Typography sx={{ ...theme.typography.variable.fix15Regular120 }}>{v.title}</Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          )}
        </Box>
      )}
    </Stack>
  );

  if (isMobile) {
    return (
      <BottomListSheet open={isSearchModalState} onClose={closeSearchModal} maxHeight="80svh">
        {content}
      </BottomListSheet>
    );
  }

  return (
    <Dialog
      open={isSearchModalState}
      onClose={closeSearchModal}
      PaperProps={{
        sx: {
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          ...theme.layouts.flexColumn,
          margin: 0,
          overflow: "hidden",
          zIndex: 60,
          width: "600px",
          height: "600px",
          borderRadius: "20px"
        }
      }}
      sx={{ zIndex: 60 }}
    >
      <DialogContent sx={{ position: "relative", margin: 0, padding: 0, ...theme.layouts.flexColumn, height: "100%" }}>
        {content}
      </DialogContent>
    </Dialog>
  );
}
