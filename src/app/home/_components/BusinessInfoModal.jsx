"use client";

import Image from "next/image";

import { Box, Button, Modal, Stack, Typography, useTheme } from "@mui/material";

import { X } from "lucide-react";

import useHomeStore from "@/store/homeStore";
import useThemeStore from "@/store/useThemeStore";

export default function BusinessInfoModal() {
  const theme = useTheme();
  const isBusinessModalState = useHomeStore(state => state.isBusinessModalState);
  const closeBusinessModal = useHomeStore(state => state.closeBusinessModal);
  const mode = useThemeStore(state => state.mode);

  return (
    <Modal
      open={isBusinessModalState}
      onClose={() => closeBusinessModal()}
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
          width: "500px",
          zIndex: 110,
          overflow: "hidden",
          padding: "20px",
          boxSizing: "border-box",
          ...theme.layouts.flexColumn,
          gap: "14px"
        }}
      >
        <Stack
          direction="row"
          sx={{
            ...theme.layouts.flexContainerBetween,
            gap: "8px",
            borderBottom: theme.presets.createBorder("#DCDFE6"),
            paddingBottom: "14px"
          }}
        >
          <Image src="/icon-logo-square.svg" alt="데모캐스트 로고" width={27} height={27} />
          <Image src={`/icon-brand-logo${mode === "DARK" ? "-white" : ""}.svg`} alt="데모미디어 로고" width={113} height={27} />
          <Button
            onClick={() => closeBusinessModal()}
            variant="text"
            sx={{
              width: "24px",
              height: "24px",
              boxSizing: "border-box",
              marginLeft: "auto",
              ...theme.layouts.flexContainerCenter,
              "&:hover": {
                backgroundColor: theme.palette.gray.G33
              }
            }}
          >
            <X size={20} color={theme.palette.etc.textBlack} strokeWidth={1.5} />
          </Button>
        </Stack>

        <Stack direction="row" sx={{ ...theme.layouts.flexColumnCenter, backgroundColor: "#AFAFAF1A" }}>
          <div
            style={{
              width: "100%",
              ...theme.typography.variable.defaultRegularFixed22,
              padding: "20px",
              borderRadius: "8px",
              boxSizing: "border-box",
              borderBottom: theme.presets.createBorder(),
              ...theme.layouts.flexColumn,
              gap: "10px"
            }}
          >
            <div
              style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px", width: "100%" }}
            >
              <span style={{ color: theme.palette.etc.text9 }}>사업자</span>
              <span style={{ width: "250px" }}>데모캐스트TV</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px" }}>
              <span style={{ color: theme.palette.etc.text9 }}>대표자</span>
              <span style={{ width: "250px" }}>(주)데모미디어티브이 대표이사 홍길동</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px" }}>
              <span style={{ color: theme.palette.etc.text9 }}>사업자등록번호</span>
              <span style={{ width: "250px" }}>000-00-00000</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px" }}>
              <span style={{ color: theme.palette.etc.text9 }}>통신판매업 신고번호</span>
              <span style={{ width: "250px" }}>서울 중구 0000-0000호</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px" }}>
              <span style={{ color: theme.palette.etc.text9 }}>사업장 주소</span>
              <span style={{ width: "250px" }}>서울시 중구 데모로 100 (우:00000)</span>
            </div>
          </div>

          <Typography
            sx={{
              whiteSpace: "pre-line",
              flexGrow: 1,
              width: "100%",
              padding: "20px 20px 0",
              ...theme.typography.variable.smRegularFixed22,
              color: theme.palette.etc.text9
            }}
          >
            (주)데모미디어티브이는 통신판매중개시스템의 제공자로서 통신판매의 당사자가 아닙니다. 콘텐츠판매, 환불 등과 관련한 의무와
            책임은 판매자에게 있습니다.
          </Typography>
        </Stack>
      </Box>
    </Modal>
  );
}
