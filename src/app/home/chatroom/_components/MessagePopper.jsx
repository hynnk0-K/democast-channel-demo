"use client";

import { ClickAwayListener, MenuItem, MenuList, Popper, Typography, useTheme } from "@mui/material";

import BottomListSheet from "@/components/common/BottomListSheet";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useMessageStore from "@/store/messageStore";
import useSnackbarStore from "@/store/snackbarStore";
import useThemeStore from "@/store/useThemeStore";

export default function MessagePopper({ anchorEl, open, onClose, messageType, message, isDisablePortal = false }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const { data: session } = useSession();
  const { showSnackbar, showConfirmSnackbar } = useSnackbarStore();

  const openSendPostModal = useHomeStore(state => state.openSendPostModal);
  const openReportModal = useHomeStore(state => state.openReportModal);
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const mode = useThemeStore(state => state.mode);
  const { addToStorage, removeFromStorage, deleteMessage, reportMessage } = useMessageStore();

  const isStored = message?.storageYn === "Y";

  // 저장하기
  const handleStore = async e => {
    e?.stopPropagation();
    try {
      const result = await addToStorage(message.chatId);

      if (result.success) {
        showSnackbar("메시지를 보관함에 저장했습니다.");
      } else {
        showSnackbar(result.message, "success");
      }
      onClose();
    } catch (error) {
      console.error("저장 실패", error);
      showSnackbar("메시지 저장에 실패했습니다.", "error");
    }
  };

  // 보관 해제
  const handleRemoveFromStorage = async e => {
    e?.stopPropagation();
    try {
      await removeFromStorage(message.chatId);
      showSnackbar("메시지가 보관함에서 제거되었습니다.");
      onClose();
    } catch (error) {
      console.error("보관 해제 실패", error);
      showSnackbar("보관 해제에 실패했습니다.");
    }
  };

  // 삭제하기
  const handleDelete = e => {
    e?.stopPropagation();
    onClose();

    showConfirmSnackbar("메시지를 삭제하시겠습니까?", async () => {
      try {
        await deleteMessage(message.chatId);
        showSnackbar("메시지가 삭제되었습니다.");
      } catch (error) {
        console.error("삭제 실패", error);
        showSnackbar("메시지 삭제에 실패했습니다.", "error");
      }
    });
  };

  // 메시지 보내기
  const handleSendMessage = e => {
    e?.stopPropagation();
    if (!session?.user?.accessToken) {
      return openLoginModal();
    }

    openSendPostModal({
      userDisplayName: message.senderDisplayName || message.sender,
      channelId: message.channelId,
      userId: message.sender
    });

    onClose();
  };

  // 신고하기 - 모달 열기
  const handleOpenReportModal = e => {
    e?.stopPropagation();
    if (!session?.user?.accessToken) {
      return openLoginModal();
    }

    openReportModal({
      chatId: message.chatId,
      channelId: message.channelId,
      postId: null, // 메시지 신고이므로 postId는 null
      id: null
    });

    onClose();
  };

  // 메뉴 아이템 구성
  const getMenuItems = () => {
    const isSend = messageType === "send";
    const isStorage = messageType === "storage";
    const isReceive = messageType === "receive";

    const items = [];

    items.push({
      label: isStored ? "보관해제" : "저장하기",
      icon: "icon-more-cardSave",
      onClick: isStored ? handleRemoveFromStorage : handleStore,
      disabled: isStorage && !isStored,
      borderBottom: true
    });

    items.push({
      label: "삭제하기",
      icon: "icon-postDelete",
      onClick: handleDelete,
      borderBottom: true
    });

    items.push({
      label: "메시지 보내기",
      icon: "icon-more-message",
      isStyles: true,
      onClick: handleSendMessage,
      disabled: isSend,
      borderBottom: true
    });

    items.push({
      label: "신고하기",
      icon: "icon-more-report",
      onClick: handleOpenReportModal,
      disabled: isSend
    });

    return items;
  };

  // const getMenuItems = () => {
  //   const items = [];

  //   // 받은 메시지 - 저장하기, 삭제하기, 메시지 보내기, 신고하기
  //   if (messageType === "receive") {
  //     items.push({
  //       label: "저장하기",
  //       icon: "icon-more-cardSave",
  //       onClick: handleStore
  //     });
  //     items.push({
  //       label: "삭제하기",
  //       icon: "icon-postDelete",
  //       onClick: handleDelete,
  //       borderBottom: true
  //     });
  //     items.push({
  //       label: "메시지 보내기",
  //       icon: "icon-more-message",
  //       onClick: handleSendMessage,
  //       borderBottom: true
  //     });
  //     items.push({
  //       label: "신고하기",
  //       icon: "icon-more-report",
  //       onClick: handleOpenReportModal
  //     });
  //   }

  //   // 보낸 메시지 - 저장하기, 삭제하기
  //   if (messageType === "send") {
  //     items.push({
  //       label: "저장하기",
  //       icon: "icon-more-cardSave",
  //       onClick: handleStore,
  //       borderBottom: true
  //     });
  //     items.push({
  //       label: "삭제하기",
  //       icon: "icon-postDelete",
  //       onClick: handleDelete
  //     });
  //   }

  //   // 보관함 메시지 - 보관 해제, 신고하기
  //   if (messageType === "storage") {
  //     items.push({
  //       label: "보관해제",
  //       icon: "icon-more-cardSave",
  //       onClick: handleRemoveFromStorage,
  //       borderBottom: true
  //     });
  //     items.push({
  //       label: "신고하기",
  //       icon: "icon-morereport",
  //       onClick: handleOpenReportModal
  //     });
  //   }

  //   return items;
  // };

  const menuItems = getMenuItems();

  if (isMobile) {
    return (
      <BottomListSheet
        open={open}
        onClose={onClose}
        items={menuItems.map((menu, idx) => ({
          key: idx,
          label: menu.label,
          value: menu,
          icon: menu.icon,
          disabled: menu.disabled,
          isStyles: menu.isStyles,
          height: "56px"
        }))}
        onItemClick={(menuItem, event) => {
          if (menuItem?.disabled) {
            event?.stopPropagation();
            event?.preventDefault();
            return;
          }
          menuItem?.onClick?.(event);
        }}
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
        zIndex: 200,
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
                onClick={menu.onClick}
                sx={{
                  ...theme.layouts.flexAlignCenter,
                  gap: "8px",
                  paddingX: "20px",
                  height: "48px",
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
                <Typography sx={{ ...theme.typography.variable.smMedium100 }}>{menu.label}</Typography>
              </MenuItem>
            ))}
          </MenuList>
        </ClickAwayListener>
      </div>
    </Popper>
  );
}
