"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Accordion, AccordionDetails, AccordionSummary, Box, Menu, MenuItem, Stack, Typography, useTheme } from "@mui/material";

import BusinessInfoModal from "@/app/home/_components/BusinessInfoModal";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronDown, ChevronRight, Pencil } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useThemeStore from "@/store/useThemeStore";

import { AppBridge } from "@/utils/appBridge";

import ThemeSettingModal from "./ThemeSettingModal";

export default function ProfileDropdownMenu({ anchorEl, open, onClose }) {
  const theme = useTheme();
  const router = useRouter();
  const { data: session } = useSession();
  const logout = useAuthStore(state => state.logout);
  const openBusinessModal = useHomeStore(state => state.openBusinessModal);
  const openChannelCreateModal = useHomeStore(state => state.openChannelCreateModal);
  const closeSoon = () => setTimeout(onClose, 0);
  const isMobile = useIsMobile();
  const [themePopperOpen, setThemePopperOpen] = useState(false);
  const [anchorElTheme, setAnchorElTheme] = useState(null);
  const setHomeChannelId = useHomeStore(state => state.setHomeChannelId);
  const mode = useThemeStore(state => state.mode);

  const menuList = [
    {
      icon: "/icon-addChannel",
      label: "채널 생성하기",
      onClick: () => {
        onClose();
        openChannelCreateModal();
      },
      isLine: session?.user.channelList.length === 0
    },
    { icon: "/icon-myChannel", label: "내 채널", hasChannel: session?.user.channelList.length > 0 },
    {
      icon: "/icon-alarm",
      label: "알림",
      isLine: true,
      onClick: () => {
        closeSoon();
        router.push("/home/notification");
      }
    },
    {
      label: "화면설정",
      onClick: e => {
        e.stopPropagation();
        setAnchorElTheme(e.currentTarget);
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
    },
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
    <Menu
      id="profile-menu"
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      MenuListProps={{ "aria-labelledby": "profile-button" }}
      PaperProps={{
        sx: {
          border: theme.presets.createBorder(),
          borderRadius: "12px",
          width: "220px",
          marginTop: "12px"
        }
      }}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right"
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right"
      }}
      disableAutoFocusItem
      disableRestoreFocus
      keepMounted
    >
      <MenuItem
        onClick={() => {
          closeSoon();
          router.push("/home/settings/profile");
        }}
        sx={{
          borderBottom: theme.presets.createBorder(),
          ...theme.layouts.flexAlignCenter,
          gap: "10px",
          padding: "10px 16px !important",
          boxSizing: "border-box"
        }}
      >
        <Box sx={{ position: "relative", width: "40px", height: "40px" }}>
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              ...theme.layouts.flexContainerCenter,
              backgroundColor: theme.palette.gray.G8,
              zIndex: 60,
              border: theme.presets.createBorder(theme.palette.etc.textWhite)
            }}
          >
            <Pencil color={theme.palette.etc.textBlack} size={8} />
          </Box>
          <Box
            sx={{
              position: "relative",
              width: "40px",
              height: "40px",
              flexShrink: 0,
              borderRadius: "100%",
              overflow: "hidden"
            }}
          >
            <Image src={session?.user.imagePath || "/icon-profile.svg"} alt="프로필이미지" fill style={{ objectFit: "cover" }} />
          </Box>
        </Box>
        <Typography sx={{ ...theme.typography.variable.defaultBold100, flexGrow: 1 }}>{session?.user.displayName}</Typography>
      </MenuItem>
      {menuList.map((v, i) => {
        if (v.label === "내 채널" && !v.hasChannel) return null;
        return v.hasChannel ? (
          <Accordion
            key={i}
            disableGutters
            elevation={0}
            defaultExpanded={false}
            sx={{ borderBottom: theme.presets.createBorder() }}
          >
            <AccordionSummary
              sx={{
                minHeight: "auto",
                margin: 0,
                padding: "6px 16px",
                "& .MuiAccordionSummary-content": {
                  margin: 0,
                  padding: 0,
                  minHeight: "auto"
                },
                minHeight: "40px",
                maxHeight: "40px",
                boxSizing: "border-box"
              }}
              expandIcon={<ChevronDown size={24} strokeWidth={1.5} color={theme.palette.etc.text2} />}
            >
              <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                <Image src={`${menuList[1].icon}-gray.svg`} alt={menuList[1].label} width={20} height={20} />
                <Typography sx={{ ...theme.typography.variable.smMedium100 }}>{menuList[1].label}</Typography>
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
        ) : (
          <MenuItem
            key={i}
            sx={{
              minHeight: "40px !important",
              maxHeight: "40px !important",
              boxSizing: "border-box",
              padding: "10px 16px !important",
              ...(v.icon ? { ...theme.layouts.flexAlignCenter, gap: "10px" } : {}),
              ...(v.isBold ? { borderTop: theme.presets.createBorder() } : {}),
              ...(v.isLine ? { borderBottom: theme.presets.createBorder() } : {})
            }}
            onClick={e => {
              if (v.onClick) return v.onClick(e);
              if (v.link) return window.open(v.link, "_blank");
            }}
          >
            {v.icon && <Image src={`${v.icon}-gray.svg`} alt={v.label} width={18} height={18} />}

            <Typography
              sx={{ ...theme.typography.variable.smMedium100, ...(v.isBold ? { ...theme.typography.variable.smBold100 } : {}) }}
            >
              {v.label}
            </Typography>
          </MenuItem>
        );
      })}

      <MenuItem
        sx={{
          padding: "10px 16px",
          minHeight: "40px",
          maxHeight: "40px",
          boxSizing: "border-box",
          borderTop: theme.presets.createBorder(),
          ...theme.layouts.flexAlignCenter,
          gap: "10px"
        }}
        onClick={() => openBusinessModal()}
      >
        <Typography sx={{ ...theme.typography.variable.smMedium100 }}>&copy; 데모캐스트TV 사업자 정보</Typography>
        <ChevronRight size={24} strokeWidth={1.5} color={theme.palette.etc.text2} />
      </MenuItem>
      <Typography sx={{ ...theme.typography.variable.xsRegular160, padding: "10px 16px" }}>
        (주)데모미디어티브이는 통신판매중개시스템의 제공자로서 통신판매의 당사자가 아닙니다. 콘텐츠판매, 환불 등과 관련한 의무와
        책임은 판매자에게 있습니다.
      </Typography>

      <BusinessInfoModal />
      <ThemeSettingModal open={themePopperOpen} onClose={setThemePopperOpen} anchorEl={anchorElTheme} />
    </Menu>
  );
}
