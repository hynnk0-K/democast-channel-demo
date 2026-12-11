"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import { useSessionUpdater } from "@/hooks/useSessionUpdater";
import { Pencil } from "lucide-react";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";

import useAuthStore from "@/store/authStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

// import { updateProfileAction } from "../../../api/actions/profileAction";

export default function ProfilePage() {
  const theme = useTheme();
  const { data: session } = useSession();
  const editUserInfo = useAuthStore(state => state.editUserInfo);
  const fileInputRef = useRef(null);
  const { updateUserProfile } = useSessionUpdater();
  const [previewImage, setPreviewImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  // const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { isDirty }
  } = useForm({
    defaultValues: {
      displayName: "",
      imagePath: ""
    }
  });

  const fetchProfile = async () => {
    try {
      const res = await api.get("/my/profile", {
        headers: { Authorization: `Bearer ${session?.user.accessToken}` }
      });

      const { data, returnCode } = res.data;

      if (returnCode === 200) {
        reset({
          displayName: data.displayName,
          imagePath: data.imagePath
        });
        setPreviewImage(data.imagePath);
      }
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    fetchProfile();
  }, []);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleUploadImage = e => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("imagePath", file, { shouldDirty: true });
      setSelectedFile(file);

      const reader = new FileReader();
      reader.onload = event => setPreviewImage(event.target?.result);
      reader.readAsDataURL(file);
      e.target.value = "";
    }
  };
  const onSubmit = async form => {
    console.log(form);
    // setLoading(true);

    try {
      const formData = new FormData();

      const profileRequest = {
        displayName: form.displayName
      };

      formData.append("profileRequest", JSON.stringify(profileRequest));

      if (selectedFile) {
        formData.append("imageFile", form.imagePath);
      }
      const res = await api.patch("/my/profile", formData, {
        headers: {
          Authorization: `Bearer ${session?.user.accessToken}`,
          "Content-Type": "multipart/form-data"
        }
      });

      // console.log(res);
      if (res?.data.returnCode === 200) {
        useSnackbarStore.getState().showSnackbar("프로필이 수정되었습니다.");
        updateUserProfile({
          userId: res?.data.data.userId,
          imagePath: res?.data.data.imagePath,
          displayName: res?.data.data.displayName
        });
        editUserInfo(res?.data.data);
        reset(form);
        fetchProfile();
      }
    } catch (e) {
      // setLoading(false);
      console.log(e);
    }
  };

  return (
    <Box sx={{ display: "flex", scrollbarGutter: "stable" }}>
      <Stack sx={{ gap: "30px", maxWidth: "720px", width: "100%", margin: "50px auto" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px" }}>
          <Stack sx={{ gap: "16px" }}>
            <Typography sx={{ ...theme.typography.variable.xxlBold100, color: theme.palette.etc.text2 }}>프로필 편집</Typography>
            <Typography sx={{ ...theme.typography.variable.smMedium150, color: theme.palette.etc.text8 }}>
              프로필 이미지와 필명을 입력합니다.
            </Typography>
          </Stack>

          <Button
            onClick={handleSubmit(onSubmit)}
            variant={isDirty ? "default" : "disabled"}
            sx={{
              marginLeft: "auto",
              backgroundColor: isDirty ? theme.palette.brand.primary : theme.palette.gray.G22,
              color: isDirty ? theme.palette.etc.textWhite : theme.palette.etc.text8,
              padding: "12px 18px",
              height: "40px"
            }}
          >
            저장
          </Button>
        </Box>

        <Box sx={{ position: "relative", width: "100px", height: "100px", cursor: "pointer" }} onClick={handleImageClick}>
          <Box
            sx={{
              position: "absolute",
              bottom: "-4px",
              right: "-4px",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              ...theme.layouts.flexContainerCenter,
              backgroundColor: theme.palette.gray.G8,
              zIndex: 10,
              border: theme.presets.createBorder(theme.palette.etc.textWhite)
            }}
          >
            <Pencil color={theme.palette.etc.textBlack} size={12} />
          </Box>

          <Box
            sx={{
              position: "relative",
              width: "100px",
              height: "100px",
              borderRadius: "100%",
              overflow: "hidden",
              border: theme.presets.createBorder(theme.palette.etc.textWhite)
            }}
          >
            <Image src={previewImage || "/icon-profile.svg"} alt="프로필 이미지" fill style={{ objectFit: "cover" }} />
          </Box>
          <input type="file" ref={fileInputRef} accept="image/*" style={{ display: "none" }} onChange={handleUploadImage} />
        </Box>

        <Stack sx={{ gap: "8px" }}>
          <Typography sx={{ ...theme.typography.variable.defaultBold100, color: theme.palette.etc.text2 }}>필명</Typography>

          <input
            className="input-base"
            type="text"
            placeholder="필명"
            {...register("displayName", {
              onChange: e => setValue("displayName", e.target.value, { shouldDirty: true })
            })}
            style={{ color: theme.palette.etc.text8 }}
          />
        </Stack>
      </Stack>
    </Box>
  );
}
