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
  MenuItem,
  Select,
  Stack,
  Typography,
  useTheme
} from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { Check, ChevronDown, X } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";
import useThemeStore from "@/store/useThemeStore";

import api from "@/utils/api";
import { devLog } from "@/utils/log";

import CommonModal from "./CommonModal";
import SendMySubscriptionList from "./SendMySubscriptionList";

const SelectIcon = props => <ChevronDown {...props} strokeWidth={1.5} size={16} />;

export default function SendMessageModal() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const closeSendPostModal = useHomeStore(state => state.closeSendPostModal);
  const isSendPostState = useHomeStore(state => state.isSendPostState);
  const sendData = useHomeStore(state => state.sendData);
  const channelList = useAuthStore(state => state.channelList);
  const { control, handleSubmit, reset, watch, register, setValue } = useForm({
    defaultValues: {
      userDisplayName: sendData.userDisplayName,
      isSendPost: false,
      receiverId: ""
    }
  });
  const [commonModalState, setCommonModalState] = useState(false);
  const [shouldOpenCommonModal, setShouldOpenCommonModal] = useState(false);
  const [subscriptionListState, setSubscriptionListState] = useState(false);
  const mode = useThemeStore(state => state.mode);

  useEffect(() => {
    if (isSendPostState && sendData) {
      reset({
        userDisplayName: sendData.userDisplayName ?? sendData.displayName,
        isSendPost: false,
        receiverId: sendData.userId || "" // userId를 receiverId로 설정
      });
    }
  }, [isSendPostState]);

  const handleSubmitComment = async msg => {
    const receiverId = watch("receiverId");

    if (!msg.message) return;
    if (!msg.channelId) return useSnackbarStore.getState().showSnackbar("채널을 선택해 주세요.");
    if (!receiverId) {
      return useSnackbarStore.getState().showSnackbar("받는 사람을 선택해주세요.");
    }

    try {
      const payload = {
        receiverType: "NORMAL",
        receiverId: receiverId,
        channelId: msg.channelId,
        message: msg.message,
        storageYn: msg.isSendPost ? "Y" : "N"
      };

      const res = await api.post("/message", payload);

      if (res.data.returnCode === 200) {
        closeSendPostModal();
        setShouldOpenCommonModal(true);
      }
    } catch (error) {
      devLog("error", "메시지 전송 실패", error);
    }
  };

  return (
    <>
      <Dialog
        open={isSendPostState}
        onClose={closeSendPostModal}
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
            width: "600px",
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
              maxWidth: "100%"
            })
          }
        }}
      >
        <DialogTitle
          sx={{
            borderBottom: theme.presets.createBorder(),
            ...theme.layouts.flexContainerBetween,
            ...(isMobile && {
              padding: "12px 20px"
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
            메세지 쓰기
          </Typography>
          <Button
            onClick={closeSendPostModal}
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

        <DialogContent sx={{ padding: "20px", ...theme.layouts.flexColumn, gap: "10px", marginTop: "20px" }}>
          <input type="hidden" {...register("receiverId")} />
          <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "10px", width: "100%" }}>
            <Typography
              sx={{
                flexShrink: 0,
                ...theme.typography.variable.defaultRegular150,
                ...(isMobile && {
                  fontSize: "14px"
                })
              }}
            >
              받는 사람
            </Typography>
            <Box sx={{ position: "relative", flexGrow: 1 }}>
              <input
                type="text"
                className="input-base"
                placeholder="필명을 입력해주세요"
                {...register("userDisplayName")}
                style={{
                  width: "100%",
                  height: isMobile ? "32px" : "40px",
                  borderRadius: "8px",
                  border: theme.presets.createBorder("#3232321A"),
                  textIndent: isMobile ? "8px" : "20px",
                  boxSizing: "border-box"
                }}
                onClick={e => {
                  e.stopPropagation();
                  setSubscriptionListState(true);
                }}
                autoComplete="off"
              />
              {subscriptionListState && (
                <ClickAwayListener onClickAway={() => setSubscriptionListState(false)}>
                  <Collapse
                    in={subscriptionListState}
                    unmountOnExit
                    style={{
                      position: "absolute",
                      top: isMobile ? "30px" : "40px",
                      left: 0,
                      width: "100%",
                      zIndex: 10
                    }}
                  >
                    <SendMySubscriptionList
                      open={subscriptionListState}
                      setValue={setValue}
                      onClose={() => setSubscriptionListState(false)}
                      userDisplayName={watch("userDisplayName")}
                    />
                  </Collapse>
                </ClickAwayListener>
              )}
            </Box>

            <Controller
              displayEmpty
              name="channelId"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ?? ""}
                  displayEmpty
                  placeholder="채널선택"
                  defaultValue=""
                  className="text-max-1line"
                  renderValue={selectedId => {
                    const selectedChannel = channelList.find(ch => ch.channelId === selectedId);
                    return selectedChannel ? selectedChannel.name : "채널 선택";
                  }}
                  IconComponent={SelectIcon}
                  sx={{
                    border: theme.presets.createBorder("#3232321A"),
                    minWidth: isMobile ? "100px" : "120px",
                    width: isMobile ? "100px" : "120px",
                    minHeight: isMobile ? "32px" : "40px",
                    textIndent: isMobile ? "8px" : "14px",
                    ...(isMobile ? { maxWidth: "100px" } : {}),
                    boxSizing: "border-box",
                    borderRadius: "8px",
                    ...theme.typography.variable.xsRegular140,
                    "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                    "& .MuiSelect-select": {
                      padding: isMobile ? "0 24px 0 0 !important" : "0 32px 0 0 !important"
                    },
                    "& .MuiSelect-icon": {
                      right: isMobile ? 0 : "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "24px"
                    }
                  }}
                  MenuProps={{
                    anchorOrigin: { vertical: "bottom", horizontal: "right" },
                    transformOrigin: { vertical: "top", horizontal: "right" },
                    PaperProps: {
                      className: "select-menu-paper",
                      sx: {
                        width: isMobile ? "260px" : "120px",
                        maxWidth: isMobile ? "260px" : "120px",
                        border: "1px solid #dcdfe6",
                        borderRadius: isMobile ? "10px" : 1,
                        boxShadow: "0px 2px 12px -2px #0000001a",
                        color: theme.palette.etc.text5,

                        "& .MuiMenuItem-root": {
                          display: "flex",
                          alignItems: "center",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis"
                        }
                      }
                    },
                    MenuListProps: {
                      className: "select-menu-list",
                      sx: {
                        maxHeight: isMobile ? "400px" : "150px",
                        overflowY: "auto"
                      }
                    }
                  }}
                >
                  {channelList.map(channel => (
                    <MenuItem
                      key={channel.channelId}
                      value={channel.channelId}
                      sx={{
                        textAlign: "left",
                        fontWeight: 500,
                        fontSize: "14px",
                        lineHeight: "140%",
                        padding: "5px 20px",
                        transition: "all 0.2s ease",
                        "&:hover": { backgroundColor: "var(--gray-G12)" },
                        "&.Mui-selected": { backgroundColor: "var(--gray-G12)" }
                      }}
                    >
                      {channel.name}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
          </Box>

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

            <Box sx={{ ...theme.layouts.flexContainerBetween }}>
              <Controller
                name="isSendPost"
                control={control}
                render={({ field }) => (
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Checkbox
                      checked={field.value || false}
                      onChange={(_, checked) => field.onChange(checked)}
                      icon={
                        <Box
                          sx={{
                            width: "20px",
                            height: "20px",
                            border: theme.presets.createBorder("#3232321A"),
                            borderRadius: "4px"
                          }}
                        />
                      }
                      checkedIcon={
                        <Box
                          sx={{
                            backgroundColor: theme.palette.brand.primary,
                            width: "20px",
                            height: "20px",
                            borderRadius: "4px",
                            ...theme.layouts.flexContainerCenter
                          }}
                        >
                          <Check color="#fff" size={16} />
                        </Box>
                      }
                    />
                    <Box sx={{ ...theme.typography.variable.xsMedium150, color: theme.palette.etc.text12 }}>
                      보낸 메세지함에 저장
                    </Box>
                  </Stack>
                )}
              />
              <Typography sx={{ ...theme.typography.variable.xsMedium150, color: theme.palette.etc.text12 }}>
                {watch("message")?.length || 0}/1000
              </Typography>
            </Box>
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
              height: "32px",
              ...(isMobile && {
                marginLeft: 0,
                marginTop: "10px",
                borderRadius: "10px",
                width: "auto",
                height: "40px"
              })
            }}
          >
            보내기
          </Button>
        </DialogContent>
      </Dialog>
      <CommonModal
        type="alert"
        open={commonModalState}
        onClose={setCommonModalState}
        title="메세지 전송완료"
        content="메세지가 전송되었습니다. \n 보관메세지함에서 확인이 가능합니다."
        onConfirm={closeSendPostModal}
      />
    </>
  );
}
