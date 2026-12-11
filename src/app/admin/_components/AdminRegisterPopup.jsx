"use client";

import { useState } from "react";

import { Button, FormControl, InputLabel, MenuItem, Modal, Select, Stack, TextField, Typography, useTheme } from "@mui/material";

import api from "@/utils/api";

export default function AdminRegisterPopup({ open, onSuccess, onClose }) {
  const theme = useTheme();
  //
  const roles = [
    { id: 1, label: "SUPER ADMIN" },
    { id: 2, label: "ADMINISTRATOR" },
    { id: 3, label: "READ ONLY" },
    { id: 4, label: "USER ADMIN" },
    { id: 5, label: "CATEGORY ADMIN" },
    { id: 6, label: "CONTENT ADMIN" },
    { id: 7, label: "PRODUCT SALES ADMIN" },
    { id: 8, label: "DATA ANALYTICS ADMIN" }
  ];
  const [form, setForm] = useState({
    userId: "",
    password: "",
    name: "",
    email: "",
    tel: "",
    permId: "",
    democastId: ""
  });

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    try {
      const postData = {
        userId: form.userId,
        password: form.password,
        name: form.name,
        email: form.email,
        permId: form.permId
        // role: form.permId,
        // democastId: form.democastId,
      };
      const res = await api.post("/admin/signup", postData);
      if (res.status === 200) {
        alert("회원가입 완료!");
        onSuccess();
      } else {
        alert("아이디 중복입니다.");
      }
    } catch (err) {
      console.error(err);
      alert("회원가입 실패: " + err?.response?.data?.message || "알 수 없는 오류");
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      disableEscapeKeyDown // ESC 키로 닫기 방지 (선택)
      BackdropProps={{
        onClick: e => e.stopPropagation() // ✅ 백드롭 클릭 차단
      }}
    >
      <Stack
        spacing={2}
        sx={{
          width: "100%",
          maxWidth: "420px",
          bgcolor: theme.palette.background.default,
          mx: "auto",
          mt: "10vh",
          p: 4,
          borderRadius: 2,
          boxShadow: 24
        }}
      >
        <Typography variant="h5" fontWeight={700} textAlign="center">
          데모캐스트TV <span style={{ color: "#888" }}>ADMIN</span>
        </Typography>

        <Typography fontSize="1rem" fontWeight={600}>
          운영자 등록
        </Typography>

        <TextField label="아이디" value={form.userId} onChange={e => handleChange("userId", e.target.value)} fullWidth />

        <TextField
          label="비밀번호"
          type="password"
          value={form.password}
          onChange={e => handleChange("password", e.target.value)}
          fullWidth
          helperText="영문 숫자 조합 시 10자 이상, 단일 조합 시 8자 이상"
        />

        <TextField label="이름" value={form.name} onChange={e => handleChange("name", e.target.value)} fullWidth />

        <TextField
          label="이메일"
          type="email"
          value={form.email}
          onChange={e => handleChange("email", e.target.value)}
          fullWidth
        />

        <TextField label="전화번호" value={form.tel} onChange={e => handleChange("tel", e.target.value)} fullWidth />

        <FormControl fullWidth>
          <InputLabel id="role-label">권한</InputLabel>
          <Select labelId="role-label" value={form.permId} onChange={e => handleChange("permId", e.target.value)} label="권한">
            {roles.map(role => (
              <MenuItem key={role.id} value={role.id}>
                {role.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          label="DEMOCAST ID"
          value={form.democastId}
          onChange={e => handleChange("democastId", e.target.value)}
          fullWidth
        />

        <Button variant="contained" onClick={handleSubmit} sx={{ mt: 2, bgcolor: "#005BAC", color: "#fff", fontWeight: 600 }}>
          등록
        </Button>
        <Button
          variant="contained"
          onClick={onClose}
          sx={{ mt: 2, bgcolor: "hsla(0, 0%, 52%, 1)", color: "#fff", fontWeight: 600 }}
        >
          취소
        </Button>
      </Stack>
    </Modal>
  );
}
