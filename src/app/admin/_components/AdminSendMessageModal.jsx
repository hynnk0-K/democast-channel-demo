"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Checkbox,
  ClickAwayListener,
  Collapse,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
  useTheme
} from "@mui/material";

import adminApis from "@/api/admin";
import { X } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import useSnackbarStore from "@/store/snackbarStore";
import useThemeStore from "@/store/useThemeStore";

import { devLog } from "@/utils/log";

import AdminSendMySubscriptionList from "./AdminSendMySubscriptionList";

const GROUP_RECEIVER_TYPES = [
  { label: "데모캐스트 전체", value: "ALL" },
  { label: "일반회원", value: "NON_PRIME" },
  { label: "유료채널 작가", value: "PAID_PRIME" },
  { label: "무료채널 작가", value: "FREE_PRIME" }
];

export default function AdminSendMessageModal({ open, onClose }) {
  const theme = useTheme();
  const { control, handleSubmit, reset, watch, register, setValue } = useForm({
    defaultValues: {
      userDisplayName: "",
      isSendPost: false,
      receiverId: "",
      receiverType: "ALL"
    }
  });
  const [subscriptionListState, setSubscriptionListState] = useState(false);
  const mode = useThemeStore(state => state.mode);
  const [type, setType] = useState("group");
  const isGroup = type === "group";
  const isPerson = type === "person";

  const handleSubmitComment = async msg => {
    if (!msg.message) return;

    const receiverId = watch("receiverId");
    const receiverType = watch("receiverType");

    if (type === "person" && !receiverId) {
      return useSnackbarStore.getState().showSnackbar("받는 사람을 선택해주세요.");
    }
    try {
      const payload =
        type === "person"
          ? {
              receiverType: "NORMAL",
              receiverId,
              message: msg.message
            }
          : {
              receiverType,
              message: msg.message
            };

      const res = await adminApis.sendMessage(payload);

      if (res.returnCode === 200) {
        onClose();
        reset();
      }
    } catch (error) {
      devLog("error", "메시지 전송 실패", error);
    }
  };

  useEffect(() => {
    if (type === "group") {
      setValue("receiverType", "ALL");
      setValue("receiverId", "");
      setValue("userDisplayName", "");
    }

    if (type === "person") {
      setValue("receiverType", "");
    }
  }, [type]);

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth={false}
        fullWidth={false}
        PaperProps={{
          sx: {
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            margin: 0,
            borderRadius: "20px",
            width: "600px",
            ...theme.layouts.flexColumn,
            overflow: "hidden",
            zIndex: 100
          }
        }}
      >
        <DialogTitle
          sx={{
            borderBottom: theme.presets.createBorder(),
            ...theme.layouts.flexContainerBetween
          }}
        >
          <Typography
            sx={{
              ...theme.typography.variable.xlBold140
            }}
          >
            메세지 쓰기
          </Typography>
          <Button
            onClick={onClose}
            variant="text"
            sx={{
              width: "24px",
              height: "24px",
              boxSizing: "border-box",
              ...theme.layouts.flexContainerCenter,
              "&:hover": {
                backgroundColor: theme.palette.gray.G33
              }
            }}
          >
            <X size={20} color={theme.palette.etc.textBlack} strokeWidth={1.5} />
          </Button>
        </DialogTitle>

        <DialogContent sx={{ padding: "20px", ...theme.layouts.flexColumn, gap: "10px", marginTop: "20px" }}>
          <Box
            sx={{
              ...theme.layouts.flexContainerCenter,
              boxSizing: "border-box",
              borderRadius: "4px",
              overflow: "hidden",
              width: "160px",
              height: "30px"
            }}
          >
            <Button
              variant="text"
              onClick={() => setType("group")}
              sx={{
                backgroundColor: type === "group" ? theme.palette.brand.primary : "#E0E0E0",
                color: type === "group" ? "#fff" : theme.palette.etc.text7,
                padding: "6px",
                width: "100px",
                height: "40px",
                borderRadius: 0,
                transition: "all 0.2s ease",
                fontSize: "14px",
                "&:hover": {
                  color: "#fff",
                  backgroundColor: theme.palette.brand.primary
                }
              }}
            >
              단체
            </Button>

            <Button
              variant="text"
              onClick={() => setType("person")}
              sx={{
                backgroundColor: type === "person" ? theme.palette.brand.primary : "#E0E0E0",
                color: type === "person" ? "#fff" : theme.palette.etc.text7,
                padding: "6px",
                width: "100px",
                height: "40px",
                borderRadius: 0,
                transition: "all 0.2s ease",
                fontSize: "14px",
                "&:hover": {
                  color: "#fff",
                  backgroundColor: theme.palette.brand.primary
                }
              }}
            >
              개인
            </Button>
          </Box>

          {isGroup && (
            <Box sx={{ ...theme.layouts.flexAlignCenter, height: "40px" }}>
              <Controller
                name="receiverType"
                control={control}
                defaultValue="ALL"
                render={({ field }) => (
                  <Box sx={{ width: "100%", ...theme.layouts.flexAlignCenter, gap: "30px" }}>
                    {GROUP_RECEIVER_TYPES.map(item => {
                      const checked = field.value === item.value;

                      return (
                        <Box key={item.value} sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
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
                                <Box
                                  sx={{
                                    width: 10,
                                    height: 10,
                                    backgroundColor: "#fff",
                                    borderRadius: "50%"
                                  }}
                                />
                              </Box>
                            }
                            checked={checked}
                            onChange={() => field.onChange(item.value)}
                          />
                          <Typography sx={{ fontSize: "14px" }}>{item.label}</Typography>
                        </Box>
                      );
                    })}
                  </Box>
                )}
              />
            </Box>
          )}

          {isPerson && (
            <>
              <input type="hidden" {...register("receiverId")} />

              <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "10px", width: "100%" }}>
                <Typography sx={{ flexShrink: 0 }}>받는 사람</Typography>

                <Box sx={{ position: "relative", flexGrow: 1 }}>
                  <input
                    type="text"
                    placeholder="필명을 입력해주세요"
                    {...register("userDisplayName")}
                    onClick={e => {
                      e.stopPropagation();
                      setSubscriptionListState(true);
                    }}
                    style={{
                      width: "100%",
                      height: "40px",
                      borderRadius: "8px",
                      border: theme.presets.createBorder("#3232321A"),
                      textIndent: "20px"
                    }}
                  />

                  {subscriptionListState && (
                    <ClickAwayListener onClickAway={() => setSubscriptionListState(false)}>
                      <Collapse in>
                        <AdminSendMySubscriptionList
                          open={subscriptionListState}
                          setValue={setValue}
                          onClose={() => setSubscriptionListState(false)}
                          userDisplayName={watch("userDisplayName")}
                        />
                      </Collapse>
                    </ClickAwayListener>
                  )}
                </Box>
              </Box>
            </>
          )}

          <Stack sx={{ gap: "10px" }}>
            <Controller
              name="message"
              control={control}
              rules={{ maxLength: 1000 }}
              render={({ field }) => {
                const isOver = (field.value?.length || 0) > 1000;

                return (
                  <textarea
                    {...field}
                    maxLength={1000}
                    onChange={e => {
                      field.onChange(e.target.value);
                    }}
                    style={{
                      width: "100%",
                      minHeight: "325px",
                      padding: "12px 20px",
                      borderRadius: "8px",
                      border: isOver ? "1px solid #FF4D4F" : "1px solid #DCDFE6",
                      backgroundColor: mode === "DARK" ? "#121212" : "#F4F4F5",
                      fontFamily: "inherit",
                      resize: "none",
                      outline: "none",
                      transition: "all 0.15s ease",
                      ...theme.typography.variable.defaultRegular100,
                      color: theme.palette.etc.textBlack,
                      fontSize: "1rem",
                      lineHeight: "150%"
                    }}
                    onFocus={() => {
                      const el = document.activeElement;
                      if (el) el.style.backgroundColor = theme.palette.background.default;
                    }}
                    onBlur={e => {
                      e.target.style.backgroundColor = mode === "DARK" ? "#121212" : "#F4F4F5";
                    }}
                  />
                );
              }}
            />
          </Stack>

          <Button
            onClick={handleSubmit(handleSubmitComment)}
            type="submit"
            variant="default"
            sx={{
              ...theme.typography.variable.xsMedium100,
              marginLeft: "auto",
              minWidth: "auto",
              width: "76px",
              height: "32px"
            }}
          >
            보내기
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
