"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { Box, Button, Collapse, Stack, Switch, Typography, styled, useTheme } from "@mui/material";

import { WelcomeSetupModal } from "@/app/home/_components";
import { ChevronDown, ChevronRight, ChevronUp } from "lucide-react";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useIsMobile from "@/hooks/useIsMobile";

import api from "@/utils/api";

const CustomSwitch = styled(Switch)(({ theme }) => ({
  marginLeft: "auto",
  width: 44,
  height: 24,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    padding: 0,
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(21px)",
      "& .MuiSwitch-thumb": {
        backgroundColor: "#fff",
        marginLeft: 0,
        marginRight: 3,
        marginTop: 2,
        marginBottom: 2
      },
      "& + .MuiSwitch-track": {
        backgroundColor: theme.palette.primary.main,
        opacity: 1,
        border: 0
      }
    }
  },
  "& .MuiSwitch-thumb": {
    width: 20,
    height: 20,
    boxSizing: "border-box",
    marginLeft: 3,
    marginTop: 2,
    marginBottom: 2,
    backgroundColor: "#666",
    transition: "background-color 300ms, margin 300ms"
  },
  "& .MuiSwitch-track": {
    borderRadius: 24 / 2,
    backgroundColor: theme.palette.gray.G30,
    border: theme.presets.createBorder(theme.palette.border.line3, "1.5px"),
    opacity: 1,
    transition: "background-color 300ms"
  }
}));

