import { useRouter } from "next/navigation";

import { Box, Button, Modal, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

export default function CancelAlertModal({ open, onClose }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const router = useRouter();
  return (
    <Modal
      open={open}
      onClose={() => onClose(false)}
      aria-labelledby="cancel-modal-title"
      aria-describedby="cancel-modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: "#fff",
          borderRadius: "16px",
          maxWidth: "434px",
          zIndex: 110,
          overflow: "hidden",
          [theme.breakpoints.down("md")]: {
            top: "auto",
            minWidth: "370px",
            bottom: "55px",
            transform: "translateX(-50%)"
          }
        }}
      >
        <Stack
          direction="row"
          sx={{
            ...theme.layouts.flexContainerBetween,
            paddingTop: "12px",
            [theme.breakpoints.down("md")]: {
              padding: "12px 0"
            }
          }}
        >
          <Typography
            id="cancel-modal-title"
            sx={{
              ...theme.typography.variable.defaultBold140,
              textAlign: "center",
              fontSize: isMobile ? "15px" : "1rem",
              width: "100%"
            }}
          >
            정기 결제 해지 완료
          </Typography>
        </Stack>

        <Stack
          direction="row"
          sx={{
            ...theme.layouts.flexColumnCenter,
            gap: "10px",
            padding: "20px",
            [theme.breakpoints.down("md")]: {
              paddingTop: 0
            }
          }}
        >
          <Typography
            id="cancel-modal-description"
            sx={{
              whiteSpace: "pre-line",
              flexGrow: 1,
              width: "100%",
              padding: "35px 10px",
              textAlign: "center",
              ...theme.typography.variable.defaultRegular140,
              backgroundColor: theme.palette.gray.G12,
              borderRadius: "8px",
              [theme.breakpoints.down("md")]: {
                fontSize: "15px",
                padding: "20px"
              }
            }}
          >
            구독 해지 시, 종료 예정일까지 정상 이용 가능하며 이후{"\n"}정기결제는 자동으로 중단됩니다.{"\n"} 만약 다음 회차 결제가
            이미 완료된 경우, 자동 환불 처리되며, 환불이 진행되지 않을 경우 판매자에게 문의해 주세요.
          </Typography>

          <Stack
            direction="row"
            sx={{
              width: "100%",
              ...theme.layouts.flexContainerEnd,
              gap: "10px",
              [theme.breakpoints.down("md")]: {
                height: "40px"
              }
            }}
          >
            <Button
              variant="default"
              fullWidth
              onClick={() => {
                onClose(false);
                router.push("/home/settings");
              }}
            >
              확인
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
}
