"use client";

import { useEffect, useRef, useState } from "react";

import { Box, Button, Modal, Stack, useTheme } from "@mui/material";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

import { RequiredCheckModal, SettingMenu, WriteEditor, WriteFilters, WritePreview } from "@/app/home/write/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { useForm } from "react-hook-form";

import useDashboardStore from "@/store/dashboardStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

export default function WriteModal({ open, onClose, onUploaded, postId, onSaved }) {
  const theme = useTheme();
  const editorRef = useRef(null);

  const [isActive, setIsActive] = useState(false);
  const [commentYn, setCommentYn] = useState(true);

  const openPreview = useHomeStore(state => state.openPreview);
  const closeFooter = useHomeStore(state => state.closeFooter);

  const [loading, setLoading] = useState(false);
  const [previewContent, setPreviewContent] = useState();
  const [requiredState, setRequiredState] = useState(false);
  const [requiredKey, setRequiredKey] = useState("");

  const [initialTitle, setInitialTitle] = useState("");
  const [initialContent, setInitialContent] = useState("");

  const [readyToCompare, setReadyToCompare] = useState(false);

  const isMobile = useIsMobile();

  const { handleSubmit, watch, reset, setValue } = useForm({
    defaultValues: {
      channelId: "",
      categoryId: "",
      openYn: "",
      commentYn: "Y",
      membershipType: ""
    }
  });

  const [initialForm, setInitialForm] = useState({
    channelId: "",
    categoryId: "",
    membershipType: "",
    openYn: "",
    commentYn: "Y"
  });

  useEffect(() => {
    if (open) {
      closeFooter?.();
      setRequiredState(false);
      setRequiredKey("");
    } else {
      reset();
      setIsActive(false);
      setPreviewContent(undefined);
      setInitialTitle("");
      setInitialContent("");
      setLoading(false);
    }
  }, [open, reset, closeFooter]);

  useEffect(() => {
    if (open && postId) {
      fetchPostDetail(postId).then(() => {
        setReadyToCompare(true);
      });
    }
  }, [open, postId]);

  useEffect(() => {
    if (!readyToCompare) return;

    const subscription = watch(current => {
      const formChanged =
        current.channelId !== initialForm.channelId ||
        current.channelName !== initialForm.channelName ||
        current.categoryId !== initialForm.categoryId ||
        current.membershipType !== initialForm.membershipType ||
        current.openYn !== initialForm.openYn ||
        current.commentYn !== initialForm.commentYn;

      const editorTitle = editorRef.current?.getTitle() || "";
      const editorContent = editorRef.current?.getContent() || "";
      const titleChanged = editorTitle !== initialTitle;
      const contentChanged = editorContent.replace(/<[^>]+>/g, "").trim() !== initialContent.replace(/<[^>]+>/g, "").trim();

      setIsActive(formChanged || titleChanged || contentChanged);
    });

    return () => subscription.unsubscribe();
  }, [watch, readyToCompare, initialForm, initialTitle, initialContent]);

  const fetchPostDetail = async id => {
    try {
      setLoading(true);
      const res = await api.get(`/post/${id}`);
      const detailData = res?.data?.data;
      if (!detailData) return;

      reset({
        channelId: detailData?.channelId,
        channelName: detailData?.channelName,
        categoryName: detailData?.categoryName,
        membershipType: detailData.memberShipType ?? detailData.membershipType ?? "",
        openYn: detailData.openYn ?? "Y",
        commentYn: detailData.commentYn ?? "Y"
      });

      setInitialForm({
        channelId: detailData?.channelId,
        channelName: detailData?.channelName,
        categoryName: detailData?.categoryName,
        membershipType: detailData.memberShipType ?? detailData.membershipType ?? "",
        openYn: detailData.openYn ?? "Y",
        commentYn: detailData.commentYn ?? "Y"
      });

      setCommentYn((detailData.commentYn ?? "Y") === "Y");

      setInitialTitle(detailData.title || "");
      setInitialContent(detailData.article || detailData.content || "");
    } catch (e) {
      console.error("게시물 상세 조회 실패:", e);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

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

    // FixedImage div -> img로 풀어주기
    tempDiv.querySelectorAll("div").forEach(div => {
      const onlyImg = div.querySelector("img");
      if (onlyImg) div.replaceWith(onlyImg);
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

  const onSubmit = handleSubmit(async form => {
    const errors = [];

    if (!form.channelId) errors.push("channelId");
    if (!form.categoryId) errors.push("categoryId");
    if (form.commentYn === null || form.commentYn === undefined) errors.push("commentYn");
    if (!form.membershipType) errors.push("membershipType");
    if (!form.openYn) errors.push("openYn");

    if (errors.length > 0) {
      setRequiredKey(errors[0]);
      setRequiredState(true);
      return;
    }

    setLoading(true);

    const title = editorRef.current?.getTitle();
    const content = editorRef.current?.getContent();
    const { content: updatedContent, postImg } = await handleUploadContentImages(content);

    const parseChannelId = JSON.parse(form.channelId);

    const payload = {
      ...form,
      postId,
      channelId: parseChannelId?.channelId,
      title,
      content: updatedContent,
      postImg,
      commentYn: commentYn ? "Y" : "N"
    };

    try {
      const res = await api.post("/post", payload);
      if (res.data.success === "true") {
        onSaved?.();
        if (onSaved) {
          onSaved();
        }
        onUploaded?.(res.data);

        const fetchDashboard = useDashboardStore.getState().fetchDashboard;
        await fetchDashboard(parseChannelId.channelId);

        onClose?.();
        useSnackbarStore.getState().showSnackbar("게시물 수정이 완료되었습니다.", "success");
      }
    } catch (err) {
      console.error("게시글 업로드/수정 실패:", err);
      useSnackbarStore.getState().showSnackbar(err, "error");
    } finally {
      setLoading(false);
    }
  });

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={theme => ({
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "100%",
          maxWidth: "1420px",
          bgcolor: theme.palette.background.default,
          borderRadius: "12px",
          maxHeight: "90vh",
          overflowY: "auto",
          ...(isMobile && {
            inset: 0,
            maxWidth: "auto",
            maxHeight: "auto",
            transform: "none",
            borderRadius: 0
          })
        })}
        onClick={e => e.stopPropagation()}
      >
        {loading ? (
          <Box
            sx={theme => ({
              position: "absolute",
              inset: 0,
              backgroundColor: theme.palette.background.default,
              zIndex: 500,
              ...theme.layouts.flexAlignCenter,
              justifyContent: "center"
            })}
          ></Box>
        ) : (
          <Stack
            sx={{
              height: "90vh",
              backgroundColor: theme.palette.background.default,
              ...theme.layouts.flexColumn,
              alignItems: "center"
            }}
          >
            {/* 상단 헤더 */}
            <Box
              sx={theme => ({
                ...theme.layouts.flexContainerBetween,
                gap: "10px",
                minHeight: "72px",
                maxHeight: "72px",
                boxSizing: "border-box",
                padding: "16px 20px",
                width: "100%",
                position: "sticky",
                top: 0,
                zIndex: 10,
                backgroundColor: theme.palette.background.default
              })}
            >
              <Button
                onClick={onClose}
                variant="text"
                sx={{
                  width: "32px",
                  height: "32px",
                  backgroundColor: theme.palette.gray.G8,
                  ...theme.layouts.flexContainerCenter,
                  "&:hover": { backgroundColor: "#ddd" },
                  [theme.breakpoints.down("md")]: { minWidth: 0 }
                }}
              >
                <ArrowBackRoundedIcon sx={{ fontSize: "24px" }} />
              </Button>

              <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "12px" }}>
                {!isMobile && (
                  <Button
                    variant="outlined"
                    onClick={handleEditorPreview}
                    sx={{
                      width: "100px",
                      height: "40px",
                      ...theme.typography.variable.smMedium100,
                      color: "#0f0a0a"
                    }}
                  >
                    미리보기
                  </Button>
                )}

                <Button
                  variant={isActive ? "default" : "disabled"}
                  onClick={handleSubmit(onSubmit)}
                  sx={{
                    width: "100px",
                    height: "40px",
                    ...theme.typography.variable.smMedium100
                  }}
                >
                  업로드
                </Button>
              </Box>
            </Box>

            {/* 본문 */}
            <Stack
              sx={{
                width: "615px",
                height: "calc(90vh - 72px)",
                gap: "30px",
                flexGrow: 1,
                py: 3,
                ...(isMobile && {
                  width: "auto",
                  height: "100%",
                  padding: "0 22px"
                })
              }}
            >
              <WriteFilters watch={watch} setValue={setValue} isEdit={true} />
              <WriteEditor
                ref={editorRef}
                theme={theme}
                onChange={handleEditorChange}
                initialTitle={initialTitle}
                initialContent={initialContent}
              />
            </Stack>

            <SettingMenu onChange={setCommentYn} />
            <WritePreview previewContent={previewContent} />
            <RequiredCheckModal open={requiredState} onClose={() => setRequiredState(false)} errorKey={requiredKey} />
          </Stack>
        )}
      </Box>
    </Modal>
  );
}
