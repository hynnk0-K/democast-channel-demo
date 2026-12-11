"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  MenuItem,
  MenuList,
  Stack,
  Typography,
  useTheme
} from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronDown, ChevronLeft, Pencil } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useThemeStore from "@/store/useThemeStore";

import { AppBridge } from "@/utils/appBridge";

import ThemeSettingModal from "./ThemeSettingModal";

export default function MobileProfileMenu({ open, onClose }) {
  const theme = useTheme();
  const router = useRouter();
  const { data: session } = useSession();
  const logout = useAuthStore(state => state.logout);
  const openChannelCreateModal = useHomeStore(state => state.openChannelCreateModal);
  const closeSoon = () => setTimeout(onClose, 0);
  const [themePopperOpen, setThemePopperOpen] = useState(false);
  const [anchorElTheme] = useState(null);
  const setHomeChannelId = useHomeStore(state => state.setHomeChannelId);
  const isMobile = useIsMobile();
  const mode = useThemeStore(state => state.mode);

  const menuSection1 = [
    {
      label: "화면설정",
      onClick: () => {
        setThemePopperOpen(true);
      }
    },
    {
      label: "설정",
      onClick: () => {
        closeSoon();
        router.push("/home/settings");
      }
    },
    {
      label: "고객지원",
      onClick: () => {
        closeSoon();
        router.push("/support");
      }
    },
    {
      label: "로그아웃",
      onClick: () => {
        if (session?.user.isApp) {
          AppBridge.logout();
        }
        logout();
        signOut({ callbackUrl: "/" });
      }
    }
  ];
  const menuSection2 = [
    {
      label: "개인정보처리방침",
      isBold: true,
      link: isMobile
        ? "https://mprovision.demotv.example.com/Operation/Policy/PrivacyPolicy"
        : "https://provision.demotv.example.com/Operation/Policy/PrivacyPolicy"
    },
    {
      label: "이용약관",
      link: isMobile
        ? "https://mprovision.demotv.example.com/Operation/Policy/TermsOfService"
        : "https://provision.demotv.example.com/Operation/Policy/TermsOfService"
    },
    {
      label: "운영 정책",
      link: isMobile
        ? "https://mprovision.demotv.example.com/Operation/Policy/PostOperation"
        : "https://provision.demotv.example.com/Operation/Policy/PostOperation"
    },
    // 추후 한경측 답변 도착 후 변경 예정
    {
      label: "판매회원 약관 및 운영정책",
      link: isMobile
        ? "https://mprovision.demotv.example.com/Operation/Policy/PostOperation"
        : "https://provision.demotv.example.com/Operation/Policy/PostOperation"
    },
    {
      label: "법적고지",
      link: isMobile
        ? "https://mprovision.demotv.example.com/Operation/Policy/LegalNotice"
        : "https://provision.demotv.example.com/Operation/Policy/LegalNotice"
    }
  ];

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: {
            position: "absolute",
            inset: 0,
            margin: 0,
            maxWidth: "100svw",
            maxHeight: "100svh",
            ...theme.layouts.flexColumn,
            borderRadius: 0
          }
        }}
      >
        <DialogTitle
          sx={{
            ...theme.layouts.flexAlignCenter,
            gap: "10px",
            boxSizing: "border-box",
            padding: "0 22px",
            height: "66px"
          }}
        >
          <Button variant="text" sx={{ width: "24px", height: "24px" }} onClick={onClose}>
            <ChevronLeft size={24} color={theme.palette.etc.textBlack} strokeWidth={2} />
          </Button>
        </DialogTitle>

        <DialogContent sx={{ position: "relative", padding: 0, overflowY: "auto" }}>
          <MenuItem
            onClick={() => {
              closeSoon();
              router.push("/home/settings/profile");
            }}
            sx={{
              ...theme.layouts.flexContainerCenter,
              gap: "12px",
              padding: "10px 16px !important",
              boxSizing: "border-box"
            }}
          >
            <Box sx={{ position: "relative", width: "40px", height: "40px" }}>
              <Box
                sx={{
                  position: "absolute",
                  width: "20px",
                  height: "20px",
                  bottom: "-4px",
                  right: "-4px",
                  borderRadius: "50%",
                  ...theme.layouts.flexContainerCenter,
                  backgroundColor: theme.palette.gray.G8,
                  zIndex: 10,
                  border: theme.presets.createBorder(theme.palette.etc.textWhite)
                }}
              >
                <Pencil color={theme.palette.etc.textBlack} strokeWidth={1} size={10} />
              </Box>
              <Box
                sx={{
                  position: "relative",
                  width: "46px",
                  height: "46px",
                  flexShrink: 0,
                  borderRadius: "100%",
                  overflow: "hidden"
                }}
              >
                <Image
                  src={session?.user.imagePath || "/icon-profile.svg"}
                  alt="프로필이미지"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </Box>
            </Box>
            <Typography sx={{ flexGrow: 0, ...theme.typography.variable.fix15Medium100 }}>{session?.user.displayName}</Typography>
          </MenuItem>
          <MenuItem
            sx={{
              minHeight: "56px !important",
              maxHeight: "56px !important",
              boxSizing: "border-box",
              padding: "19px  30px !important",
              ...theme.layouts.flexAlignCenter,
              gap: "8px",
              borderBottom: theme.presets.createBorder()
            }}
            onClick={() => {
              onClose();
              openChannelCreateModal();
            }}
          >
            <Image src={`/icon-addChannel-gray.svg`} alt="채널 생성하기 아이콘" width={18} height={18} />
            <Typography sx={{ ...theme.typography.variable.fix15Medium100 }}>채널 생성하기</Typography>
          </MenuItem>
          {session?.user.channelList.length > 0 && (
            <Accordion disableGutters elevation={0} defaultExpanded={false}>
              <AccordionSummary
                sx={{
                  minHeight: "auto",
                  margin: 0,
                  padding: "12px 30px",
                  "& .MuiAccordionSummary-content": {
                    margin: 0,
                    padding: 0,
                    minHeight: "auto"
                  },
                  minHeight: "45px",
                  maxHeight: "45px",
                  boxSizing: "border-box"
                }}
                expandIcon={<ChevronDown size={24} strokeWidth={1.5} color={theme.palette.etc.text2} />}
              >
                <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                  <Image src="/icon-myChannel-gray.svg" alt="내 채널 아이콘" width={20} height={20} />
                  <Typography sx={{ ...theme.typography.variable.fix15Medium100 }}>내 채널</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: 0 }}>
                <Stack sx={{ borderTop: theme.presets.createBorder() }}>
                  {session?.user.channelList.map((channel, i) => {
                    const isPrime = String(channel?.gradeName || "").toLowerCase() === "prime";
                    const dashboardPath = isPrime
                      ? `/home/dashboard/prime/${channel.channelId}`
                      : `/home/dashboard/${channel.channelId}`;
                    const myChannelPath = `/home/channel/${channel.handle}`;

                    return (
                      <Stack
                        key={i}
                        sx={{
                          backgroundColor: theme.palette.gray.G12,
                          borderBottom: theme.presets.createBorder(mode === "DARK" ? "#535353" : "#DCDFE6")
                        }}
                      >
                        <MenuItem
                          component={Link}
                          href={myChannelPath}
                          onClick={() => {
                            setHomeChannelId(channel.channelId);
                            closeSoon();
                          }}
                          sx={{
                            paddingLeft: "30px",
                            ...theme.layouts.flexAlignCenter,
                            gap: "10px"
                          }}
                        >
                          <Box
                            sx={{
                              position: "relative",
                              width: "24px",
                              height: "24px",
                              flexShrink: 0,
                              borderRadius: "100%",
                              overflow: "hidden"
                            }}
                          >
                            <Image
                              src={channel?.channelImage || "/img-channel-default.png"}
                              alt="채널이미지"
                              fill
                              style={{ objectFit: "cover" }}
                            />
                          </Box>
                          <Typography
                            className="text-max-1line "
                            sx={{ ...theme.typography.variable.smMedium100 }}
                          >{`${channel.name},${session?.user.displayName}`}</Typography>
                        </MenuItem>
                        <MenuItem
                          component={Link}
                          href={dashboardPath}
                          onClick={closeSoon}
                          sx={{ pl: "50px", pr: "16px", py: "10px", ...theme.layouts.flexAlignCenter, gap: "10px" }}
                        >
                          <Image
                            src="/icon-reply.svg"
                            alt="내 채널 대시보드"
                            width={12}
                            height={15}
                            style={{ marginTop: "-12px" }}
                          />
                          <Typography sx={{ ...theme.typography.variable.smMedium100 }}>대시보드</Typography>
                        </MenuItem>
                      </Stack>
                    );
                  })}
                </Stack>
              </AccordionDetails>
            </Accordion>
          )}
          <MenuItem
            sx={{
              minHeight: "45px !important",
              maxHeight: "45px !important",
              boxSizing: "border-box",
              padding: "12px 30px",
              ...theme.layouts.flexAlignCenter,
              gap: "8px",
              borderBottom: theme.presets.createBorder()
            }}
            onClick={() => {
              closeSoon();
              router.push("/home/notification");
            }}
          >
            <Image src="/icon-alarm-gray.svg" alt="알림 아이콘" width={18} height={18} />

            <Typography sx={{ ...theme.typography.variable.fix15Medium100 }}>알림</Typography>
          </MenuItem>
          <MenuList sx={{ padding: "10px 0", borderBottom: theme.presets.createBorder() }}>
            {menuSection1.map((v, i) => {
              return (
                <MenuItem
                  key={i}
                  sx={{
                    minHeight: "45px !important",
                    maxHeight: "45px !important",
                    boxSizing: "border-box",
                    padding: "12px 30px"
                  }}
                  onClick={e => {
                    if (v.onClick) return v.onClick(e);
                  }}
                >
                  <Typography sx={{ ...theme.typography.variable.fix15Medium100 }}>{v.label}</Typography>
                </MenuItem>
              );
            })}
          </MenuList>
          <MenuList sx={{ padding: "10px 0" }}>
            {menuSection2.map((v, i) => {
              return (
                <MenuItem
                  key={i}
                  sx={{
                    minHeight: "45px !important",
                    maxHeight: "45px !important",
                    boxSizing: "border-box",
                    padding: "12px 30px"
                  }}
                  onClick={() => {
                    if (v.link) return window.open(v.link, "_blank");
                  }}
                >
                  <Typography
                    sx={{
                      ...theme.typography.variable.fix15Medium100,
                      color: theme.palette.etc.text9,
                      ...(v.isBold && { ...theme.typography.variable.smBold100 })
                    }}
                  >
                    {v.label}
                  </Typography>
                </MenuItem>
              );
            })}
          </MenuList>
          <Typography
            sx={{
              ...theme.typography.variable.fix13Regular160,
              padding: "10px 30px 20px",
              borderTop: theme.presets.createBorder()
            }}
          >
            (주)데모미디어티브이는 통신판매중개시스템의 제공자로서 통신판매의 당사자가 아닙니다. 콘텐츠판매, 환불 등과 관련한 의무와
            책임은 판매자에게 있습니다.
          </Typography>
        </DialogContent>
      </Dialog>
      <ThemeSettingModal open={themePopperOpen} onClose={setThemePopperOpen} anchorEl={anchorElTheme} isMobile={isMobile} />
    </>
  );
}
