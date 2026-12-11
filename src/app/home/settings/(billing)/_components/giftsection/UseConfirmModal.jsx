"use client";

import { Stack, Button, Dialog, DialogContent, Typography, useTheme } from "@mui/material";
import dayjs from "dayjs";
import useIsMobile from "@/hooks/useIsMobile";

const UseConfirmModal = ({ open, onClose, gift }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();

  if (!gift) return null;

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
      <DialogContent sx={{ padding: "20px", textAlign: "center",}}>
        <Stack sx={{p: "20px 10px", bgcolor: theme.palette.gray.G12, borderRadius: "8px",  mb: "20px"}}>
          <Typography sx={{ ...theme.typography.variable.xlBold140, fontSize: isMobile ? "15px" : "1.25rem", fontWeight: isMobile ? "400" : "700", color: theme.palette.etc.text1, mb: "16px" }}>
            [받은 선물]
          </Typography>
          <Typography sx={{ ...theme.typography.variable.xlBold140, fontSize: isMobile ? "15px" : "1.25rem", color: theme.palette.etc.text1,  fontWeight: isMobile ? "400" : "700", mb: "8px" }}>
            `{gift.productName}` 선물을 사용하였습니다.
          </Typography>
        </Stack>
        <Button
          fullWidth
          onClick={onClose}
          sx={{
            height: isMobile ? "40px" : "50px",
            bgcolor: `${theme.palette.brand.primary}`,
            color: "#FFF",
            ...theme.typography.variable.defaultBold100,
            fontSize : isMobile ? "0.875rem" : "1rem"
          }}
        >
          확인
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default UseConfirmModal;
