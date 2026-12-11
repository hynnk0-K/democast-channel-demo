import React from "react";

import { Box, Button, Modal, Stack, Typography } from "@mui/material";

import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const contentMap = {
  pending: {
    title: "신청완료",
    description:
      "데모캐스트 Prime 신청이 접수되었습니다.\n심사를 통해 승인결과를 알려드리겠습니다.\n 최종 승인까지는 데모캐스트 정보수정을 할 수 없는 점 양해 바랍니다.",
    icon: null
  },
  paused: {
    title: "정지",
    description:
      "데모캐스트 운영정책 위반으로 서비스 이용이\n정지되었습니다.\n이의제기를 원하실 경우, 고객센터를 통해서\n문의하여 주시기 바랍니다.",
    icon: <InfoOutlinedIcon sx={{ fontSize: "28px" }} />
  },
  rejected: {
    title: "반려",
    description: "데모캐스트 Prime 신청이 반려되었습니다.\n자세한 사항은 고객센터를 통해서\n문의하여 주시기 바랍니다.",
    icon: <InfoOutlinedIcon sx={{ fontSize: "28px" }} />
  },
  complete: {
    title: "승인완료",
    description: "축하드립니다.\n데모캐스트 Prime 신청이 승인되었습니다.",
    icon: null
  }
};

export default function PrimeModal({ open, onClose, type = "pending" }) {
  const { title, description, icon } = contentMap[type] || {};

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={theme => ({
          width: 434,
          bgcolor: theme.palette.background.default,
          borderRadius: "16px",
          p: "20px",
          boxShadow: 24,
          mx: "auto",
          mt: "15%"
        })}
      >
        <Stack spacing={2} alignItems="center">
          {/* Title */}
          <Stack direction={"row"} alignItems="center" spacing={1}>
            {icon && <Box sx={{ color: "#6b7280" /* gray-500 */ }}>{icon}</Box>}
            <Typography sx={{ fontSize: "1.125rem", fontWeight: 700, lineHeight: "100%" }}>{title}</Typography>
          </Stack>

          {/* Description */}
          <Box sx={{ bgcolor: "hsla(0, 0%, 69%, 0.1)", py: "33px", px: "10px" }}>
            <Typography
              sx={{
                fontSize: "1rem",
                textAlign: "center",
                fontWeight: 400,
                color: "#111827",
                lineHeight: "1.375rem",
                whiteSpace: "pre-line"
              }}
            >
              {description}
            </Typography>
          </Box>

          {/* Confirm Button */}
          <Button
            onClick={onClose}
            sx={{
              width: "100%",
              bgcolor: "hsla(20, 71%, 47%, 1)", // 주황색
              color: "white",
              mt: 2,
              borderRadius: "6px",
              py: "10px",
              fontWeight: 600,
              "&:hover": {
                bgcolor: "#b45309"
              }
            }}
          >
            <Typography
              sx={{
                fontSize: "1rem",
                fontWeight: 600,
                lineHeight: "1.375rem",
                color: "hsla(0, 0%, 100%, 1)"
              }}
            >
              확인
            </Typography>
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
}
