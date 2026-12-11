"use client";

import Image from "next/image";

import { Box, Button, Modal, Stack, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import useIsMobile from "@/hooks/useIsMobile";

export default function BankSelectModal({ open, onClose, onSelect, bankList }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          backgroundColor: theme.palette.etc.textWhite,
          zIndex: 110,
          overflow: "hidden",
          // 데스크탑
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "16px",
          maxWidth: "600px",
          maxHeight: "411px",
          // 모바일
          [theme.breakpoints.down("md")]: {
            top: "auto",
            bottom: 10,
            left: "50%",
            right: "auto",
            transform: "translateX(-50%)",
            width: "calc(100% - 20px)",
            maxWidth: "calc(100% - 20px)",
            maxHeight: "70vh",
            borderRadius: "20px"
          }
        }}
      >
        {/* 모바일 핸들바 */}
        {isMobile && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              pt: 1.5,
              pb: 0.5
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 4,
                bgcolor: "grey.300",
                borderRadius: 2
              }}
            />
          </Box>
        )}

        {/* 상단 헤더 */}
        <Stack
          direction="row"
          sx={{
            ...theme.layouts.flexContainerBetween,
            padding: "16px 20px",
            borderBottom: `1px solid ${theme.palette.border.line3}`,
            [theme.breakpoints.down("md")]: {
              padding: "12px 16px 16px",
              borderBottom: "none"
            }
          }}
        >
          <Typography
            sx={{
              ...theme.typography.variable.xlBold140,
              textAlign: "left",
              width: "100%",
              [theme.breakpoints.down("md")]: {
                fontSize: "16px",
                fontWeight: 700
              }
            }}
          >
            {isMobile ? "은행을 선택해 주세요" : "은행 선택"}
          </Typography>

          <Button
            onClick={onClose}
            variant="text"
            sx={{
              minWidth: "24px",
              width: "24px",
              height: "24px",
              padding: 0,
              ...theme.layouts.flexContainerCenter,
              "&:hover": { backgroundColor: theme.palette.gray.G45 }
            }}
          >
            {isMobile ? <></> : <Image src="/icon-close-gray.svg" alt="닫기" width={20} height={20} />}
          </Button>
        </Stack>

        {/* 내용 영역 */}
        <Stack
          sx={{
            height: "100%",
            padding: "1em 2.5em",
            gap: "10px",
            boxSizing: "border-box",
            [theme.breakpoints.down("md")]: {
              padding: "9px 30px 12px 30px",
              gap: "12px"
            }
          }}
        >
          {/* 은행 리스트 */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "6px 10px",
              maxHeight: "264px",
              overflowY: "auto",
              pr: 1,
              [theme.breakpoints.down("md")]: {
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "10px",
                maxHeight: "calc(70vh - 120px)", // 핸들바 높이 고려해서 조정
                pr: 0
              }
            }}
          >
            {bankList.map(bank => (
              <Box
                key={bank.code}
                onClick={() => onSelect(bank)}
                className="bank-item"
                sx={{
                  ...theme.typography.variable.defaultMedium150,
                  cursor: "pointer",
                  color: theme.palette.etc.text5,
                  p: "6px 10px",
                  textAlign: "center",
                  borderRadius: "6px",
                  backgroundColor: theme.palette.gray.G12 || "#F5F5F5",
                  "&:hover": {
                    backgroundColor: "#F5F5F5"
                  },
                  [theme.breakpoints.down("md")]: {
                    backgroundColor: theme.palette.gray.G12 || "#F5F5F5",
                    borderRadius: "10px",
                    padding: "12px auto",
                    textAlign: "center",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: theme.palette.etc.textBlack,
                    "&:hover": {
                      backgroundColor: theme.palette.gray.G22 || "#EBEBEB"
                    },
                    "&:active": {
                      backgroundColor: theme.palette.gray.G22 || "#EBEBEB"
                    }
                  }
                }}
              >
                {isMobile ? bank.bankName : `${bank.bankName}`}
              </Box>
            ))}
          </Box>
        </Stack>
      </Box>
    </Modal>
  );
}
