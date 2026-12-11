"use client";

import { Alert, Box, Button, Snackbar, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { X } from "lucide-react";

import useSnackbarStore from "@/store/snackbarStore";

export default function GlobalSnackbar() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const { isAdmin } = useSnackbarStore.getState();
  // 일반 스낵바 상태
  const open = useSnackbarStore(state => state.open);
  const message = useSnackbarStore(state => state.message);
  const severity = useSnackbarStore(state => state.severity);
  const hideSnackbar = useSnackbarStore(state => state.hideSnackbar);

  // 확인 스낵바 상태
  const confirmOpen = useSnackbarStore(state => state.confirmOpen);
  const confirmMessage = useSnackbarStore(state => state.confirmMessage);
  const hideConfirmSnackbar = useSnackbarStore(state => state.hideConfirmSnackbar);
  const handleConfirm = useSnackbarStore(state => state.handleConfirm);

  return (
    <>
      {/* 일반 스낵바 */}
      <Snackbar
        open={open}
        onClose={() => hideSnackbar()}
        autoHideDuration={1500}
        anchorOrigin={{ vertical: isAdmin ? "right" : "center", horizontal: isAdmin ? "right" : "center" }}
        sx={{ marginBottom: "10px", marginRight: "12px" }}
      >
        <Alert
          severity={severity}
          icon={false}
          sx={{
            boxShadow: "0px 8px 15px 0px #00000026",
            marginLeft: isMobile ? 0 : "72px",
            borderRadius: "80px",
            minWidth: "280px",
            textAlign: "center",
            ...theme.layouts.flexContainerCenter,
            ...theme.typography.variable.smRegular140,
            ...(severity === "success" && { backgroundColor: theme.palette.status.info, color: "#fff" }),
            ...(severity === "error" && { backgroundColor: theme.palette.status.error, color: "#fff" }),
            ...(severity === "warning" && { backgroundColor: theme.palette.status.warning, color: "#fff" }),
            ...(severity === "info" && { backgroundColor: theme.palette.status.info, color: "#fff" })
          }}
          variant="filled"
        >
          {message}
        </Alert>
      </Snackbar>

      {/* 확인 스낵바 */}
      <Snackbar
        open={confirmOpen}
        anchorOrigin={{ vertical: isAdmin ? "right" : "center", horizontal: isAdmin ? "right" : "center" }}
        sx={{ marginBottom: "10px" }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            backgroundColor: theme.palette.status.info,
            borderRadius: "80px",
            padding: "10px 12px 10px 24px",
            boxShadow: "0px 8px 15px 0px #00000026",
            marginLeft: isMobile ? 0 : "72px",
            minWidth: "280px"
          }}
        >
          <Typography
            sx={{
              ...theme.typography.variable.smRegular140,
              color: "#fff"
            }}
          >
            {confirmMessage}
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              onClick={handleConfirm}
              sx={{
                minWidth: "auto",
                padding: "6px 16px",
                backgroundColor: "#fff",
                borderRadius: "4px",
                color: "#000",
                ...theme.typography.variable.smMedium100,
                "&:hover": {
                  backgroundColor: "#f5f5f5"
                }
              }}
            >
              확인
            </Button>
            <Box
              onClick={hideConfirmSnackbar}
              sx={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "4px"
              }}
            >
              <X size={20} color="#fff" />
            </Box>
          </Stack>
        </Box>
      </Snackbar>
    </>
  );
}
