"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Checkbox,
  Collapse,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Stack,
  Typography,
  useTheme
} from "@mui/material";

import DoneRoundedIcon from "@mui/icons-material/DoneRounded";

import useIsMobile from "@/hooks/useIsMobile";
import { X } from "lucide-react";
import { useSession } from "next-auth/react";
import { Controller, useForm } from "react-hook-form";

import useHomeStore from "@/store/homeStore";

import api from "@/utils/api";
import { devLog } from "@/utils/log";

import CommonModal from "./CommonModal";

const reportTypeList = [
  { value: "SPAM", label: "스팸홍보/도배메시지 입니다." },
  { value: "ADULT", label: "음란메시지입니다." },
  { value: "ILLEGAL", label: "불법정보를 포함하고 있습니다." },
  { value: "PROFANITY", label: "욕설/생명경시/차별적 표현입니다." },
  { value: "PRIVACY", label: "개인정보 노출 메시지입니다." },
  { value: "OFFENSIVE", label: "불쾌한 표현이 있습니다." },
  { value: "COPYRIGHT", label: "명예훼손 또는 저작권이 침해되었습니다." },
  { value: "OTHER", label: "기타" }
];

export default function ReportModal() {
  const theme = useTheme();
  const { data: session } = useSession();
  const closeReportModal = useHomeStore(state => state.closeReportModal);
  const isReportModalState = useHomeStore(state => state.isReportModalState);
  const { channelId, id, postId, chatId } = useHomeStore(state => state.reportData);
  const { control, handleSubmit, reset, watch, register, setValue } = useForm({
    defaultValues: { reporter: session?.user.displayName, reportType: "", content: "" }
  });
  const [commonModalState, setCommonModalState] = useState(false);
  const [shouldOpenCommonModal, setShouldOpenCommonModal] = useState(false);
  const reportType = watch("reportType");
  const isOtherChecked = watch("reportType") === "OTHER";

  const isMobile = useIsMobile();

  useEffect(() => {
    if (isReportModalState) {
      reset({ reporter: session?.user.displayName, reportType: "", content: "" });
    }
  }, [isReportModalState, reset]);

  const handleSubmitReport = async report => {
    try {
      const payload = {
        reporterId: session?.user.userId,
        reportType: report.reportType,
        content: report.content,
        channelId: channelId || 0,
        postId: id ?? postId ?? 0,
        commentId: 0,
        chatId: chatId || 0
      };

      const res = await api.post("/report", payload, {
        headers: {
          Authorization: `Bearer ${session?.user.accessToken}`
        }
      });

      if (res.data.returnCode === 200) {
        closeReportModal();
        setShouldOpenCommonModal(true);
      }
    } catch (error) {
      devLog("error", "신고 실패", error);
    }
  };
  return (
    <>
      <Dialog
        open={isReportModalState}
        onClose={closeReportModal}
        maxWidth={false}
        fullWidth={false}
        TransitionProps={{
          onExited: () => {
            if (shouldOpenCommonModal) {
              setCommonModalState(true);
              setShouldOpenCommonModal(false);
            }
          }
        }}
        PaperProps={{
          sx: {
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            margin: 0,
            borderRadius: "20px",
            width: "400px",
            ...theme.layouts.flexColumn,
            overflow: "hidden",
            zIndex: 100,
            ...(isMobile && {
              padding: 0,
              top: "auto",
              left: "10px",
              right: "10px",
              bottom: "10px",
              transform: "none",
              width: "auto",
              maxWidth: "100%",
              padding: "16px"
            })
          }
        }}
      >
        <DialogTitle
          sx={{
            borderBottom: theme.presets.createBorder(),
            ...theme.layouts.flexContainerBetween,
            ...(isMobile && {
              padding: 0,
              paddingBottom: "10px",
              borderColor: theme.palette.etc.text7
            })
          }}
        >
          <Typography
            sx={{
              ...theme.typography.variable.xlBold140,
              ...(isMobile && {
                fontSize: "15px"
              })
            }}
          >
            신고하기
          </Typography>
          <Button
            onClick={closeReportModal}
            variant="text"
            sx={{
              width: "24px",
              height: "24px",
              boxSizing: "border-box",

              ...theme.layouts.flexContainerCenter,
              "&:hover": {
                backgroundColor: theme.palette.gray.G33
              },
              ...(isMobile && {
                minWidth: 0
              })
            }}
          >
            <X size={20} color={theme.palette.etc.textBlack} strokeWidth={1.5} />
          </Button>
        </DialogTitle>

        <DialogContent
          sx={{
            position: "relative",
            ...theme.layouts.flexColumn,
            padding: 0,
            paddingBottom: "30px",
            ...(isMobile && {
              paddingBottom: 0
            })
          }}
        >
          <Typography
            sx={{
              ...theme.typography.variable.smBold150,
              padding: "13px 20px",
              borderBottom: theme.presets.createBorder(),
              ...(isMobile && {
                padding: "14px 0 4px"
              })
            }}
          >
            사용자를 신고하는 이유를 선택해주세요.
          </Typography>
          <Box
            sx={{
              padding: "10px 20px",
              borderBottom: theme.presets.createBorder(),
              ...(isMobile && {
                padding: "14px 0 4px 4px"
              })
            }}
          >
            <Typography sx={{ ...theme.typography.variable.smRegular150 }}>
              {isMobile && <span>&bull;</span>} 작성자 : {watch("reporter")}
            </Typography>
            <Typography
              sx={{
                ...theme.typography.variable.smRegular150,
                display: "block",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                maxWidth: "100%"
              }}
            >
              {isMobile && <span>&bull;</span>} 내용 : {watch("content")}
            </Typography>
          </Box>

          <Stack
            sx={{
              padding: "13px 20px 0",
              gap: "20px",
              ...(isMobile && {
                padding: 0,
                paddingTop: "10px"
              })
            }}
          >
            <Controller
              name="reportType"
              control={control}
              render={({ field }) => (
                <Stack sx={{ border: theme.presets.createBorder(), borderRadius: "8px", overflow: "hidden" }}>
                  {reportTypeList.map((option, i) => {
                    const valueArray = field.value ?? [];
                    const checked = valueArray.includes(option.value);
                    const isLast = i === reportTypeList.length - 1;

                    return (
                      <Box key={option.value} sx={{ display: "flex", flexDirection: "column" }}>
                        <FormControlLabel
                          sx={{
                            padding: "15px 20px",
                            margin: 0,
                            gap: "10px",
                            borderBottom: isLast ? "none" : theme.presets.createBorder()
                          }}
                          control={
                            <Checkbox
                              icon={
                                <Box
                                  sx={{
                                    width: 20,
                                    height: 20,
                                    border: theme.presets.createBorder("#C5C5C5"),
                                    borderRadius: "50%"
                                  }}
                                />
                              }
                              checkedIcon={
                                <Box
                                  sx={{
                                    width: 20,
                                    height: 20,
                                    backgroundColor: theme.palette.brand.primary,
                                    borderRadius: "50%",
                                    ...theme.layouts.flexContainerCenter
                                  }}
                                >
                                  <DoneRoundedIcon sx={{ fontSize: "16px", color: "#fff" }} />
                                </Box>
                              }
                              checked={checked}
                              onChange={e => {
                                if (e.target.checked) {
                                  field.onChange(option.value);
                                  if (option.value !== "OTHER") {
                                    setValue("content", option.label);
                                  } else {
                                    setValue("content", "");
                                  }
                                } else {
                                  field.onChange("");
                                  setValue("content", "");
                                }
                              }}
                            />
                          }
                          label={
                            <Typography
                              sx={{
                                ...theme.typography.variable.smRegular120,
                                ...(isMobile && {
                                  fontSize: "12px"
                                })
                              }}
                            >
                              {option.label}
                            </Typography>
                          }
                        />

                        <Collapse in={isOtherChecked && checked} timeout={300} unmountOnExit sx={{ padding: "0 20px 10px" }}>
                          <Box
                            component="textarea"
                            {...register("content")}
                            placeholder="예) 부적절한 내용을 보냈습니다. 매우 기분이 나빴고 정신적인 스트레스를 많이 받아서 신고합니다."
                            sx={{
                              width: "100%",
                              minHeight: "110px",
                              borderRadius: "8px",
                              border: theme.presets.createBorder(),
                              backgroundColor: theme.palette.gray.G12,
                              padding: "20px",
                              resize: "none",
                              fontFamily: "inherit",
                              fontSize: "0.875rem",
                              fontWeight: 400,
                              lineHeight: "150%",
                              color: theme.palette.etc.textBlack,
                              "&::placeholder": {
                                color: theme.palette.etc.text8,
                                opacity: 1
                              },
                              "&:focus": {
                                outline: "none",
                                borderColor: theme.palette.brand.primary
                              }
                            }}
                          />
                        </Collapse>
                      </Box>
                    );
                  })}
                </Stack>
              )}
            />
            <Button
              onClick={handleSubmit(handleSubmitReport)}
              type="submit"
              variant="default"
              fullWidth
              disabled={!reportType}
              sx={{
                height: "40px",
                flexShrink: 0,
                backgroundColor: reportType ? theme.palette.brand.primary : theme.palette.gray.G22,
                color: reportType ? "#fff" : theme.palette.etc.text8,
                "&:hover": {
                  backgroundColor: reportType ? theme.palette.brand.primary : theme.palette.gray.G22
                },
                "&:disabled": {
                  backgroundColor: theme.palette.gray.G22,
                  color: theme.palette.etc.text8
                },
                ...(isMobile && {
                  borderRadius: "10px",
                  fontSize: "12px"
                })
              }}
            >
              신고하기
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
      <CommonModal
        type="alert"
        open={commonModalState}
        onClose={setCommonModalState}
        title="전송완료"
        content="신고가 접수되었습니다. "
        onConfirm={closeReportModal}
      />
    </>
  );
}
