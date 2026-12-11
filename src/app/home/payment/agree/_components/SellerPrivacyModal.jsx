"use client";

import { Dialog, DialogContent, DialogTitle, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { X } from "lucide-react";

import usePageTitleStore from "@/store/pageTitleStore";

export default function SellerPrivacyModal({ open, onClose }) {
  const theme = useTheme();
  const pageTitle = usePageTitleStore(state => state.pageTitle);
  const isMobile = useIsMobile();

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
          borderRadius: "20px",
          width: "500px",
          ...theme.layouts.flexColumn,
          overflow: "hidden",
          zIndex: 100,
          [theme.breakpoints.down("md")]: {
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
      <DialogTitle
        sx={{
          borderBottom: theme.presets.createBorder(),
          ...theme.layouts.flexContainerBetween,
          padding: isMobile ? "12px 20px" : "20px"
        }}
      >
        <Typography
          sx={{
            ...theme.typography.variable.xlSemiBold100,
            [theme.breakpoints.down("md")]: {
              fontSize: "14px"
            }
          }}
        >
          판매자 개인정보 제공 동의
        </Typography>
        <X size={20} color={theme.palette.border.line5} strokeWidth={1.5} onClick={onClose} style={{ cursor: "pointer" }} />
      </DialogTitle>

      <DialogContent
        sx={{
          padding: isMobile ? "10px 20px 20px !important" : "20px 20px 30px !important",
          ...theme.layouts.flexColumn,
          gap: "16px"
        }}
      >
        <Stack>
          <Typography
            sx={{
              ...theme.typography.variable.defaultBold150,
              [theme.breakpoints.down("md")]: {
                fontSize: "13px"
              }
            }}
          >
            개인정보를 제공받는 자
          </Typography>
          <Stack
            sx={{
              whiteSpace: "pre-line",
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc.text8,
              "& .bullet-body": {
                display: "flex",
                gap: "4px",
                paddingLeft: "4px"
              }
            }}
          >
            <div className="bullet-body">
              <span>•</span>
              <span>{pageTitle}</span>
            </div>
          </Stack>
        </Stack>
        <Stack>
          <Typography
            sx={{
              ...theme.typography.variable.defaultBold150,
              [theme.breakpoints.down("md")]: {
                fontSize: "13px"
              }
            }}
          >
            제공하는 개인정보 항목
          </Typography>
          <Stack
            sx={{
              whiteSpace: "pre-line",
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc.text8,
              "& .bullet-body": {
                display: "flex",
                gap: "4px",
                paddingLeft: "4px"
              }
            }}
          >
            <div className="bullet-body">
              <span>•</span>
              <span>이름, 마스킹 처리된 아이디, 성별, 연령대</span>
            </div>
            <div className="bullet-body">
              <span>•</span>
              <span>서비스 이용기록(예: 구독일, 해당 채널의 최근 접속일, 해지예정 여부)</span>
            </div>
          </Stack>
        </Stack>
        <Stack>
          <Typography
            sx={{
              ...theme.typography.variable.defaultBold150,
              [theme.breakpoints.down("md")]: {
                fontSize: "13px"
              }
            }}
          >
            개인정보를 제공받는 자의 이용 목적
          </Typography>
          <Stack
            sx={{
              whiteSpace: "pre-line",
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc.text8,
              "& .bullet-body": {
                display: "flex",
                gap: "4px",
                paddingLeft: "4px"
              }
            }}
          >
            <div className="bullet-body">
              <span>•</span>
              <span>
                판매회원이 데모캐스트 채널을 효율적으로 운영할 수 있도록, 구독자 관리부터 상품 판매, 서비스 개선에 이르기까지 다양한
                기능을 제공합니다
              </span>
            </div>
          </Stack>
        </Stack>
        <Stack>
          <Typography
            sx={{
              ...theme.typography.variable.defaultBold150,
              [theme.breakpoints.down("md")]: {
                fontSize: "13px"
              }
            }}
          >
            개인정보를 제공받는 자의 개인정보 보유 및 이용기간
          </Typography>
          <Stack
            sx={{
              whiteSpace: "pre-line",
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc.text8,
              "& .bullet-body": {
                display: "flex",
                gap: "4px",
                paddingLeft: "4px"
              }
            }}
          >
            <div className="bullet-body">
              <span>•</span>
              <span>구독자 관리 및 상품 판매, 개선 등 판매회원이 데모캐스트 프라임 채널을 운영하는데 이용합니다.</span>
            </div>
          </Stack>
        </Stack>
        <Stack>
          <Typography
            sx={{
              ...theme.typography.variable.defaultBold150,
              [theme.breakpoints.down("md")]: {
                fontSize: "13px"
              }
            }}
          >
            동의 거부권 등에 대한 고지
          </Typography>
          <Stack
            sx={{
              whiteSpace: "pre-line",
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc.text8,
              "& .bullet-body": {
                display: "flex",
                gap: "4px",
                paddingLeft: "4px"
              }
            }}
          >
            <div className="bullet-body">
              <span>•</span>
              <span>
                정보주체는 개인정보 제공 동의를 거부할 권리가 있으나, 개인정보를 제공받는 자가 운영하는 채널의 구독이 제한될 수
                있습니다.
              </span>
            </div>
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