export default function NotificationSection() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [pushOpen, setPushOpen] = useState(false);
  const { data: session } = useSession();
  const [settings, setSettings] = useState({
    postNotiYn: "N",
    commentLikeNotiYn: "N",
    messageNotiYn: "N",
    pushNotiYn: "N",
    quietModeYn: "N",
    videoAutoplayYn: "N"
  });
  const openWelcomeModal = useAuthStore(state => state.openWelcomeModal);

  const fetchNotification = async () => {
    if (!session) return;
    try {
      const res = await api.get("/my/setting", {
        headers: { Authorization: `Bearer ${session.user.accessToken}` }
      });
      const { data, returnCode } = res.data;
      if (returnCode === 200 && data) setSettings(data);
    } catch (e) {
      console.error("알림 조회 실패", e);
    }
  };

  useEffect(() => {
    fetchNotification();
  }, [session]);

  const handleToggle = async key => {
    const newValue = settings[key] === "Y" ? "N" : "Y";
    const updatedSettings = { ...settings, [key]: newValue };
    setSettings(updatedSettings);

    try {
      const res = await api.post("/my/setting", updatedSettings, {
        headers: { Authorization: `Bearer ${session?.user.accessToken}` }
      });

      if (res.data.returnCode === 200) {
        useAuthStore.getState().setUserSetting(updatedSettings);
      }
    } catch (e) {
      console.error("알림 설정 업데이트 실패", e);
    }
  };

  return (
    <Stack sx={{ gap: isMobile ? "20px" :  "50px" }}>
      <Stack sx={{ gap: "10px" }}>
        <Typography sx={{ ...theme.typography.variable.xlBold100, fontSize: isMobile ? "1rem" : "1.25rem", color: theme.palette.etc.text2 }}>알림 설정</Typography>

        <Stack
          sx={{
            border: theme.presets.createBorder(),
            borderRadius: "10px",
            padding: isMobile ? "10px" : "0 30px",
            gap: "10px",
            backgroundColor: theme.palette.background.default
          }}
        >
          {/* 게시물 알림 */}
          <Box
            sx={{
              ...theme.layouts.flexContainerBetween,
              padding: isMobile ? "9px 0" : "12px 10px",
              gap: "12px"
            }}
          >
            <Box
              sx={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                overflow: "hidden",
                position: "relative",
                flexShrink: 0,
                padding: "4px",
                boxSizing: "border-box",
                backgroundColor: theme.palette.gray.G18
              }}
            >
              <Image src="/icon-alarm.svg" alt="게시물 알림 아이콘" width={24} height={24} />
            </Box>
            <Typography sx={{ ...theme.typography.variable.defaultMedium120, fontSize: isMobile ? "13px" : "1rem",  color: theme.palette.etc.text5 }}>
              게시물 알림
            </Typography>

            <CustomSwitch checked={settings.postNotiYn === "Y"} onChange={() => handleToggle("postNotiYn")} />
          </Box>
          {/* 댓글 좋아요 알림 */}
          <Box
            sx={{
              ...theme.layouts.flexContainerBetween,
              padding: isMobile ? "9px 0" : "12px 10px",
              gap: "12px"
            }}
          >
            <Box
              sx={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                overflow: "hidden",
                position: "relative",
                flexShrink: 0,
                padding: "4px",
                boxSizing: "border-box",
                backgroundColor: theme.palette.gray.G18
              }}
            >
              <Image src="/icon-like-black.svg" alt="게시물 알림 아이콘" width={24} height={24} />
            </Box>
            <Typography sx={{ ...theme.typography.variable.defaultMedium120, fontSize: isMobile ? "13px" : "1rem", color: theme.palette.etc.text5 }}>
              댓글,좋아요 알림
            </Typography>

            <CustomSwitch checked={settings.commentLikeNotiYn === "Y"} onChange={() => handleToggle("commentLikeNotiYn")} />
          </Box>
          {/* 메시지 알림 */}
          <Box
            sx={{
              ...theme.layouts.flexContainerBetween,
              padding: isMobile ? "9px 0" : "12px 10px",
              gap: "12px"
            }}
          >
            <Box
              sx={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                overflow: "hidden",
                position: "relative",
                flexShrink: 0,
                padding: "4px",
                boxSizing: "border-box",
                backgroundColor: theme.palette.gray.G18
              }}
            >
              <Image src="/icon-message-alarm.svg" alt="게시물 알림 아이콘" width={24} height={24} />
            </Box>
            <Typography sx={{ ...theme.typography.variable.defaultMedium120, fontSize: isMobile ? "13px" : "1rem", color: theme.palette.etc.text5 }}>
              메세지 알림
            </Typography>

            <CustomSwitch checked={settings.messageNotiYn === "Y"} onChange={() => handleToggle("messageNotiYn")} />
          </Box>
          {/* 푸시알림  */}
          <Box sx={{ ...theme.layouts.flexContainerBetween, padding: isMobile ? "9px 0" : "12px 10px", gap: "12px" }}>
            <Box
              sx={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                overflow: "hidden",
                position: "relative",
                flexShrink: 0,
                padding: "4px",
                boxSizing: "border-box",
                backgroundColor: theme.palette.gray.G18
              }}
            >
              <Image src="/icon-alarm-push.svg" alt="푸시 알림 아이콘" width={24} height={24} />
            </Box>
            <Typography sx={{ ...theme.typography.variable.defaultMedium120, fontSize: isMobile ? "13px" : "1rem", color: theme.palette.etc.text5 }}>
              푸시 알림
            </Typography>

            <Button
              variant="text"
              sx={{ width: "24px", height: "24px", marginLeft: "auto" }}
              onClick={() => setPushOpen(prev => !prev)}
            >
              {pushOpen ? (
                <ChevronUp strokeWidth={1.5} size={24} color={theme.palette.etc.textBlack} />
              ) : (
                <ChevronDown strokeWidth={1.5} size={24} color={theme.palette.etc.textBlack} />
              )}
            </Button>
          </Box>

          <Collapse in={pushOpen}>
            <Stack sx={{ paddingLeft: isMobile ? "0" :"30px", marginTop: "-10px", marginBottom: "10px" }}>
              <Box sx={{ ...theme.layouts.flexContainerBetween, padding: isMobile ? "10px 13px 10px 30px " : "10px 0", borderBottom: theme.presets.createBorder() }}>
                <Typography sx={{ ...theme.typography.variable.defaultMedium120, fontSize: isMobile ? "0.75rem" : "1rem", color: theme.palette.etc.text5 }}>
                  알림
                </Typography>
                <CustomSwitch checked={settings.pushNotiYn === "Y"} onChange={() => handleToggle("pushNotiYn")} />
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start",padding: isMobile ? "10px 13px 10px 30px " :"10px 0" }}>
                <Stack>
                  <Typography sx={{ ...theme.typography.variable.defaultMedium120, fontSize: isMobile ? "0.75rem" : "1rem",  color: theme.palette.etc.text5 }}>
                    방해금지 모드
                  </Typography>
                </Stack>
                <CustomSwitch checked={settings.quietModeYn === "Y"} onChange={() => handleToggle("quietModeYn")} />
              </Box>
              <Box sx={{ ...theme.layouts.flexContainerBetween, pl: isMobile ? "30px" : 0 }}>
                <Typography
                  sx={{ ...theme.typography.variable.xsRegular150, color: theme.palette.etc.text8, whiteSpace: "pre-wrap"}}
                >
                  밤 10:00 ~ 아침 06:00
                  {"\n"}설정한 시간동안 모든 푸시 알림이 오지 않습니다.
                </Typography>
              </Box>
            </Stack>
          </Collapse>
        </Stack>
      </Stack>
      <Stack sx={{ gap: "10px" }}>
        <Typography sx={{ ...theme.typography.variable.xlBold100, fontSize: isMobile ? "1rem" : "1.25rem", color: theme.palette.etc.text2 }}>커뮤니티</Typography>

        <Stack
          sx={{
            border: theme.presets.createBorder(),
            borderRadius: "10px",
            padding: isMobile ? "10px" : "30px",
            gap: "10px",
            backgroundColor: theme.palette.background.default
          }}
        >
          <Box sx={{ ...theme.layouts.flexContainerBetween, padding: isMobile ? "7px 0" : "14px 0", gap: isMobile ? "10px" : "12px" }}>
            <Stack sx={{ gap: "8px" }}>
              <Typography sx={{ ...theme.typography.variable.defaultMedium120, fontSize: isMobile ? "13px" : "1rem", color: theme.palette.etc.text5 }}>
                동영상 자동 재생
              </Typography>
              <Typography sx={{ ...theme.typography.variable.smRegular100, fontSize: isMobile ? "0.75rem" : "0.875rem", color: theme.palette.etc.text8 }}>
                미디어게시물이 자동으로 재생됩니다.
              </Typography>
            </Stack>

            <CustomSwitch checked={settings.videoAutoplayYn === "Y"} onChange={() => handleToggle("videoAutoplayYn")} />
          </Box>
          <Box sx={{ ...theme.layouts.flexContainerBetween,padding: isMobile ? "7px 0" : "14px 0", gap: isMobile ? "10px" : "12px" }}>
            <Stack sx={{ gap: "8px" }}>
              <Typography sx={{ ...theme.typography.variable.defaultMedium120, fontSize: isMobile ? "13px" : "1rem",  color: theme.palette.etc.text5 }}>
                관심사 관리
              </Typography>
              <Typography sx={{ ...theme.typography.variable.smRegular100, fontSize: isMobile ? "0.75rem" : "0.875rem", color: theme.palette.etc.text8 }}>
                피드에 표시되는 주제를 관리합니다.
              </Typography>
            </Stack>

            <Button variant="text" onClick={openWelcomeModal}>
              <ChevronRight strokeWidth={1.5} size={24} color={theme.palette.etc.textBlack} />
            </Button>
          </Box>
        </Stack>
      </Stack>
      <WelcomeSetupModal isSetting={true} />
    </Stack>
  );
}
