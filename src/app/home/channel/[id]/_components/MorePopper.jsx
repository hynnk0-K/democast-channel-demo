import { useMemo } from "react";

import { useRouter } from "next/navigation";

import { ClickAwayListener, MenuItem, MenuList, Popper, Typography, useTheme } from "@mui/material";

import BottomListSheet from "@/components/common/BottomListSheet";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";
import useThemeStore from "@/store/useThemeStore";

export default function MorePopper({ channelId, channelData, open, anchorEl, onClose, isMyCannel = false, isPrime = false }) {
  const theme = useTheme();
  const router = useRouter();
  const { data: session } = useSession();
  const showSnackbar = useSnackbarStore(state => state.showSnackbar);
  const openSendPostModal = useHomeStore(state => state.openSendPostModal);
  const openReportModal = useHomeStore(state => state.openReportModal);
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const mode = useThemeStore(state => state.mode);

  const handleReportClick = () => {
    if (!session?.user.accessToken) {
      onClose();
      return openLoginModal();
    }
    openReportModal({ channelId, channelName: channelData.channelName, displayName: channelData.profile.displayName });
    onClose();
  };

  const handleSendPostClick = () => {
    if (!session?.user.accessToken) {
      onClose();
      return openLoginModal();
    }

    const userId = channelData?.profile?.userId;

    if (!userId) {
      showSnackbar("사용자 정보를 불러오는 중입니다. 잠시 후 다시 시도해 주세요.");
      return;
    }
    openSendPostModal({ userId, channelName: channelData.channelName, displayName: channelData.profile.displayName });
    onClose();
  };

  const handleCopyLink = async () => {
    const link = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(link);
        showSnackbar("링크가 복사되었습니다.");
      } catch (err) {
        console.error("복사 실패:", err);
        showSnackbar("링크 복사에 실패했습니다.");
      }
    } else {
      const input = document.createElement("input");
      input.value = link;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showSnackbar("링크가 복사되었습니다.");
    }
    onClose();
  };

  const handleGoDashboard = () => {
    const dashboardPath = isPrime ? `/home/dashboard/prime/${channelId}` : `/home/dashboard/${channelId}`;
    router.push(dashboardPath);
    onClose();
  };

  const allMenuItems = useMemo(() => {
    if (isMyCannel) {
      return [
        { icon: "icon-link", label: "링크 복사", onClick: handleCopyLink },
        { icon: "icon-dashboard", label: "채널 대시보드 가기", onClick: handleGoDashboard }
      ];
    } else {
      return [
        {
          icon: "icon-more-message",
          label: "메세지 보내기",
          onClick: handleSendPostClick,
          disabled: Number(channelId) === 9999
        },
        { icon: "icon-more-report", label: "신고하기", onClick: handleReportClick, disabled: Number(channelId) === 9999 }
      ];
    }
  }, [channelId, isMyCannel]);

  if (useIsMobile()) {
    return (
      <BottomListSheet
        open={open}
        onClose={onClose}
        showIcon={true}
        items={allMenuItems}
        onItemClick={item => item.onClick && !item.disabled && item.onClick()}
      />
    );
  }

  return (
    <Popper
      open={open}
      anchorEl={anchorEl}
      disablePortal={false}
      placement="bottom-end"
      sx={{
        zIndex: 60,
        borderRadius: "10px",
        overflow: "hidden",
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
            {allMenuItems.map((menu, idx) => (
              <MenuItem
                key={idx}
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
                  ...(menu.disabled
                    ? { pointerEvents: "none", ...(mode === "DARK" && { ...(mode === "DARK" && { opacity: 0.5 }) }) }
                    : {}),
                  ...(idx === 0 && { borderBottom: theme.presets.createBorder("#DCDFE6") }),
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
                  "&:hover::before": {
                    backgroundImage: `url('/${menu.icon}-black.svg')`
                  }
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
