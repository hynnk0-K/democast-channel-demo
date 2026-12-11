"use client";

import { useEffect, useRef, useState } from "react";

import { useRouter } from "next/navigation";

import { Box, Button, Stack, useTheme } from "@mui/material";

import { RequiredCheckModal, SettingMenu, WriteEditor, WritePreview } from "@/app/home/write/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { ArrowLeft } from "lucide-react";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";

import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

import { WriteFilters } from "./_components";

export default function WritePage() {
  const theme = useTheme();
  const { data: session, status } = useSession();
  const editorRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [commentYn, setCommentYn] = useState(true);
  const openPreview = useHomeStore(state => state.openPreview);
  const [loading, setLoading] = useState(false);

  const { handleSubmit, watch, setValue } = useForm({
    defaultValues: { channelId: "", categoryId: "", openYn: "", commentYn: "Y", membershipType: "" }
  });

  const router = useRouter();
  const closeFooter = useHomeStore(state => state.closeFooter);

  const [previewContent, setPreviewContent] = useState();
  const [requiredState, setRequiredState] = useState(false);
  const [requiredKey, setRequiredKey] = useState("");

  const isMobile = useIsMobile();

  useEffect(() => {
    closeFooter();
  }, []);

  // 비로그인시 라우트로 강제 이동했을 경우 막기
  if (status === "loading") return null;

  if (status === "unauthenticated" || !session?.user) {
    if (typeof window !== "undefined") {
      alert("접근 권한이 없습니다.");
      router.back();
    }
    return null;
  }

  if (loading) return <Box></Box>;

  const handleEditorChange = ({ title, content }) => {
    const hasTitle = title?.trim() !== "";
    const hasContent = content?.replace(/<[^>]+>/g, "").trim() !== "";
    setIsActive(hasTitle || hasContent);
  };

  const handleEditorPreview = () => {
    if (!editorRef.current) return;
    const title = editorRef.current.getTitle();
    const content = editorRef.current.getContent();
    setPreviewContent({ title, content });
    openPreview();
  };

  const handleUploadContentImages = async content => {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = content;

    tempDiv.querySelectorAll("div").forEach(div => {
      const onlyImg = div.querySelector("img");
      if (onlyImg) {
        div.replaceWith(onlyImg);
      }
    });

    const imgs = Array.from(tempDiv.querySelectorAll("img"));
    const uploadedImgs = [];

    for (const img of imgs) {
      const fileUrl = img.src;

      if (!fileUrl.startsWith("data:")) continue;

      const file = await fetch(fileUrl)
        .then(res => res.blob())
        .then(blob => new File([blob], "upload.png", { type: blob.type }));

      const formData = new FormData();
      formData.append("files", file);

      // fileUploadDto 추가
      const fileUploadDto = {
        path: "C:/Users/scadaict/Desktop/allData/",
        attachmentYn: "N"
      };
      formData.append("fileUploadDto", JSON.stringify(fileUploadDto));

      try {
        const { data } = await api.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });

        img.src = data;
        uploadedImgs.push(data);
      } catch (err) {
        console.error("이미지 업로드 실패:", err);
      }
    }

    return {
      content: tempDiv.innerHTML,
      postImg: uploadedImgs.join(",")
    };
  };

  // 최종 업로드
  const onSubmit = handleSubmit(async form => {
    const errors = [];
    const title = editorRef.current?.getTitle();
    const content = editorRef.current?.getContent();

    console.log(form);

    if (!form.channelId) errors.push("channelId");
    if (!form.categoryId) errors.push("categoryId");
    if (commentYn === null || commentYn === undefined) errors.push("commentYn");
    if (!form.membershipType) errors.push("membershipType");
    if (!form.openYn) errors.push("openYn");

    const plainText = content.replace(/<[^>]+>/g, "");

    const isGrade = form.gradeName === "prime";

    if (!isGrade && plainText.length > 280) errors.push("overContent");

    if (errors.length > 0) {
      setRequiredKey(errors[0]);
      setRequiredState(true);
      return;
    }

    setLoading(true);
    const { channelName, gradeName, ...restForm } = form;

    const { content: updatedContent, postImg } = await handleUploadContentImages(content);

    const payload = {
      ...restForm,
      channelId: restForm?.channelId,
      title,
      content: updatedContent,
      postImg,
      commentYn: commentYn ? "Y" : "N"
    };

    try {
      const res = await api.post("/post", payload);
      if (res.data.success === "true") {
        setLoading(false);
        useSnackbarStore.getState().showSnackbar("게시물을 성공적으로 업로드하였습니다.");
        router.push("/home");
      }
    } catch (err) {
      setLoading(false);
      useSnackbarStore.getState().showSnackbar("게시물을 업로드 실패하였습니다.");
      console.error("게시글 업로드 실패:", err);
    }
  });

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.default,
        ...theme.layouts.flexColumn,
        alignItems: "center"
      }}
    >
      {isMobile ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            width: "100%",
            minHeight: "40px",
            maxHeight: "40px",
            marginBottom: "20px"
          }}
        >
          <Button
            variant={isActive ? "default" : "disabled"}
            onClick={handleSubmit(onSubmit)}
            sx={{ width: "100px", height: "40px", ...theme.typography.variable.smMedium100 }}
          >
            업로드
          </Button>
        </Box>
      ) : (
        <Box
          sx={{
            ...theme.layouts.flexContainerBetween,
            gap: "10px",
            minHeight: "72px",
            maxHeight: "72px",
            boxSizing: "border-box",
            padding: "16px 20px",
            width: "100%"
          }}
        >
          <Button
            onClick={() => router.back()}
            variant="text"
            sx={{
              width: "32px",
              height: "32px",
              boxSizing: "border-box",
              backgroundColor: theme.palette.gray.G8,
              ...theme.layouts.flexContainerCenter,
              "&:hover": {
                backgroundColor: theme.palette.gray.G40
              },
              ...(isMobile && {
                minWidth: 0
              })
            }}
          >
            <ArrowLeft size={28} color={theme.palette.etc.text8} strokeWidth={1.5} />
          </Button>
          <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "12px" }}>
            <Button
              variant="outlined"
              onClick={handleEditorPreview}
              sx={{
                width: "100px",
                height: "40px",
                ...theme.typography.variable.smMedium100,
                color: "#999"
              }}
            >
              미리보기
            </Button>

            <Button
              variant={isActive ? "default" : "disabled"}
              onClick={handleSubmit(onSubmit)}
              sx={{ width: "100px", height: "40px", ...theme.typography.variable.smMedium100 }}
            >
              업로드
            </Button>
          </Box>
        </Box>
      )}

      <Stack
        sx={{
          width: "100%",
          maxWidth: "600px",
          height: isMobile ? "calc(100svh - 130px)" : "calc(100svh - 72px)",
          ...theme.layouts.flexColumn,
          gap: "30px"
        }}
      >
        <WriteFilters watch={watch} setValue={setValue} />
        <WriteEditor ref={editorRef} onChange={handleEditorChange} />
      </Stack>

      <SettingMenu onChange={setCommentYn} />
      <WritePreview previewContent={previewContent} />
      <RequiredCheckModal open={requiredState} onClose={() => setRequiredState(false)} errorKey={requiredKey} />
    </Box>
  );
}
