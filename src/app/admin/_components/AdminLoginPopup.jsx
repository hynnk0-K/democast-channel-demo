"use client";

import { useState } from "react";

import { Box, Button, InputAdornment, Modal, Stack, TextField, Typography, useTheme } from "@mui/material";

import useAdminAuthStore from "@/store/adminAuthStore";

import adminApi from "@/utils/adminApi";
import { devLog } from "@/utils/log";

export default function AdminLoginPopup({ open, onSuccess, onOpenRegister }) {
  const theme = useTheme();
  const [adminUserId, setAdminUserId] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminEmail, setAdminEmail] = useState("");

  const handleAdminLogin = async () => {
    try {
      const response = await adminApi.post("/admin/signin", {
        userId: adminUserId,
        password: adminPassword
      });

      const token = response.data.token || response.data.accessToken;
      if (!token) {
        alert(response.data.returnMessage || "로그인 실패");
        return;
      }

      // 🔐 토큰 저장
      useAdminAuthStore.getState().setAdminAccessToken(token);
      useAdminAuthStore.getState().setAdminUserId(adminUserId);

      // 🧾 메뉴 리스트 요청
      const menuRes = await adminApi.get("/system/getMenuAuth", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      // devLog("info", "메뉴리스트", menuRes);
      const menuList = menuRes.data.menuList;
      if (menuList) {
        useAdminAuthStore.getState().setAdminMenuList(menuList);
      }

      onSuccess(); // 로그인 성공 콜백
    } catch (error) {
      console.error("로그인 실패", error);
      alert("아이디 또는 비밀번호를 확인해주세요.");
    }
  };

  return (
    <Modal open={open}>
      <Box
        sx={{
          width: 400,
          bgcolor: theme.palette.background.default,
          mx: "auto",
          mt: "10vh",
          p: 4,
          borderRadius: 2,
          boxShadow: 24,
          borderTop: "6px solid #005BAC"
        }}
      >
        <Stack spacing={2}>
          {/* 헤더 */}
          <Typography variant="h6" fontWeight={700} textAlign="center">
            데모캐스트TV <span style={{ color: "#888" }}>ADMIN</span>
          </Typography>

          <Box sx={{ height: "2px", bgcolor: "#FFCC00" }} />

          <TextField
            label="사용자 아이디"
            variant="outlined"
            fullWidth
            value={adminUserId}
            onChange={e => setAdminUserId(e.target.value)}
          />

          <TextField
            label="비밀번호"
            type="password"
            variant="outlined"
            fullWidth
            value={adminPassword}
            onChange={e => setAdminPassword(e.target.value)}
          />

          <TextField
            label="이메일 인증"
            variant="outlined"
            fullWidth
            value={adminEmail}
            onChange={e => setAdminEmail(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Button
                    variant="contained"
                    sx={{
                      fontSize: "0.75rem",
                      bgcolor: "#005BAC",
                      "&:hover": { bgcolor: "#004a99" }
                    }}
                  >
                    인증번호발송
                  </Button>
                </InputAdornment>
              )
            }}
          />

          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "#005BAC",
                fontWeight: 600,
                "&:hover": { bgcolor: "#004a99" }
              }}
              onClick={handleAdminLogin}
            >
              로그인
            </Button>

            <Button
              variant="outlined"
              fullWidth
              onClick={onOpenRegister}
              sx={{
                borderColor: "#bbb",
                color: theme.palette.etc.text6,
                fontWeight: 600,
                "&:hover": {
                  borderColor: "#888",
                  bgcolor: "#f9f9f9"
                }
              }}
            >
              운영자등록
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
}
