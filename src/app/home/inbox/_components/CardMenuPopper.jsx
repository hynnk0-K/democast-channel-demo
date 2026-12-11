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

export default function CardMenuPopper({ anchorEl, open, onClose, cardData, isSaved = false, refetch }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const { data: session } = useSession();
  const showSnackbar = useSnackbarStore(state => state.showSnackbar);
  const toggleSubscribe = useHomeStore(state => state.toggleSubscribe);
  const openSendPostModal = useHomeStore(state => state.openSendPostModal);
  const openReportModal = useHomeStore(state => state.openReportModal);
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const mode = useThemeStore(state => state.mode);

  const handleSubscribe = async e => {
    e.stopPropagation();
    e.preventDefault();

    if (!session?.user.accessToken) {
      onClose();
      return openLoginModal();
    }

    try {
      const res = await api.post(`/channel/subscribe`, {
        channelId: cardData.channelId,
        userId: session?.user.userId
      });
      if (res?.data.returnCode === 200) {
        useSnackbarStore.getState().showSnackbar(res.data.data);
        toggleSubscribe(cardData.channelId);
        onClose();
        refetch();
      }
    } catch (error) {
      devLog("error", "🔻 구독 실패", error);
    }
  };

  const handlePostSaved = async () => {
    try {
      const res = await api.post(`/post/save`, {
        postId: cardData.postId
      });
      if (res?.data.returnCode === 200) {
        showSnackbar("보관 게시물에 저장되었습니다.");
        onClose();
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
    onClose();
  };

  const handleSendPostClick = async e => {
    e.stopPropagation();
    if (Number(cardData.channelId) === 9999) {
      showSnackbar("onAir채널은 메세지를 보낼 수 없습니다.", "error");
      return;
    }
    openSendPostModal(cardData);
    onClose();
  };

  const handleDeletePost = async e => {
    e.stopPropagation();

    try {
      const res = await api.patch(
        `/mypost`,
        { myPostId: cardData.myPostId },
        { headers: { Authorization: `Bearer ${session.user.accessToken}` } }
      );
      if (res?.data.returnCode === 200) {
        showSnackbar("게시물이 삭제되었습니다.");
        onClose();
        refetch();
      }
    } catch (error) {
      devLog("error", "🔻 구독 실패", error);
    }
    onClose();
  };

  const allMenuItems = [
    {
      icon: "icon-more-share",
      label: "구독하기",
      height: "40px",
      onClick: e => {
        handleSubscribe(e);
      }
    },
    {
      icon: "icon-postDelete",
      label: "삭제하기",
      height: "46px",
      onClick: e => handleDeletePost(e)
    },
    {
      icon: "icon-more-cardSave",
      label: "저장하기",
      disabled: cardData.isSubscribe !== "Y" || isSaved,
      onClick: handlePostSaved
    },
    {
      icon: "icon-more-message",
      label: "메세지 보내기",
      isStyles: true,
      disabled: Number(cardData.channelId) === 9999,
      onClick: e => handleSendPostClick(e)
    },
    { icon: "icon-more-report", label: "신고하기", disabled: Number(cardData.channelId) === 9999, onClick: handleReportClick }
  ];

  const handleItemClick = (menuItem, event) => {
    if (menuItem.disabled) {
      if (event) {
        event.stopPropagation();
        event.preventDefault();
      }
      return;
    }
    menuItem.onClick(event);
  };

  const menuItems = useMemo(() => {
    return allMenuItems.filter(item => {
      if (cardData.isSubscribe === "Y") {
        if (item.label === "구독하기") {
          return false;
        }
      }
      return true;
    });
  }, [open, session?.user, cardData.isSubscribe]);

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
      disablePortal={true}
      placement="bottom-end"
      sx={{
        zIndex: 100,
        borderRadius: "10px",
        width: "100%",
        maxWidth: "200px",
        border: theme.presets.createBorder("#DCDFE6"),
        boxShadow: "0px 2px 12px -2px #0000001A",
        backgroundColor: theme.palette.background.paper
      }}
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
                }}
                sx={{
                  ...theme.layouts.flexAlignCenter,
                  gap: "8px",
                  paddingX: "20px",
                  height: "48px",
                  ...(menu.disabled ? { pointerEvents: "none", ...(mode === "DARK" && { opacity: 0.5 }) } : {}),
                  "&.Mui-disabled": {
                    opacity: 1
                  },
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
