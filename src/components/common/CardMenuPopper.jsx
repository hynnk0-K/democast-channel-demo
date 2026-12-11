"use client";

import { useMemo } from "react";

import { ClickAwayListener, MenuItem, MenuList, Popper, Typography, useTheme } from "@mui/material";

import BottomListSheet from "@/components/common/BottomListSheet";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";
import useThemeStore from "@/store/useThemeStore";

import api from "@/utils/api";
import { devLog } from "@/utils/log";

export default function CardMenuPopper({
  anchorEl,
  open,
  onClose,
  cardData,
  isHome = false,
  setCommonModalState,
  refetch,
  offset = [],
  isDisablePortal = false,
  handleSubscribe,
  isFetch = false
}) {
  const theme = useTheme();
  const { data: session } = useSession();
  const isMobile = useIsMobile();
  const showSnackbar = useSnackbarStore(state => state.showSnackbar);
  const openSendPostModal = useHomeStore(state => state.openSendPostModal);
  const openReportModal = useHomeStore(state => state.openReportModal);
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const mode = useThemeStore(state => state.mode);
  const handleMenuSubscribe = async () => {
    if (isHome && cardData.isSubscribe === "Y") {
      setCommonModalState(true);
      return;
    }

    if (isFetch) {
      try {
        const res = await api.post(`/channel/subscribe`, {
          channelId: String(cardData.channelId),
          userId: session?.user.userId
        });

        if (res?.data?.returnCode === 200) {
          const message = res.data.data;

          if (message.includes("취소")) {
            useSnackbarStore.getState().showSnackbar(`${cardData.channelName}채널 구독을 취소했어요.`);
          } else if (message.includes("되었")) {
            if (cardData.userGrade === 2) {
              useSnackbarStore
                .getState()
                .showSnackbar(
                  `${cardData.channelName}채널을 구독했어요. 유료 콘텐츠를 클릭하면, 결제 후 콘텐츠를 확인할 수 있어요.`
                );
            } else {
              useSnackbarStore.getState().showSnackbar(`${cardData.channelName}채널을 구독했어요.`);
            }
          }
          refetch();
        }
      } catch (error) {
        console.error("구독 실패:", error);
      }

      return;
    }

    handleSubscribe(cardData.channelId, cardData.channelName, cardData.userGrade);
  };

  const handlePostSaved = async () => {
    try {
      const res = await api.post(`/post/save`, {
        postId: cardData.myPostId ? cardData.myPostId : cardData.id
      });
      if (res?.data.returnCode === 200) {
        showSnackbar("보관 게시물에 저장되었습니다.");
        refetch();
      }
    } catch (error) {
      devLog("error", "🔻 구독 실패", error);
    }
  };

  const handleReportClick = async e => {
    e.stopPropagation();
    e.preventDefault();

    if (!session?.user.accessToken) {
      return openLoginModal();
    }
    if (Number(cardData.channelId) === 9999) {
      showSnackbar("onAir글은 신고할 수 없습니다.", "error");
      return;
    }
    openReportModal(cardData);
  };

  const handleSendPostClick = async e => {
    e.stopPropagation();
    if (Number(cardData.channelId) === 9999) {
      showSnackbar("onAir채널은 메세지를 보낼 수 없습니다.", "error");
      return;
    }
    openSendPostModal({
      ...cardData,
      userId: cardData.createId
    });
  };

  const allMenuItems = [
    {
      icon: "icon-more-share",
      label: "구독하기",
      onClick: () => {
        handleMenuSubscribe();
      },
      height: "40px"
    },
    {
      icon: "icon-more-cardSave",
      label: "저장하기",
      disabled: cardData.isSubscribe !== "Y",
      onClick: handlePostSaved,
      height: "56px"
    },
    {
      icon: "icon-more-message",
      label: "메세지 보내기",
      isStyles: true,
      disabled: Number(cardData.channelId) === 9999,
      onClick: e => handleSendPostClick(e),
      height: "56px"
    },
    {
      icon: "icon-more-report",
      label: "신고하기",
      disabled: Number(cardData.channelId) === 9999,
      onClick: handleReportClick,
      height: "56px"
    }
  ];

  const menuItems = useMemo(() => {
    return allMenuItems.filter(item => {
      if (cardData.isSubscribe === "Y") {
        if (item.label === "구독하기") {
          return false;
        }
      }

      if (!session?.user.accessToken) {
        return ["구독하기", "신고하기"].includes(item.label);
      }

      return true;
    });
  }, [open, session?.user, cardData.isSubscribe]);

  const handleItemClick = (menuItem, event) => {
    if (menuItem.disabled) {
      if (event) {
        event.stopPropagation();
        event.preventDefault();
      }
      return;
    }
    menuItem.onClick(event);
    onClose();
  };

  if (isMobile) {
    return (
      <BottomListSheet
        open={open}
        onClose={onClose}
        items={menuItems.map((menu, idx) => ({
          label: menu.label,
          value: menu,
          key: idx,
          icon: menu.icon,
          disabled: menu.disabled,
          isStyles: menu.isStyles,
          height: menu.height
        }))}
        onItemClick={handleItemClick}
        showIcon={true}
        itemPadding="12px 30px"
      />
    );
  }

  return (
    <Popper
      open={open}
      anchorEl={anchorEl}
      disablePortal={isDisablePortal}
      placement="bottom-end"
      sx={{
        zIndex: 300,
        borderRadius: "10px",
        width: "100%",
        maxWidth: "200px",
        border: theme.presets.createBorder("#DCDFE6"),
        boxShadow: "0px 2px 12px -2px #0000001A",
        backgroundColor: theme.palette.background.paper
      }}
      {...(offset.length
        ? {
            modifiers: [
              {
                name: "offset",
                options: {
                  offset
                }
              }
            ]
          }
        : {})}
    >
      <div onClick={e => e.stopPropagation()} onMouseDown={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()}>
        <ClickAwayListener onClickAway={onClose}>
          <MenuList>
            {menuItems.map((menu, idx) => (
              <MenuItem
                key={idx}
                disabled={menu.disabled}
                onClick={e => {
                  if (menu.disabled) {
                    e.stopPropagation();
                    e.preventDefault();
                    return;
                  }
                  menu.onClick(e);
                  onClose();
                }}
                sx={{
                  ...theme.layouts.flexAlignCenter,
                  gap: "8px",
                  paddingX: "20px",
                  height: "48px",
                  "&.Mui-disabled": {
                    opacity: 1,
                    ...(menu.disabled && mode === "DARK" && { opacity: 0.5 })
                  },
                  ...(menu.disabled ? { pointerEvents: "none", ...(mode === "DARK" && { opacity: 0.5 }) } : {}),
                  "&::before": {
                    content: '""',
                    width: "18px",
                    height: "18px",
                    display: "block",
                    backgroundImage: `url('/${menu.icon}-gray.svg')`,
                    backgroundSize: "cover",
                    transition: "background-image 0.2s ease-in-out"
                  },
                  ...(!menu.disabled && {
                    "&:hover::before": {
                      backgroundImage: `url('/${menu.icon}-black.svg')`
                    }
                  }),
                  ...(menu.isStyles && {
                    borderTop: theme.presets.createBorder("#DCDFE6"),
                    borderBottom: theme.presets.createBorder("#DCDFE6")
                  })
                }}
              >
                <Typography
                  sx={{ ...theme.typography.variable.smMedium100, ...(menu.disabled ? { color: theme.palette.gray.G45 } : {}) }}
                >
                  {menu.label}
                </Typography>
              </MenuItem>
            ))}
          </MenuList>
        </ClickAwayListener>
      </div>
    </Popper>
  );
}
