"use client";

import { useCallback, useEffect, useRef } from "react";

import { Box, Button, Dialog, DialogContent, DialogTitle, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { WriteEditor } from "@/app/home/write/_components";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";

import useSnackbarStore from "@/store/snackbarStore";

import adminApi from "@/utils/adminApi";

export default function AdminWriteEditor({ open, onClose, mode = "create", noticeId = null, type, refetch }) {
  const theme = useTheme();
  const { showSnackbar } = useSnackbarStore.getState();
  const editorRef = useRef(null);
  const { handleSubmit, reset, getValues } = useForm({
    defaultValues: {
      subject: "",
      content: ""
    }
  });

  const fetchEditContent = useCallback(async () => {
    try {
      const res = type === "event" ? await adminApis.getEventDetail(noticeId) : await adminApis.getNoticeDetail(noticeId);
      if (res.data.returnCode === 200) {
        const { subject, content } = res.data.data;

        reset({ subject, content });

        editorRef.current?.setTitle(subject);
        editorRef.current?.setContent(content);
      }
    } catch (err) {
      console.error("컨텐츠 상세 조회 조회 실패:", err);
    }
  }, [noticeId, mode]);

  useEffect(() => {
    if (!open) return;

    if (mode === "create" && !noticeId) {
      reset({ subject: "", content: "" });
      editorRef.current?.reset();
    }

    if (mode === "edit" && noticeId) {
      fetchEditContent();
    }
  }, [open, mode, noticeId]);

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

    for (const img of imgs) {
      const fileUrl = img.src;

      if (!fileUrl.startsWith("data:")) continue;

      const file = await fetch(fileUrl)
        .then(res => res.blob())
        .then(blob => new File([blob], "upload.png", { type: blob.type }));

      const formData = new FormData();
      formData.append("files", file);

      const fileUploadDto = {
        path: "C:/Users/scadaict/Desktop/allData/",
        attachmentYn: "N"
      };
      formData.append("fileUploadDto", JSON.stringify(fileUploadDto));

      try {
        const { data } = await adminApi.post("/upload", formData);
        img.src = data;
      } catch (err) {
        console.error("이미지 업로드 실패:", err);
      }
    }

    return tempDiv.innerHTML;
  };

  const hasBase64Image = html => {
    return /<img[^>]+src=["']data:image\//i.test(html);
  };

  const handlePostContent = async form => {
    if (!editorRef.current) return;

    const subject = editorRef.current.getTitle();
    let content = editorRef.current.getContent();

    if (mode === "edit") {
      if (!form.subject.trim()) {
        showSnackbar("제목을 입력해주세요.", "warning");
        return;
      }

      if (!form.content.trim()) {
        showSnackbar("내용을 입력해주세요.", "warning");
        return;
      }
    } else {
      if (!subject.trim()) {
        showSnackbar("제목을 입력해주세요.", "warning");
        return;
      }

      if (!content.trim()) {
        showSnackbar("내용을 입력해주세요.", "warning");
        return;
      }
    }

    try {
      // 이미지가 있으면 먼저 업로드
      if (hasBase64Image(content)) {
        content = await handleUploadContentImages(content);
      }

      const payload = { subject, content };

      const submitApiMap = {
        create: {
          event: adminApis.createEvent,
          notice: adminApis.createNotice
        },
        edit: {
          event: adminApis.updateEvent,
          notice: adminApis.updateNotice
        }
      };

      const apiFn = submitApiMap[mode]?.[type];
      if (!apiFn) throw new Error("잘못된 mode 또는 type");

      const res = mode === "edit" ? await apiFn(noticeId, payload) : await apiFn(payload);
      if (res.returnCode === 200) {
        reset({ subject: "", content: "" });
        editorRef.current?.reset();
        onClose();
        refetch();
      }
    } catch (e) {
      console.error("게시글 저장 실패:", e);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      fullWidth={false}
      PaperProps={{
        sx: {
          position: "fixed",
          margin: 0,
          borderRadius: "12px",
          width: "95%",
          height: "95%",
          maxWidth: "95%",
          maxHeight: "95%",
          ...theme.layouts.flexColumn,
          overflow: "hidden",
          zIndex: 50
        }
      }}
    >
      <DialogTitle
        sx={{
          ...theme.layouts.flexContainerBetween,
          gap: "10px",
          minHeight: "72px",
          maxHeight: "72px",
          boxSizing: "border-box"
        }}
      >
        <Button
          onClick={onClose}
          variant="text"
          sx={{
            width: "32px",
            height: "32px",
            boxSizing: "border-box",
            ...theme.layouts.flexContainerCenter,
            transition: "all 0.2s",
            "&:hover": {
              backgroundColor: theme.palette.gray.G12
            }
          }}
        >
          <X size={20} color={theme.palette.etc.text7} strokeWidth={1.5} />
        </Button>
        <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "15px" }}>
          <Button
            variant="default"
            sx={{ fontSize: "14px", width: "100px" }}
            type="submit"
            onClick={handleSubmit(handlePostContent)}
          >
            보내기
          </Button>
        </Box>
      </DialogTitle>
      <DialogContent
        sx={{
          position: "relative",
          ...theme.layouts.flexColumn
        }}
      >
        <form
          style={{
            margin: "0 auto",
            maxWidth: "600px",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "30px"
          }}
        >
          <Typography
            sx={{ ...theme.typography.variable.xlBold150, padding: "10px 0", borderBottom: theme.presets.createBorder() }}
          >
            {type === "event" && "이벤트/프로모션"}
            {type === "notice" && "공지사항"}
          </Typography>
          <WriteEditor ref={editorRef} initialTitle={getValues("subject")} initialContent={getValues("content")} />
        </form>
      </DialogContent>
    </Dialog>
  );
}
