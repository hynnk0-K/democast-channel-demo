"use client";

import { useRouter } from "next/navigation";

import { Box, Button, Dialog, DialogContent, Typography, useTheme } from "@mui/material";

import useHomeStore from "@/store/homeStore";

export default function TossPaySuccessModal({ open, onClose }) {
  const theme = useTheme();
  const clearPayInfo = useHomeStore(state => state.clearPayInfo);
  const router = useRouter();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      fullWidth={false}
      PaperProps={{
        sx: {
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          margin: 0,
          borderRadius: "16px",
          width: "434px",
          ...theme.layouts.flexColumn,
          overflow: "hidden",
          zIndex: 100,
          [theme.breakpoints.down("md")]: {
            padding: 0,
            top: "auto",
            left: "10px",
            right: "10px",
            bottom: "10px",
            transform: "none",
            width: "auto",
            maxWidth: "100%"
          }
        }
      }}
    >
      <DialogContent sx={{ padding: "20px !important", ...theme.layouts.flexColumn, gap: "12px" }}>
        <Box
          sx={{
            backgroundColor: theme.palette.gray.G12,
            ...theme.layouts.flexColumnCenter,
            gap: "4px",
            padding: "20px 10px",
            borderRadius: "8px"
          }}
        >
          <Typography
            sx={{
              ...theme.typography.variable.xlSemiBold150,
              textAlign: "center",
              whiteSpace: "pre-line",
              [theme.breakpoints.down("md")]: {
                fontSize: "15px"
              }
            }}
          >
            [Standard・개인]
            {"\n"} 월간 정기 구독 상품이 결제되었습니다.
          </Typography>
        </Box>
        <Button
          variant="default"
          onClick={() => {
            onClose();
            clearPayInfo();
            router.push("/home");
          }}
          sx={{ height: "50px" }}
        >
          확인
        </Button>
      </DialogContent>
    </Dialog>
  );
}
