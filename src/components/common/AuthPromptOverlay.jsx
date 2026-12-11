"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import usePageTitleStore from "@/store/pageTitleStore";
import useSnackbarStore from "@/store/snackbarStore";
import useThemeStore from "@/store/useThemeStore";

import api from "@/utils/api";
import { devLog } from "@/utils/log";

export default function AuthPromptOverlay({
  handleClose,
  isPay = "N",
  isSubscribe = "N",
  membershipType = "FREE_MEMBER",
  channelId,
  userDisplayName,
  channelName,
  setOverlayState
}) {
  const theme = useTheme();
  const { data: session } = useSession();
  const setPageTitle = usePageTitleStore(state => state.setPageTitle);
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const router = useRouter();
  const setHomeChannelId = useHomeStore(state => state.setHomeChannelId);
  const mode = useThemeStore(state => state.mode);
  const isMobile = useIsMobile();

  const handleSubscribe = async () => {
    try {
      const res = await api.post(
        `/channel/subscribe`,
        {
          channelId: channelId,
          userId: session?.user.userId
        },
        {
          headers: {
            Authorization: `Bearer ${session?.user.accessToken}`
          }
        }
      );
      if (res) {
        useSnackbarStore.getState().showSnackbar(res.data.data);
        setOverlayState(false);
      }
    } catch (error) {
      devLog("error", "🔻 구독 실패", error);
    }
  };

  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        pointerEvents: "auto",
        background:
          mode === "DARK"
            ? `
            linear-gradient(
              to bottom,
              rgba(0, 0, 0, 0) 0% ,

              rgba(0, 0, 0, 0.85) 15%,
              rgba(0, 0, 0, 0.95) 20%,
              rgba(0, 0, 0, 1) 35%,

              rgba(0, 0, 0, 1) 70%,
              rgba(0, 0, 0, 1) 100%
            )
          `
            : `
            linear-gradient(
              to bottom,
              rgba(255, 255, 255, 0) 0% ,
              rgba(255, 255, 255, 0.85) 15%,
              rgba(255, 255, 255, 0.95)  20%,
              rgba(255, 255, 255, 1) 30%,

              rgba(255, 255, 255, 1) 70%,
              rgba(255, 255, 255, 1) 100%
            )
        `,
        ...theme.layouts.flexContainerCenter,
        marginTop: "20%",
        [theme.breakpoints.down(1300)]: {
          marginTop: "25%"
        },
        [theme.breakpoints.down(1200)]: {
          marginTop: "30%"
        },
        [theme.breakpoints.down("sm")]: {
          marginTop: "80%",
          padding: "0 25px 20px",
          ...theme.layouts.flexColumn,
          justifyContent: "flex-end"
        }
      }}
    >
      <Stack
        sx={{
          width: "100%",
          maxWidth: "720px",
          ...theme.layouts.flexContainerCenter,
          gap: "50px",
          marginTop: "-150px"
        }}
      >
        {!session?.user.accessToken && (
          <Button
            variant="default"
            sx={{
              width: "272px",
              borderRadius: "100px",
              display: "flex",
              gap: "8px",
              backgroundColor: "#B42200",
              ...(isMobile && {
                width: "176px",
                height: "40px"
              })
            }}
            onClick={() => {
              handleClose();
              openLoginModal();
            }}
          >
            <Image
              src="/icon-book-white.svg"
              alt="회원전용 컨텐츠 아이콘"
              width={isMobile ? 16 : 24}
              height={isMobile ? 16 : 24}
            />
            <Typography
              sx={{
                ...theme.typography.variable.lgMedium100,
                ...(isMobile && {
                  ...theme.typography.variable.defaultMedium100
                })
              }}
            >
              회원전용 콘텐츠
            </Typography>
          </Button>
        )}

        {session?.user.accessToken && membershipType === "FREE_MEMBER" && isPay === "N" && isSubscribe === "N" && (
          <Button
            variant="default"
            sx={{
              width: "272px",
              borderRadius: "100px",
              ...(isMobile && {
                width: "176px",
                height: "40px"
              })
            }}
            onClick={() => {
              handleSubscribe();
              setOverlayState(false);
            }}
          >
            구독하기
          </Button>
        )}

        {session?.user.accessToken && membershipType === "PAID_MEMBER" && isPay === "N" && (
          <Button
            variant="default"
            sx={{
              width: "272px",
              borderRadius: "100px",
              display: "flex",
              gap: "8px",
              backgroundColor: "#D5A100",
              ...(isMobile && {
                width: "auto",
                padding: "12px 22px",
                height: "40px"
              })
            }}
            onClick={() => {
              setPageTitle(`${channelName}, ${userDisplayName}`);
              handleClose();
              setHomeChannelId(channelId);
              router.push(`/home/payment`);
            }}
          >
            <Image src="/icon-prime-white.svg" alt="계속 읽기 아이콘" width={isMobile ? 16 : 24} height={isMobile ? 16 : 24} />
            <Typography
              sx={{
                ...theme.typography.variable.lgMedium100,
                ...(isMobile && {
                  ...theme.typography.variable.defaultMedium100
                })
              }}
            >
              Prime 전용 콘텐츠 구독
            </Typography>
          </Button>
        )}

        {session?.user.accessToken && membershipType === "FREE_MEMBER" && isPay === "N" && isSubscribe === "Y" && (
          <Button
            variant="default"
            sx={{
              width: "272px",
              borderRadius: "100px",
              display: "flex",
              gap: "8px",
              backgroundColor: "#35405D",
              ...(isMobile && {
                width: "176px",
                height: "40px"
              })
            }}
            onClick={() => setOverlayState(false)}
          >
            <Image src="/icon-book-white.svg" alt="계속 읽기 아이콘" width={isMobile ? 16 : 24} height={isMobile ? 16 : 24} />
            <Typography
              sx={{
                ...theme.typography.variable.lgMedium100,
                ...(isMobile && {
                  ...theme.typography.variable.defaultMedium100
                })
              }}
            >
              계속 읽기
            </Typography>
          </Button>
        )}

        <Box
          direction="row"
          sx={{
            backgroundColor: theme.palette.gray.G12,
            width: "100%",
            ...theme.layouts.flexContainerCenter,
            padding: "18px",
            borderRadius: "10px",
            ...(isMobile && {
              padding: "30px 18px",
              borderRadius: "16px"
            })
          }}
        >
          {!session?.user.accessToken && (
            <Typography
              sx={{
                ...theme.typography.variable.defaultMedium150,
                textAlign: "center",
                ...(isMobile && {
                  ...theme.typography.variable.smMedium170
                })
              }}
            >
              회원전용 콘텐츠입니다.
              <br />
              지금 무료로 회원가입하고 다양한 정보를 만나보세요.
            </Typography>
          )}

          {session?.user.accessToken && membershipType === "FREE_MEMBER" && isPay === "N" && isSubscribe === "N" && (
            <Typography
              sx={{
                ...theme.typography.variable.defaultMedium150,
                textAlign: "center",
                ...(isMobile && {
                  ...theme.typography.variable.smMedium170
                })
              }}
            >
              이 콘텐츠는 채널을 구독하는 회원님만을 위한 특별한 콘텐츠 입니다.
              <br /> 계속 보시려면 채널을 구독해주세요.
            </Typography>
          )}

          {session?.user.accessToken && membershipType === "PAID_MEMBER" && isPay === "N" && (
            <Typography
              sx={{
                ...theme.typography.variable.defaultMedium150,
                textAlign: "center",
                ...(isMobile && {
                  ...theme.typography.variable.smMedium170
                })
              }}
            >
              Prime 구독자 전용입니다. <br />
              채널 구독을 통해 검증된 인사이트와 실질적인 정보를 정기적으로 받아보세요.
            </Typography>
          )}

          {session?.user.accessToken && membershipType === "FREE_MEMBER" && isSubscribe === "Y" && (
            <Typography
              sx={{
                ...theme.typography.variable.defaultMedium150,
                textAlign: "center",
                ...(isMobile && {
                  ...theme.typography.variable.smMedium170
                })
              }}
            >
              무료 공개 콘텐츠로 먼저 만나보세요. <br />더 깊은 정보는 Prime 전용 콘텐츠에서 확인하실 수 있습니다.
            </Typography>
          )}
        </Box>
      </Stack>
    </Box>
  );
}
