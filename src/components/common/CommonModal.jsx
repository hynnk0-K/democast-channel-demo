"use client";

import Image from "next/image";

import { Box, Button, Modal, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

export default function CommonModal({
  open,
  onClose,
  onConfirm,
  title = "제목",
  content = "컨텐츠",
  type = "confirm",
  singleAction = false,
  showCloseIcon,
  confirmText = "확인",
  cancelText = "취소"
}) {
  const theme = useTheme();
  const shouldShowClose = typeof showCloseIcon === "boolean" ? showCloseIcon : type !== "alert";

  const isMobile = useIsMobile();

  return (
    <Modal
      open={open}
      onClose={() => onClose(false)}
      aria-labelledby="common-modal-title"
      aria-describedby="common-modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: theme.palette.background.paper,
          borderRadius: "16px",
          minWidth: "420px",
          zIndex: 110,
          overflow: "hidden",
          [theme.breakpoints.down("md")]: {
            top: "auto",
            minWidth: "370px",
            bottom: "10px",
            transform: "translateX(-50%)"
          }
        }}
      >
        <Stack
          direction="row"
          sx={{
            ...theme.layouts.flexContainerBetween,
            padding: "12px 20px",
            borderBottom: theme.presets.createBorder("#DCDFE6")
          }}
        >
          <Typography
            id="common-modal-title"
            sx={{
              ...theme.typography.variable.defaultBold140,
              // 다른 적용 모달 확인 필요
              textAlign: singleAction ? "left" : type !== "alert" ? "left" : "center",
              width: "100%"
            }}
          >
            {title}
          </Typography>
          {/* {type !== "alert" && ( */}
          {shouldShowClose && (
            <Button
              onClick={() => onClose(false)}
              variant="text"
              sx={{
                width: "20px",
                height: "20px",
                boxSizing: "border-box",
                ...theme.layouts.flexContainerCenter,
                "&:hover": {
                  backgroundColor: "#ddd" // TODO:color
                }
              }}
            >
              <Image src="/icon-close-gray.svg" alt="닫기" width={20} height={20} />
            </Button>
          )}
        </Stack>

        <Stack direction="row" sx={{ ...theme.layouts.flexColumnCenter, gap: "10px", padding: "20px" }}>
          <Typography
            id="common-modal-description"
            sx={{
              whiteSpace: "pre-line",
              flexGrow: 1,
              width: "100%",
              padding: " 20px 40px",
              textAlign: "center",
              ...theme.typography.variable.defaultRegular140,
              backgroundColor: type === "alert" ? "#AFAFAF1A" : "",
              ...(isMobile && {
                fontSize: "15px"
              })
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
              sx={{
                ...(isMobile && {
                  borderRadius: "10px",
                  fontSize: "12px",
                  height: "40px"
                })
              }}
            >
              {confirmText}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
}
