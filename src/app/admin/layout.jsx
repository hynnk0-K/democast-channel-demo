"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Stack, Typography, useTheme } from "@mui/material";

import { AdminLoginPopup, AdminRegisterPopup, AdminSidebar, Breadcrumb } from "@/app/admin/_components";

import useAdminAuthStore from "@/store/adminAuthStore";

export default function AdminLayout({ children }) {
  const { adminAccessToken, isAdminAuthorized, hasHydrated, setAdminAuthorized, removeAdminAccessToken, adminUserId } =
    useAdminAuthStore();
  const router = useRouter();
  const theme = useTheme();

  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminRegister, setShowAdminRegister] = useState(false);

  useEffect(() => {
    if (!hasHydrated) return; // persist 로딩 끝날 때까지 기다림

    if (adminAccessToken === "") {
      setShowAdminLogin(true);
    } else {
      setAdminAuthorized(true);
    }
  }, [hasHydrated]);

  const handleAdminLoginSuccess = () => {
    setShowAdminLogin(false);
    setAdminAuthorized(true);
    router.push("/admin");
  };

  const handleAdminLogout = () => {
    removeAdminAccessToken();
    setAdminAuthorized(false);
    setShowAdminLogin(true);
  };

  return (
    <>
      {showAdminLogin && (
        <AdminLoginPopup
          open={showAdminLogin}
          onSuccess={handleAdminLoginSuccess}
          onOpenRegister={() => {
            setShowAdminLogin(false);
            setShowAdminRegister(true);
          }}
        />
      )}
      {showAdminRegister && (
        <AdminRegisterPopup
          open={showAdminRegister}
          onSuccess={() => {
            setShowAdminRegister(false);
            setShowAdminLogin(true);
          }}
          onClose={() => {
            setShowAdminRegister(false);
            setShowAdminLogin(true);
          }}
        />
      )}

      {isAdminAuthorized && (
        <Box sx={{ height: "100vh", display: "flex", overflow: "hidden" }}>
          <AdminSidebar handleLogout={handleAdminLogout} />
          <Stack sx={{ flex: 1, height: "100%", overflow: "hidden" }}>
            {/* 헤더 */}
            <Stack direction="row" spacing={2} sx={{ px: "20px", py: "16px", alignItems: "center", justifyContent: "flex-end" }}>
              <Stack spacing={1} alignItems="center">
                <Typography sx={{ ...theme.typography.variable.smRegular150, color: theme.palette.etc.text12 }}>
                  {adminUserId}님 로그인 되었습니다
                </Typography>
              </Stack>
              <Image src="/admin/AdminAvatar.png" alt="AdminAvatar" width={40} height={40} />
            </Stack>
            {/* 본문 */}
            <Stack sx={{ flex: 1, height: `calc(100% - 72px)`, overflow: "hidden" }}>
              <Breadcrumb />
              <Box sx={{ flex: 1, bgcolor: theme.palette.background.admin, overflow: "hidden" }}>{children}</Box>
            </Stack>
          </Stack>
        </Box>
      )}
    </>
  );
}
