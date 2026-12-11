// app/home/settings/(billing)/_components/ConfirmModal.jsx
"use client";

import { Button, Dialog, DialogContent, Stack, Typography, useTheme } from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";

export default function ConfirmModal({ open, onClose, title, message }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      fullWidth={false}
      PaperProps={{
        sx: {
          borderRadius: "16px",
          width: isMobile ? "calc(100% - 40px)" : "400px",
          maxWidth: isMobile ? "calc(100% - 40px)" : "400px",
          margin: 0,
          overflow: "hidden", 
          ...(isMobile && {
            position: "fixed",
            bottom: 10,
            left: "50%",
            right: "auto",
            transform: "translateX(-50%)"
          }),
        }
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        <Stack sx={{ gap: "16px", alignItems: "center", p: "20px" }}>
          <Stack
            sx={{
              gap: "10px",
              p: "18px 14px",
              alignItems: "center",
              borderRadius: "12px",
              textAlign: "center",
              bgcolor: theme.palette.gray.G12,
              width: "100%"
            }}
          >
            <Typography sx={{ ...theme.typography.variable.xlBold100, fontSize: isMobile ? "15px" : "auto", color: theme.palette.etc.text5 }}>
              {title}
            </Typography>

            <Typography
              sx={{
                ...theme.typography.variable.defaultMedium150,
                fontSize: "14px",
                lineHeight: "180%",
                color: theme.palette.etc.text5,
                whiteSpace: "pre-line" 
              }}
            >
              {message}
            </Typography>
          </Stack>

          <Button
            variant="contained"
            fullWidth
            sx={{
              ...theme.typography.variable.defaultMedium100,
              fontSize: isMobile ? "0.75rem" : "1rem",
              height: isMobile ? "50px" : "52px",
              borderRadius: "12px",
              backgroundColor: theme.palette.brand.primary,
              color: "#fff",
              "&:hover": { backgroundColor: theme.palette.brand.primary }
            }}
            onClick={onClose}
          >
            확인
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
