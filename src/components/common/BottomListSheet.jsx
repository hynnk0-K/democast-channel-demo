"use client";

import { Box, List, ListItem, ListItemButton, ListItemText, SwipeableDrawer, useTheme } from "@mui/material";

import useThemeStore from "@/store/useThemeStore";

export default function BottomListSheet({
  open,
  onClose,
  children,
  items,
  onItemClick,
  itemPadding = "12px 30px",
  maxHeight = "80vh",
  showIcon = false
}) {
  const theme = useTheme();
  const mode = useThemeStore(state => state.mode);
  if (!open) return;

  const handleItemClick = (item, event) => {
    if (item.disabled) {
      if (event) {
        event.stopPropagation();
        event.preventDefault();
      }
      return;
    }
    if (onItemClick) {
      onItemClick(item.value !== undefined ? item.value : item, event);
    }
    onClose();
  };

  const handleClose = event => {
    if (event) {
      event.stopPropagation();
    }
    onClose();
  };

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={handleClose}
      // 모달보다 위에 표시되도록 드로어 z-index 조정
      ModalProps={{
        sx: { zIndex: 1300, position: "relative" }
      }}
      PaperProps={{
        sx: { margin: "10px", marginBottom: "10px", borderRadius: "16px", overflow: "hidden", maxHeight }
      }}
    >
      {/* max 높이를 넘을 경우 스크롤 생성 및 핸들바 고정 */}
      <Box
        sx={{
          width: "100%",
          paddingTop: "8px",
          paddingBottom: "8px",
          overflowY: "auto"
        }}
      >
        <Box
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: "14px",
            backgroundColor: theme.palette.background.default,
            zIndex: 2,

            "&::after": {
              content: '""',
              position: "absolute",
              top: "8px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "64px",
              height: "4px",
              backgroundColor: theme.palette.gray.G40,
              borderRadius: "2px"
            }
          }}
        />
        {items ? (
          <List sx={{ padding: 0 }}>
            {items.map((item, index) => (
              <ListItem key={item.key || item.value || index} disablePadding>
                <ListItemButton
                  disabled={item.disabled}
                  onClick={e => handleItemClick(item, e)}
                  sx={{
                    padding: itemPadding,
                    minHeight: item.height || "56px",
                    height: item.height || "56px",
                    ...theme.layouts.flexAlignCenter,
                    gap: "8px",
                    ...(item.disabled ? { pointerEvents: "none", ...(mode === "DARK" && { opacity: 0.5 }) } : {}),
                    ...(showIcon &&
                      item.icon && {
                        "&::before": {
                          content: '""',
                          width: "18px",
                          height: "18px",
                          display: "block",
                          backgroundImage: `url('/${item.icon}-gray.svg')`,
                          backgroundSize: "cover"
                        }
                      }),
                    ...(item.isStyles && {
                      borderTop: theme.presets.createBorder("#DCDFE6"),
                      borderBottom: theme.presets.createBorder("#DCDFE6")
                    })
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      ...theme.typography.variable.smMedium140
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        ) : (
          children
        )}
      </Box>
    </SwipeableDrawer>
  );
}
