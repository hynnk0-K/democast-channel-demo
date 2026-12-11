"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { Box, Button, Stack, Tooltip, useTheme } from "@mui/material";

import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useThemeStore from "@/store/useThemeStore";

export default function TheSidebar() {
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const closeActivityPanel = useHomeStore(state => state.closeActivityPanel);
  const toggleActivityPanel = useHomeStore(state => state.toggleActivityPanel);
  const isActivityState = useHomeStore(state => state.isActivityState);
  const openSearchModal = useHomeStore(state => state.openSearchModal);
  const isSearchModalState = useHomeStore(state => state.isSearchModalState);
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const mode = useThemeStore(state => state.mode);
  const { data: session } = useSession();

  const menuList = [
    {
      label: "홈",
      icon: "icon-menu-home",
      route: "/home",
      activeType: "route",
      size: 24
    },
    {
      label: "받은 게시물",
      icon: "icon-menu-inbox",
      route: "/home/inbox",
      activeType: "route",
      size: 30
    },
    {
      label: "받은 메세지",
      icon: "icon-menu-chat",
      route: "/home/chatroom",
      activeType: "route",
      size: 24
    },
    {
      label: "활동",
      icon: "icon-menu-activity",
      click: toggleActivityPanel,
      activeType: "state",
      isActive: isActivityState,
      size: 26
    },
    {
      label: "검색",
      icon: "icon-menu-search",
      click: openSearchModal,
      activeType: "state",
      isActive: isSearchModalState,
      size: 24
    },
    {
      label: "게시글 쓰기",
      icon: "icon-post-white",
      route: "/home/write",
      fixedStyle: true,
      activeType: "route",
      useIconName: true,
      size: 24
    }
  ];

  return (
    <Box
      sx={{
        position: "fixed",
        left: 0,
        top: "152px",
        width: "36px",
        zIndex: 10,
        boxSizing: "border-box",
        border: theme.presets.createBorder(),
        padding: "10px 0",
        borderRadius: "0 18px 18px 0",
        ...theme.layouts.flexContainerCenter,
        gap: "3px",
        overflow: "hidden",
        transition: "width 0.3s ease-in-out, padding 0.3s ease-in-out",
        backgroundColor: theme.palette.background.default,
        "&:hover": {
          width: "72px",
          padding: "10px 8px"
        },

        "&:hover .menu-stack": { pointerEvents: "auto", opacity: 1, visibility: "visible", transform: "translateX(0px)" },

        "&:hover .handle-bar": {
          left: "calc(100% - 6px)"
        },
        [theme.breakpoints.down("md")]: {
          display: "none"
        },
        ...(session?.user.isApp && { display: "none" })
      }}
    >
      <Stack
        className="menu-stack"
        sx={{
          pointerEvents: "none",
          gap: "10px",
          justifyContent: "flex-start",
          opacity: 0,
          visibility: "hidden",
          transform: "translateX(-10px)",
          transition: "all 0.3s ease-in-out"
        }}
      >
        {menuList.map((v, i) => {
          const hasAnyStateActive = menuList.some(item => item.activeType === "state" && item.isActive);

          const isActive =
            v.activeType === "route" ? !hasAnyStateActive && pathname === v.route : v.activeType === "state" ? v.isActive : false;

          const iconSrc = v.useIconName
            ? `/${v.icon}.svg`
            : `/${v.icon}-${isActive ? `${mode === "DARK" ? "white" : "black"}` : "gray"}.svg`;

          const handleClick = () => {
            if (v.route === "/home") {
              if (pathname === "/home") {
                window.location.reload();
                return;
              }
              closeActivityPanel();
              router.push("/home");
              return;
            }
            if (v.click) {
              v.click();
              return;
            }

            if (!session?.user?.accessToken) {
              router.push("/home");
              openLoginModal();
              return;
            }

            if (v.route) {
              closeActivityPanel();
              router.push(v.route);
              return;
            }
          };

          return (
            <Tooltip key={i} title={v.label} placement="right">
              <Button
                onClick={handleClick}
                variant="text"
                sx={{
                  width: "56px",
                  height: "56px",
                  padding: "16px",
                  borderRadius: "10px",
                  boxSizing: "border-box",
                  minWidth: "auto",
                  backgroundColor: isActive && !v.fixedStyle && theme.palette.gray.G8,
                  "&:hover": {
                    backgroundColor: v.fixedStyle ? theme.palette.brand.primary : theme.palette.gray.G8
                  },
                  ...(v.fixedStyle && { backgroundColor: theme.palette.brand.primary })
                }}
              >
                <Image src={iconSrc} alt={v.label} width={v.size} height={v.size} />
              </Button>
            </Tooltip>
          );
        })}
      </Stack>
      <Box
        className="handle-bar"
        sx={{
          position: "absolute",
          top: "50%",
          transform: "translateY(-50%)",
          left: "2px",
          width: "3px",
          height: "40px",
          borderRadius: "100px",
          backgroundColor: "#c5c5c5",
          transition: "left 0.3s ease-in-out, background-color 0.3s",
          zIndex: 11
        }}
      />
    </Box>
  );
}
