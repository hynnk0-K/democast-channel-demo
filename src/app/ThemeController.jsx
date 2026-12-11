"use client";

import { useEffect } from "react";

import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useThemeStore from "@/store/useThemeStore";

export default function ThemeController() {
  const { data: session } = useSession();

  const { setMode, displaySetting, setDisplaySetting } = useThemeStore();
  const userSetting = useAuthStore(state => state.userSetting);

  // 시스템 테마 감지 함수
  const getSystemTheme = () => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    return mq.matches ? "DARK" : "LIGHT";
  };

  useEffect(() => {
    window.onAppThemeChange = mode => {
      setDisplaySetting(mode);

      if (mode === "MACHINE") {
        const systemTheme = getSystemTheme();
        setMode(systemTheme);
        document.documentElement.setAttribute("data-theme", systemTheme);
      } else {
        setMode(mode);
        document.documentElement.setAttribute("data-theme", mode);
      }
    };

    return () => {
      delete window.onAppThemeChange;
    };
  }, [setMode, setDisplaySetting]);

  useEffect(() => {
    if (!session?.user || !userSetting) return;

    const pref = userSetting.displaySetting;
    setDisplaySetting(pref);

    if (pref === "MACHINE") {
      const systemTheme = getSystemTheme();
      setMode(systemTheme);
      document.documentElement.setAttribute("data-theme", systemTheme);
    } else {
      setMode(pref); // 강제 LIGHT or DARK
      document.documentElement.setAttribute("data-theme", pref);
    }
  }, [session?.user, userSetting]);

  // 기기 테마 변경 감지 (MACHINE일 때만)
  useEffect(() => {
    if (displaySetting !== "MACHINE") return;

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      const systemTheme = mq.matches ? "DARK" : "LIGHT";
      setMode(systemTheme);
      document.documentElement.setAttribute("data-theme", systemTheme);
    };

    mq.addEventListener("change", handler);
    handler();

    return () => mq.removeEventListener("change", handler);
  }, [displaySetting]);

  // 비로그인 사용자는 displaySetting 기반
  useEffect(() => {
    if (session?.user) return;

    if (displaySetting === "MACHINE") {
      const systemTheme = getSystemTheme();
      setMode(systemTheme);
      document.documentElement.setAttribute("data-theme", systemTheme);
    } else {
      setMode(displaySetting);
      document.documentElement.setAttribute("data-theme", displaySetting);
    }
  }, [displaySetting, session?.user]);

  return null;
}
