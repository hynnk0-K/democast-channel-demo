"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { Box, Button, Dialog, DialogContent, DialogTitle, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { X } from "lucide-react";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";

import Step1Category from "./Step1Category";
import Step2LikeChannel from "./Step2LikeChannel";

export default function WelcomeSetupModal({ isSetting = false }) {
  const theme = useTheme();
  const { data: session } = useSession(1);
  const isWelcome = useAuthStore(state => state.isWelcome);
  const closeWelcomeModal = useAuthStore(state => state.closeWelcomeModal);
  const [step, setStep] = useState(1);
  const [categoryId, setCategoryId] = useState([]);
  const isMobile = useIsMobile();

  useEffect(() => {
    setStep(1);
    setCategoryId([]);
  }, []);

  useEffect(() => {
    if (step === 3) {
      const timer = setTimeout(() => {
        closeWelcomeModal();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [step, closeWelcomeModal]);

  return (
    <Dialog
      open={isWelcome}
      onClose={() => closeWelcomeModal()}
      maxWidth={false}
      fullWidth={false}
      PaperProps={{
        sx: {
          position: "fixed",
          top: 20,
          bottom: 20,
          left: 92,
          right: 20,
          margin: 0,
          borderRadius: "12px",
          maxHeight: "calc(100vh - 40px)",
          ...theme.layouts.flexColumn,
          ...(isMobile && {
            borderRadius: "0",
            position: "fixed",
            inset: 0,
            margin: 0,
            maxWidth: "100svw",
            maxHeight: "100svh",
            ...theme.layouts.flexColumn
          })
        }
      }}
    >
      {!isMobile && (
        <DialogTitle>
          <Button
            onClick={() => closeWelcomeModal()}
            variant="text"
            sx={{
              width: "32px",
              height: "32px",
              boxSizing: "border-box",
              backgroundColor: theme.palette.gray.G8,
              ...theme.layouts.flexContainerCenter,
              "&:hover": {
                backgroundColor: theme.palette.gray.G33
              },
              ...(isMobile && {
                minWidth: 0
              })
            }}
          >
            <X size={20} color={theme.palette.border.line5} strokeWidth={1.5} />
          </Button>
        </DialogTitle>
      )}

      <DialogContent
        sx={{
          flexGrow: 1,
          ...theme.layouts.flexColumn,
          ...(isMobile && { padding: 0 })
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "500px",
            padding: "40px 30px",
            boxSizing: "border-box",
            gap: "60px",
            margin: "auto",
            ...(isMobile && {
              padding: "30px",
              marginTop: "40px",
              flexGrow: 1,
              ...theme.layouts.flexColumn
            })
          }}
        >
          {step === 1 && (
            <Stack sx={{ gap: "8px", textAlign: "center" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.xl5Bold140,
                  color: theme.palette.etc.text1,
                  ...(isMobile && { ...theme.typography.variable.xxlBold140 })
                }}
              >
                당신의 관심사는 무엇인가요?
              </Typography>
              <Typography
                sx={{
                  ...theme.typography.variable.lgRegular140,
                  color: theme.palette.etc.text7,
                  ...(isMobile && { ...theme.typography.variable.smRegular140 })
                }}
              >
                선택한 주제에 따라 인기 게시물이 추천됩니다.
              </Typography>
            </Stack>
          )}
          {step === 2 && (
            <Stack sx={{ gap: "8px", textAlign: "center" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.xl5Bold140,
                  color: theme.palette.etc.text1,
                  ...(isMobile && { ...theme.typography.variable.xxlBold140 })
                }}
              >
                당신이 좋아할 만한 채널
              </Typography>
              <Typography
                sx={{
                  ...theme.typography.variable.lgRegular140,
                  color: theme.palette.etc.text7,
                  ...(isMobile && { ...theme.typography.variable.smRegular140 })
                }}
              >
                선택한 관심사에 따라 몇 명의 채널을 찾았습니다.
              </Typography>
            </Stack>
          )}

          {step === 1 && (
            <Step1Category setStep={setStep} user={session?.user} setCategoryId={setCategoryId} isSetting={isSetting} />
          )}
          {step === 2 && <Step2LikeChannel setStep={setStep} user={session?.user} categoryId={categoryId} />}
          {step === 3 && (
            <Box sx={{ flexGrow: 1, ...theme.layouts.flexColumnCenter }}>
              <Box sx={{ width: "208px", height: "134px", position: "relative", margin: "auto" }}>
                <Image src="/icon-welcome-end.svg" alt="구독 완료" fill style={{ objectFit: "cover" }} />
              </Box>
            </Box>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
