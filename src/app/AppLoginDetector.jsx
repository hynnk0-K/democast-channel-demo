"use client";

import { useEffect } from "react";

import { usePathname } from "next/navigation";

import { getSession, signIn } from "next-auth/react";

import useAuthStore from "@/store/authStore";

export default function AppLoginDetector() {
  const pathname = usePathname();

  useEffect(() => {
    // 어드민 페이지에서는 실행하지 않음 (완전 분리)
    // console.log(pathname?.startsWith("/admin"), "isadmin?");
    if (pathname?.startsWith("/admin")) {
      // console.log(pathname?.startsWith("/admin"), "isadmin?");
      return;
    }

    const handleAppLogin = async () => {
      const token = localStorage.getItem("accessToken");
      const appLoginCompleted = localStorage.getItem("appLoginCompleted");

      if (!token || appLoginCompleted !== "true") return;

      localStorage.setItem("DEMOCAST_APP_STATE", "true");

      const result = await signIn("app-token-login", {
        redirect: false,
        token
      });

      if (result?.ok) {
        const session = await getSession();
        useAuthStore.getState().login({
          userId: session?.user.userId,
          token: session?.user.accessToken,
          userName: session?.user.userName,
          displayName: session?.user.displayName,
          channelList: session?.user.channelList || [],
          imagePath: session?.user.imagePath,
          firstLogin: session?.user.firstLogin,
          isApp: session?.user.isApp
        });
      }
    };

    window.addEventListener("appLoginSuccess", handleAppLogin);

    return () => {
      window.removeEventListener("appLoginSuccess", handleAppLogin);
    };
  }, [pathname]);

  return null;
}
