import { Box, Button, Modal, Stack, Typography, useTheme } from "@mui/material";

import { formatDate } from "@/utils/date";

export default function CancelAlertModal({ open, onClose, endDate }) {
  const theme = useTheme();
  return (
    <Modal open={open} onClose={() => onClose()} aria-labelledby="cancel-modal-title" aria-describedby="cancel-modal-description">
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: theme.palette.background.default,
          borderRadius: "16px",
          maxWidth: "434px",
          width: "100%",
          zIndex: 110,
          overflow: "hidden"
        }}
      >
        <Stack
          direction="row"
          sx={{
            ...theme.layouts.flexContainerBetween,
            paddingTop: "12px"
          }}
        >
          <Typography
            id="cancel-modal-title"
            sx={{
              ...theme.typography.variable.defaultBold140,
              textAlign: "center",
              width: "100%"
            }}
          >
            종료예정일
          </Typography>
        </Stack>

        <Stack direction="row" sx={{ ...theme.layouts.flexColumnCenter, gap: "10px", padding: "20px" }}>
          <Typography
            id="cancel-modal-description"
            sx={{
              whiteSpace: "pre-line",
              flexGrow: 1,
              width: "100%",
              padding: "20px 10px",
              textAlign: "center",
              ...theme.typography.variable.defaultRegular140,
              backgroundColor: theme.palette.gray.G12,
              borderRadius: "8px"
            }}
          >
            {endDate ? formatDate(endDate) : "종료예정일이 존재하지않습니다."}
          </Typography>

          <Stack direction="row" sx={{ width: "100%", ...theme.layouts.flexContainerEnd, gap: "10px" }}>
            <Button variant="default" fullWidth onClick={() => onClose()}>
              확인
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
}
