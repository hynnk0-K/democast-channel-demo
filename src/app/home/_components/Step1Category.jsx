"use client";

import { useEffect, useState } from "react";

import { Button, Stack, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

export default function Step1Category({ user, setStep, setCategoryId, isSetting }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const categoryList = useHomeStore(state => state.categoryList);
  const [categoryIds, setCategoryIds] = useState([]);
  const groupSize = [2, 3, 2];
  const closeWelcomeModal = useAuthStore(state => state.closeWelcomeModal);

  const fetchCategory = async () => {
    try {
      const res = await api.get(`/user-category`, {
        headers: { Authorization: `Bearer ${user.accessToken}` }
      });

      const { data, returnCode } = res.data;
      if (returnCode === 200) {
        setCategoryIds(data.map(v => v.categoryId));
      }
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (!isSetting) return;
    fetchCategory();
  }, [user, isSetting]);

  const categoryGroups = groupSize.reduce((acc, size) => {
    const lastIndex = acc.reduce((sum, grp) => sum + grp.length, 0);
    acc.push(categoryList.slice(lastIndex, lastIndex + size));
    return acc;
  }, []);

  const toggleCategory = id => {
    setCategoryIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(v => v !== id);
      }
      return [...prev, id];
    });
  };

  const handleNext = async () => {
    if (!user.accessToken) return;

    try {
      const res = await api.post("/user-category", { categoryIds });

      if (res?.data.returnCode === 200) {
        setCategoryId(categoryIds);
        setStep(prev => prev + 1);
      }
    } catch (error) {
      console.error("관심카테고리 등록 실패", error);
    }
  };

  const handleCategoryEdit = async () => {
    if (!user.accessToken) return;

    try {
      const res = await api.post("/user-category", { categoryIds });

      if (res?.data.returnCode === 200) {
        setCategoryId(categoryIds);
        useSnackbarStore.getState().showSnackbar("관심사가 수정되었습니다.");
        closeWelcomeModal();
      }
    } catch (error) {
      console.error("관심카테고리 등록 실패", error);
    }
  };

  return (
    <Stack
      sx={{
        flexGrow: 1,
        position: "relative",
        ...theme.layouts.flexColumnCenter
      }}
    >
      {categoryGroups.map((group, i) => (
        <Stack key={i} direction="row" sx={{ flexWrap: "wrap", gap: "10px", marginTop: "20px" }}>
          {group.map(cat => (
            <Button
              key={cat.categoryId}
              variant="text"
              onClick={() => toggleCategory(cat.categoryId)}
              sx={{
                minWidth: "80px",
                padding: isMobile ? "8px 14px" : "8px 16px",
                borderRadius: "8px",
                border: theme.presets.createBorder(),
                backgroundColor: categoryIds.includes(cat.categoryId) ? "#FF550026" : "transparent",
                ...theme.typography.variable.defaultMedium150,
                color: theme.palette.etc.text1,
                ...(isMobile && { fontSize: "15px" })
              }}
            >
              {cat.categoryName}
            </Button>
          ))}
        </Stack>
      ))}

      <Button
        variant="default"
        sx={{
          height: "44px",
          marginTop: "120px",
          width: "100%",
          ...(isMobile && { marginTop: "auto", borderRadius: "10px" })
        }}
        type="button"
        onClick={() => {
          if (isSetting) {
            handleCategoryEdit();
          } else {
            handleNext();
          }
        }}
      >
        {isSetting ? "확인" : "계속하기"}
      </Button>
    </Stack>
  );
}
