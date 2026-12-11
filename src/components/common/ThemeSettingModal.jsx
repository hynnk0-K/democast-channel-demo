"use client";

import { Box, ClickAwayListener, ListItem, Paper, Popper, Radio, RadioGroup, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { Check } from "lucide-react";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useThemeStore from "@/store/useThemeStore";

import api from "@/utils/api";
import { AppBridge } from "@/utils/appBridge";

import BottomListSheet from "./BottomListSheet";

export default function ThemeSettingModal({ open, onClose, anchorEl }) {
  const theme = useTheme();
  const { data: session } = useSession();
  const mode = useThemeStore(state => state.mode);
  const displaySetting = useThemeStore(state => state.displaySetting);
  const setMode = useThemeStore(state => state.setMode);
  const isMobile = useIsMobile();

  const handleThemeChange = async value => {
    const newDisplaySetting = value;

    const current = useAuthStore.getState().userSetting;

    const payload = {
      ...current,
      displaySetting: newDisplaySetting
    };

    try {
      const res = await api.post("/my/setting", payload, {
        headers: { Authorization: `Bearer ${session?.user.accessToken}` }
      });

      if (res.data.returnCode === 200) {
        useAuthStore.getState().setDisplaySetting(newDisplaySetting);
        useThemeStore.getState().setDisplaySetting(newDisplaySetting);

        if (newDisplaySetting === "MACHINE") {
          const mq = window.matchMedia("(prefers-color-scheme: dark)");
          const systemTheme = mq.matches ? "DARK" : "LIGHT";
          useThemeStore.getState().setMode(systemTheme);
        } else {
          useThemeStore.getState().setMode(newDisplaySetting);
        }

        if (session?.user.isApp) {
          AppBridge.modeChange(newDisplaySetting);
        }

        onClose(false);
      }
    } catch (e) {
      console.error("디스플레이 설정 업데이트 실패", e);
    }
  };

  if (isMobile) {
    const menuItems = [
      { label: "기기 테마", value: "MACHINE", key: 0 },
      { label: "밝은 모드", value: "LIGHT", key: 1 },
      { label: "다크 모드", value: "DARK", key: 2 }
    ];

    return (
      <BottomListSheet open={open} onClose={onClose}>
        <ListItem
          sx={{
            minHeight: "56px",
            height: "56px",
            ...theme.typography.variable.smRegular150,
            color: theme.palette.etc.text8
          }}
        >
          화면 설정
        </ListItem>
        {menuItems.map(v => {
          const selected = displaySetting === v.value;
          return (
            <ListItem
              key={v.key}
              sx={{
                ...theme.layouts.flexAlignCenter,
                gap: "8px",
                minHeight: "56px",
                height: "56px",
                ...theme.typography.variable.smMedium150,
                color: theme.palette.etc.text5,
                padding: "16px 30px"
              }}
              onClick={() => handleThemeChange(v.value)}
            >
              {selected ? <Check strokeWidth={1.5} color={theme.palette.etc.text2} /> : <Box sx={{ width: 24, height: 24 }} />}
              {v.label}
            </ListItem>
          );
        })}
      </BottomListSheet>
    );
  }
  if (!anchorEl) return null;

  return (
    <ClickAwayListener onClickAway={() => onClose(false)}>
      <Popper
        open={open}
        anchorEl={anchorEl}
        placement="right-start"
        modifiers={[{ name: "offset", options: { offset: [0, 10] } }]}
        sx={{ zIndex: 1600 }}
      >
        <Paper
          sx={{
            borderRadius: "10px",
            minWidth: "220px",
            overflow: "hidden",
            ...theme.layouts.flexColumn,
            border: theme.presets.createBorder(),
            boxShadow: "0px 2px 12px 0px #0000001A"
          }}
        >
          <RadioGroup value={mode} onChange={e => setMode(e.target.value)} sx={{ padding: "8px 0" }}>
            {[
              { value: "MACHINE", label: "기기 테마" },
              { value: "LIGHT", label: "밝은 모드" },
              { value: "DARK", label: "다크 모드" }
            ].map(option => {
              const selected = displaySetting === option.value;
              return (
                <Box
                  key={option.value}
                  sx={{
                    position: "relative",
                    minHeight: "40px",
                    maxHeight: "40px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    margin: 0,
                    cursor: "pointer",
                    padding: "8px 20px",
                    "&:hover": {
                      backgroundColor: theme.palette.gray.G12
                    },
                    "&:hover .hover-target": {
                      color: theme.palette.brand.primary
                    },
                    "&:hover > svg": {
                      stroke: theme.palette.brand.primary
                    }
                  }}
                  onClick={() => handleThemeChange(option.value)}
                >
                  <Radio
                    value={option.value}
                    checked={selected}
                    sx={{
                      position: "absolute",
                      opacity: 0,
                      width: 0,
                      height: 0,
                      pointerEvents: "none"
                    }}
                  />

                  {selected ? (
                    <Check strokeWidth={1.5} color={theme.palette.etc.text2} />
                  ) : (
                    <Box sx={{ width: 24, height: 24 }} />
                  )}

                  <Box
                    className="hover-target"
                    sx={{
                      color: theme.palette.etc.text5,
                      fontSize: "14px",
                      fontWeight: selected ? 500 : 400
                    }}
                  >
                    {option.label}
                  </Box>
                </Box>
              );
            })}
          </RadioGroup>
        </Paper>
      </Popper>
    </ClickAwayListener>
  );
}
