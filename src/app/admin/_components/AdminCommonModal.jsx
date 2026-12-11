"use client";

import Image from "next/image";

import { Box, Button, Modal, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

export default function AdminCommonModal({
  open,
  onClose,
  onConfirm,
  title = "제목",
  content = "컨텐츠",
  type = "alert",
  singleAction = false,
  confirmText = "확인",
  cancelText = "취소",
  textAlign = "center"
}) {
  const theme = useTheme();

  return (
    <Modal open={open} onClose={onClose} aria-labelledby="common-modal-title" aria-describedby="common-modal-description">
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: theme.palette.background.paper,
          borderRadius: "16px",
          minWidth: "434px",
          zIndex: 110,
          overflow: "hidden",
          padding: "20px",
          boxSizing: "border-box",
          ...theme.layouts.flexColumn,
          gap: "12px"
        }}
      >
        <Stack>
          <Typography
            id="common-modal-title"
            sx={{
              ...theme.typography.variable.xlBold100,
              textAlign: "center",
              width: "100%"
            }}
          >
            {title}
          </Typography>
        </Stack>

        <Stack direction="row" sx={{ ...theme.layouts.flexColumnCenter, gap: "10px" }}>
          <Typography
            id="common-modal-description"
            sx={{
              textAlign,
              whiteSpace: "pre-line",
              flexGrow: 1,
              width: "100%",
              padding: "0 10px",
              ...theme.typography.variable.defaultRegular150,
              backgroundColor: type === "alert" ? "#AFAFAF1A" : ""
            }}
          >
            {content?.includes("\\n") ? content.replace(/\\n/g, "\n") : content}
          </Typography>

          <Stack direction="row" sx={{ width: "100%", ...theme.layouts.flexContainerEnd, gap: "10px" }}>
            {!singleAction && type !== "alert" && (
              <Button variant="outlined" onClick={() => onClose(false)}>
                {cancelText}
              </Button>
            )}
            <Button
              variant="default"
              fullWidth={type === "alert"}
              onClick={() => {
                if (onConfirm) onConfirm();
                onClose(false);
              }}
              sx={{ height: "50px", borderRadius: "8px" }}
            >
              {confirmText}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
}
