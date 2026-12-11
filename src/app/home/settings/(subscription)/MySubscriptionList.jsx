"use client";

import { useMemo } from "react";
import Image from "next/image";

import {
  Box,
  Stack,
  Typography,
  useTheme,
  Dialog,
  DialogContent,
  Button
} from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";

export default function MySubscriptionList({
  search,
  item,
  onChangeSearch,
  onSelect,
  open = false,
  onClose,
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const filtered = useMemo(() => {
    if (!search?.trim()) return item || [];
    const q = search.toLowerCase();
    return (item || []).filter((it) =>
      `${it.channelName || ""}${it.userDisplayName || ""}${it.channelUserDisplayName || ""}${it.handle || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [search, item]);

  const ListContent = (
    <>
      {filtered.length === 0 ? (
        <Typography
          sx={{
            textAlign: "center",
            padding: "20px 0",
            color: theme.palette.etc.text8
          }}
        >
          검색 결과가 없습니다
        </Typography>
      ) : (
        <Stack sx={{ gap: isMobile ? "4px" : "0" }}>
          {filtered.map((it) => (
            <Box
              key={it.subscribeId}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: isMobile ? "12px" : "12px",
                padding: isMobile ? "12px 16px" : "10px 30px",
                cursor: "pointer",
                transition: "background-color 0.1s ease",
                "&:hover": { backgroundColor: theme.palette.gray.G12 }
              }}
              onClick={() => {
                onSelect?.(it);
                if (isMobile) onClose?.();
              }}
            >
                <Box
                  sx={{
                    width: isMobile ? 40 : 40,
                    height: isMobile ? 40 : 40,
                    borderRadius: isMobile ? "10px" : "6px",
                    overflow: "hidden",
                    position: "relative",
                    flexShrink: 0,
                    backgroundColor: theme.palette.gray.G14
                  }}
                >
                  <Image
                    src={it.channelImage || "/img-channel-default.png"}
                    alt="채널이미지"
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </Box>

              <Stack sx={{ gap: "6px", minWidth: 0, flex: 1 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    minWidth: 0
                  }}
                >
                  <Typography
                    sx={{
                      ...theme.typography.variable.defaultMedium120,
                      fontSize: isMobile ? "14px" : "14px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}
                  >
                    {it.channelUserDisplayName
                      ? `${it.channelName}, ${it.channelUserDisplayName}`
                      : it.channelName}
                  </Typography>

                  {it.userGrade === 2 && (
                    <Image
                      src="/icon-premium-badge.svg"
                      alt="유료회원뱃지"
                      width={14}
                      height={14}
                      style={{ flexShrink: 0 }}
                    />
                  )}
                </Box>

                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular120,
                    fontSize: isMobile ? "12px" : "12px",
                    color: theme.palette.etc.text7,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}
                >
                  {it.handle}
                </Typography>
              </Stack>
            </Box>
          ))}
        </Stack>
      )}
    </>
  );

  if (!isMobile) {
    return (
      <Box
        sx={{
          position: "absolute",
          top: "40px",
          left: 0,
          width: "100%",
          backgroundColor: theme.palette.background.paper,
          borderRadius: "10px",
          border: theme.presets.createBorder(),
          padding: "20px 0",
          maxHeight: "550px",
          overflowY: "auto",
          zIndex: 20,
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
        }}
      >
        {ListContent}
      </Box>
    );
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: "20px",
          maxWidth: "600px",
          width: "calc(100% - 20px)",
          height: "100%",
          maxHeight: "640px",
          margin: 0,
          position: "fixed",
          bottom: 10,
          left: "50%",
          transform: "translateX(-50%)"
        }
      }}
    >
      <DialogContent sx={{ p: 0, display: "flex", flexDirection: "column", height: "100%" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            pt: 1.5,
            pb: 1
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 4,
              bgcolor: "grey.300",
              borderRadius: 2
            }}
          />
        </Box>

        <Box sx={{ px: "16px", pb: "12px" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              height: "44px",
              px: "10px",
              borderRadius: "10px",
              border: theme.presets.createBorder(),
              backgroundColor: theme.palette.background.paper,
            }}
          >
            <Image
              src="/icon-search-gray.svg" 
              alt="검색"
              width={16}
              height={16}
              style={{ flexShrink: 0 }}
            />

            {/* 검색 input */}
            <input
              className="input-base"
              type="text"
              placeholder="채널명, 필명 검색"
              value={search}
              onChange={(e) => onChangeSearch?.(e.target.value)}
              autoFocus
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                fontSize: "14px",
                backgroundColor: "transparent",
              }}
            />
          </Box>
        </Box>


        <Box sx={{ flex: 1, overflowY: "auto" }}>
          {ListContent}
        </Box>

        <Box sx={{ p: "20px" }}>
          <Button
            fullWidth
            variant="contained"
            onClick={onClose}
            sx={{
              height: "48px",
              backgroundColor: theme.palette.brand.primary,
              borderRadius: "10px",
              ...theme.typography.variable.defaultBold100,
              fontSize: "14px",
              "&:hover": { backgroundColor: theme.palette.brand.primary }
            }}
          >
            선택하기
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
