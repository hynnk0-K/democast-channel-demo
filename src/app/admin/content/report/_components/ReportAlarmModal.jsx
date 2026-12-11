"use client";

import { useCallback, useEffect, useState } from "react";

import Image from "next/image";

import { Box, Button, Dialog, DialogContent, DialogTitle, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";

import useSnackbarStore from "@/store/snackbarStore";

import { formatKoreanTime } from "@/utils/date";

export default function ReportAlarmModal({ open, onClose, title = "", mode = "create", reportId, refetch }) {
  const theme = useTheme();
  const [isEditing, setIsEditing] = useState(mode === "create");
  const { showSnackbar } = useSnackbarStore.getState();
  const { register, handleSubmit, reset, getValues } = useForm({
    defaultValues: {
      problem: "",
      channel: "",
      publicity: "",
      profit: ""
    }
  });

  const fetchReportNotification = useCallback(async () => {
    try {
      if (!reportId || mode === "create") {
        return;
      }

      const res = await adminApis.getReportNotification(reportId);
      if (res?.returnCode === 200) {
        const data = res.data;

        reset({
          problem: data.problem ?? "",
          channel: data.channel ?? "",
          publicity: data.publicity ?? "",
          profit: data.profit ?? ""
        });
      }
    } catch (err) {
      console.error("콘텐츠 신고 알림 상세 조회 조회 실패:", err);
    }
  }, [reportId, mode]);

  useEffect(() => {
    if (!open) return;

    if (mode === "create") {
      reset({
        problem: "",
        channel: "",
        publicity: "",
        profit: ""
      });
      setIsEditing(true);
    }

    if (mode === "view") {
      fetchReportNotification();
      setIsEditing(false);
    }
  }, [open, mode, reportId]);

  const onSubmit = async form => {
    const body = {
      reportId: reportId,
      problem: form.problem,
      channel: form.channel,
      publicity: form.publicity,
      profit: form.profit
    };

    try {
      const res = await adminApis.createReportNotification(body);
      if (res.status === 200) {
        showSnackbar("신고 알림이 정상적으로 저장되었습니다.", "success", true);
        reset();
        onClose();
        refetch();
      }
    } catch (err) {
      console.error(err);
      showSnackbar("신고 알림 저장 실패하였습니다.", "error", true);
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
          <X size={20} color={theme.palette.etc.textBlack} strokeWidth={1.5} />
        </Button>
        <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "15px" }}>
          {mode === "view" && (
            <Button variant="outlined" sx={{ fontSize: "14px", width: "100px" }} onClick={() => setIsEditing(true)}>
              수정
            </Button>
          )}
          <Button variant="default" sx={{ fontSize: "14px", width: "100px" }} type="submit" onClick={handleSubmit(onSubmit)}>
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
          style={{ margin: "0 auto", maxWidth: "600px", width: "100%", gap: "16px", display: "flex", flexDirection: "column" }}
        >
          <Typography
            sx={{ ...theme.typography.variable.xlBold150, padding: "10px 0", borderBottom: theme.presets.createBorder() }}
          >
            신고하기
          </Typography>
          <Typography sx={{ ...theme.typography.variable.defaultRegular140, color: theme.palette.etc.text5 }}>
            게시물 제목 : {title}
          </Typography>
          <Typography sx={{ ...theme.typography.variable.smRegular140, color: theme.palette.etc.text8 }}>
            접수 날짜 : {formatKoreanTime(new Date())}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "56px" }}>
            <Stack sx={{ gap: "10px", flex: 1 }}>
              <Typography sx={{ ...theme.typography.variable.defaultBold140 }}>발생한 문제</Typography>

              {isEditing ? (
                <textarea
                  {...register("problem")}
                  className="textarea-base"
                  style={{ height: "82px", fontSize: "16px" }}
                  placeholder="텍스트를 입력해주세요."
                />
              ) : (
                <Typography
                  sx={{ ...theme.typography.variable.defaultRegular150, color: theme.palette.etc.text8, padding: "17px" }}
                >
                  {getValues("problem") ? getValues("problem") : "-"}
                </Typography>
              )}
            </Stack>

            <Stack sx={{ gap: "10px", width: "150px" }}>
              <Box
                sx={{
                  width: "150px",
                  height: "88px",
                  borderRadius: "10px",
                  bgcolor: theme.palette.gray.G5,
                  overflow: "hidden",
                  borderRadius: "6px",
                  position: "relative",
                  ...theme.layouts.flexContainerCenter
                }}
              >
                {false ? (
                  <Image src="/icon-admin-report.svg" alt="썸네일" fill style={{ objectFit: "cover" }} />
                ) : (
                  <Image src="/icon-admin-report.svg" alt="썸네일 기본 아이콘" width={24} height={24} />
                )}
              </Box>
              <Stack>
                <Typography
                  className="text-max-1line"
                  sx={{
                    ...theme.typography.variable.xsRegular140,
                    color: theme.palette.etc.text5
                  }}
                >
                  {title}
                </Typography>

                {/* 날짜 */}
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular140,
                    color: theme.palette.etc.text5
                  }}
                >
                  {formatKoreanTime(new Date())}
                </Typography>
              </Stack>
            </Stack>
          </Box>

          <Stack spacing={0.5}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Image src="/icon-circleCheck-orange.svg" alt="" width={24} height={24} />
              <Typography sx={{ ...theme.typography.variable.defaultBold140 }}>채널</Typography>
            </Stack>

            {isEditing ? (
              <textarea
                {...register("channel")}
                className="textarea-base"
                style={{ height: "82px", fontSize: "16px" }}
                placeholder="텍스트를 입력해주세요."
              />
            ) : (
              <Typography
                sx={{ ...theme.typography.variable.defaultRegular150, color: theme.palette.etc.text8, padding: "17px" }}
              >
                {getValues("channel") ? getValues("channel") : "-"}
              </Typography>
            )}
          </Stack>
          <Stack spacing={0.5}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Image src="/icon-circleCheck-orange.svg" alt="" width={24} height={24} />
              <Typography sx={{ ...theme.typography.variable.defaultBold140 }}>공개상태</Typography>
            </Stack>

            {isEditing ? (
              <textarea
                {...register("publicity")}
                className="textarea-base"
                style={{ height: "82px", fontSize: "16px" }}
                placeholder="텍스트를 입력해주세요."
              />
            ) : (
              <Typography
                sx={{ ...theme.typography.variable.defaultRegular150, color: theme.palette.etc.text8, padding: "17px" }}
              >
                {getValues("publicity") ? getValues("publicity") : "-"}
              </Typography>
            )}
          </Stack>
          <Stack spacing={0.5}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Image src="/icon-dismiss-red.svg" alt="" width={24} height={24} />
              <Typography sx={{ ...theme.typography.variable.defaultBold140 }}>수익창출</Typography>
            </Stack>

            {isEditing ? (
              <textarea
                {...register("profit")}
                className="textarea-base"
                style={{ height: "82px", fontSize: "16px" }}
                placeholder="텍스트를 입력해주세요."
              />
            ) : (
              <Typography
                sx={{ ...theme.typography.variable.defaultRegular150, color: theme.palette.etc.text8, padding: "17px" }}
              >
                {getValues("profit") ? getValues("profit") : "-"}
              </Typography>
            )}
          </Stack>
        </form>
      </DialogContent>
    </Dialog>
  );
}
