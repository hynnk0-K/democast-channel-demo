"use client";

import { Box, Button, Modal, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

const MESSAGE_MAP = {
  channelId: "채널명을 선택해 주세요.",
  categoryId: "카테고리를 선택해 주세요.",
  commentYn: "댓글 설정을 선택해 주세요.",
  membershipType: "열람권한을 선택해 주세요.",
  openYn: "공개여부를 선택해 주세요.",
  overContent: "일반채널은 280자까지만 작성할 수 있습니다."
};

export default function RequiredCheckModal({ open, onClose, errorKey }) {
  const theme = useTheme();
  const message = MESSAGE_MAP[errorKey] || "";

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: theme.palette.background.default,
          borderRadius: "16px",
          minWidth: "400px",
          zIndex: 30,
          overflow: "hidden",
          padding: "20px",
          [theme.breakpoints.down("md")]: {
            top: "auto",
            minWidth: "370px",
            bottom: "55px",
            transform: "translateX(-50%)"
          }
        }}
      >
        <Stack sx={{ gap: "20px" }}>
          <Box
            sx={{
              ...theme.layouts.flexContainerCenter,
              backgroundColor: theme.palette.gray.G12,
              borderRadius: "10px",
              height: "100px"
            }}
          >
            <Typography sx={{ ...theme.typography.variable.lgRegularFixed22 }}>{message}</Typography>
          </Box>

          <Button variant="default" onClick={onClose} sx={{ height: "50px" }}>
            확인
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
}
