"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import {
  Box,
  Button,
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
import { useSessionUpdater } from "@/hooks/useSessionUpdater";
import { ChevronDown, ChevronLeft, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

import BottomListSheet from "./BottomListSheet";

const SelectIcon = props => <ChevronDown {...props} strokeWidth={1.5} size={16} />;

export default function ChannelCreateModal() {
  const theme = useTheme();
  const { data: session } = useSession();
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    watch,
    reset,
    formState: { errors }
  } = useForm();
  const categoryList = useHomeStore(state => state.categoryList);
  const setChannelList = useAuthStore(state => state.setChannelList);
  const isChannelCreateModalState = useHomeStore(state => state.isChannelCreateModalState);
  const closeChannelCreateModal = useHomeStore(state => state.closeChannelCreateModal);
  const [handleMsg, setHandleMsg] = useState(null);
  const [channelMsg, setChannelMsg] = useState(null);
  const [imageSrc, setImageSrc] = useState("");
  const fileInputRef = useRef(null);
  const [isHandleValid, setIsHandleValid] = useState(false);
  const [isChannelNameValid, setIsChannelNameValid] = useState(false);
  const { updateChannelList } = useSessionUpdater();
  const [isCategoryDrawerOpen, setIsCategoryDrawerOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isChannelCreateModalState) {
      // react-hook-form 데이터 리셋
      reset({
        channelName: "",
        handle: "",
        categoryId: "",
        categoryName: "",
        introduce: "",
        careerDetails: "",
        channelImageFile: null
      });

      // 로컬 상태 리셋
      setImageSrc("");
      setHandleMsg(null);
      setChannelMsg(null);
      setIsHandleValid(false);
      setIsChannelNameValid(false);
    }
  }, [isChannelCreateModalState, reset]);

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = e => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("channelImageFile", file);
      const reader = new FileReader();
      reader.onload = event => setImageSrc(event.target?.result);
      reader.readAsDataURL(file);
      e.target.value = "";
    }
  };

  const handleCreateChannel = async form => {
    const { categoryName, ...cleanForm } = form;

    try {
      const formData = new FormData();

      // 파일 따로 추출
      const file = cleanForm.channelImageFile;
      const { channelImageFile, ...channelSaveRequest } = cleanForm;

      formData.append(
        "channelSaveRequest",
        JSON.stringify({
          ...channelSaveRequest,
          channelId: 0
        })
      );

      // 이미지 파일 추가
      if (file) {
        formData.append("channelImageFile", file);
      }

      const res = await api.post("/channel", formData, {
        headers: {
          Authorization: `Bearer ${session?.user.accessToken}`,
          "Content-Type": "multipart/form-data"
        }
      });

      if (res?.data.returnCode === 200) {
        updateChannelList(res?.data.data.channelList);
        setChannelList(res?.data.data.channelList);
        closeChannelCreateModal();
      }
    } catch (error) {
      useSnackbarStore.getState().showSnackbar(error.response?.data?.message || "채널 생성 실패");
      console.error("채널 생성 오류:", error);
    }
  };

  const handleDuplicateCheck = async (type, value) => {
    const regex = /^[가-힣a-zA-Z0-9]+$/;

    if (!value || !regex.test(value)) {
      const msg = "공백 또는 특수문자가 포함된 주소는 사용할 수 없습니다.";

      if (type === "handle") {
        setHandleMsg(msg);
        setIsHandleValid(false);
      } else {
        setChannelMsg(msg);
        setIsChannelNameValid(false);
      }
      return;
    }

    const url =
      type === "handle" ? `/channel/check-handle-dup?handle=${value}` : `/channel/check-channel-name-dup?channelName=${value}`;

    try {
      const res = await api.get(url, {
        headers: {
          Authorization: `Bearer ${session?.user.accessToken}`
        }
      });

      const isDuplicate = res?.data.data;

      if (type === "handle") {
        if (isDuplicate) {
          setHandleMsg(`${value}는 이미 사용중입니다.`);
          setIsHandleValid(false);
        } else {
          setHandleMsg(`${value}는 사용가능합니다.`);
          setIsHandleValid(true);
        }
      } else {
        if (isDuplicate) {
          setChannelMsg(`${value}는 이미 사용중입니다.`);
          setIsChannelNameValid(false);
        } else {
          setChannelMsg(`${value}는 사용가능합니다.`);
          setIsChannelNameValid(true);
        }
      }
    } catch (error) {
      if (type === "handle") {
        setIsHandleValid(false);
      } else {
        setIsChannelNameValid(false);
      }
      console.error("중복 체크 오류: ", error);
    }
  };

  return (
    <Dialog
      open={isChannelCreateModalState}
      onClose={() => closeChannelCreateModal()}
      maxWidth={false}
      fullWidth={false}
      PaperProps={{
        sx: {
          position: "fixed",
          top: 20,
          bottom: 20,
          left: 92,
          right: 20,
          margin: 0,
          borderRadius: "12px",
          maxWidth: "calc(100svw - 92px)",
          maxHeight: "calc(100svh - 40px)",
          ...theme.layouts.flexColumn,
          ...(isMobile && {
            maxWidth: "100svw",
            maxHeight: "100svh",
            inset: 0,
            borderRadius: 0
          })
        }
      }}
    >
      <DialogTitle
        sx={{
          ...theme.layouts.flexAlignCenter,
          padding: "24px 20px",
          height: "72px",
          ...(isMobile && {
            gap: "10px",
            boxSizing: "border-box",
            padding: "0 22px",
            height: "66px",
            border: 0
          })
        }}
      >
        {isMobile ? (
          <Button variant="text" sx={{ width: "24px", height: "24px" }} onClick={closeChannelCreateModal}>
            <ChevronLeft size={24} color={theme.palette.etc.textBlack} strokeWidth={2} />
          </Button>
        ) : (
          <>
            <Button
              onClick={() => closeChannelCreateModal()}
              variant="text"
              sx={{
                position: "absolute",
                left: "24px",
                top: "24px",
                width: "32px",
                height: "32px",
                boxSizing: "border-box",
                backgroundColor: theme.palette.gray.G33,
                ...theme.layouts.flexContainerCenter,
                "&:hover": {
                  backgroundColor: theme.palette.gray.G40
                }
              }}
            >
              <X size={20} color={theme.palette.etc.textBlack} strokeWidth={1.5} />
            </Button>
          </>
        )}
      </DialogTitle>

      <DialogContent
        sx={{
          position: "relative",
          marginTop: "40px",
          ...theme.layouts.flexColumn,
          ...(isMobile && {
            marginTop: "17px"
          })
        }}
      >
        <Box
          component="form"
          onSubmit={handleSubmit(handleCreateChannel)}
          sx={{
            ...theme.layouts.flexColumn,
            width: "100%",
            gap: "30px",
            maxWidth: "720px",
            margin: "0 auto"
          }}
        >
          <Stack sx={{ gap: "10px" }}>
            <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <Typography sx={{ ...theme.typography.variable.xxlBold100 }}>채널 생성하기</Typography>

              <Button
                variant={
                  watch("channelName") && isHandleValid && isChannelNameValid && watch("introduce") ? "default" : "disabled"
                }
                sx={{
                  height: "40px",
                  flexShrink: 0,
                  ...(isMobile && {
                    width: "95px",
                    padding: 0
                  })
                }}
                type="submit"
              >
                생성하기
              </Button>
            </Box>

            <Typography sx={{ ...theme.typography.variable.smMedium130, color: theme.palette.etc.text10 }}>
              채널 배너 이미지와 채널 이름, 핸들, 소개, 경력사항을 입력합니다.
            </Typography>
          </Stack>

          <Box
            sx={{
              position: "relative",
              height: "350px",
              borderRadius: "16px",
              cursor: "pointer",
              overflow: "hidden",
              ...(isMobile && {
                height: "168px"
              })
            }}
            onClick={handleBoxClick}
          >
            <Image src={imageSrc || "/img-channel-default.png"} alt="채널 이미지" fill style={{ objectFit: "cover" }} />
            <Box sx={{ position: "absolute", bottom: 4, right: 4, zIndex: 10 }}>
              <Image src="/icon-file-add.svg" alt="아이콘" width={36} height={36} />
            </Box>
            <input type="file" accept="image/*" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />
          </Box>

          <Stack sx={{ gap: "36px" }}>
            <Box sx={{ ...theme.layouts.flexColumn, gap: "8px", minHeight: "106px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.defaultBold100,
                  position: "relative",
                  width: "fit-content",
                  "&::before": {
                    content: '"*"',
                    position: "absolute",
                    right: "-12px",
                    color: theme.palette.brand.primary
                  }
                }}
              >
                채널명
              </Typography>

              <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                <input
                  className="input-base"
                  type="text"
                  maxLength={20}
                  style={{ flexGrow: 1 }}
                  {...register("channelName", {
                    required: "채널명을 입력해 주세요.",
                    maxLength: {
                      value: 20,
                      message: "채널명은 20자 이내로 입력해 주세요."
                    }
                  })}
                  placeholder="채널명을 입력해 주세요."
                />
                <Button
                  variant={watch("channelName") ? "dark" : "disabled"}
                  sx={{
                    height: "40px",
                    ...(isMobile && {
                      width: "84px",
                      padding: 0,
                      ...theme.typography.variable.fix13Regular100
                    })
                  }}
                  type="button"
                  onClick={() => handleDuplicateCheck("channel", getValues("channelName"))}
                >
                  중복확인
                </Button>
              </Box>
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular100,
                  color: theme.palette.etc.text8,
                  ...(isMobile && {
                    ...theme.typography.variable.xsRegular130
                  })
                }}
              >
                ※ 2~20자 문자, 숫자, 혼합 가능 (데모캐스트과 관련된 단어는 이후 채널 생성에 제한될 수 있습니다.)
              </Typography>

              <Collapse in={!!(channelMsg || errors?.channelName?.message)} timeout={200}>
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular100,
                    color: "#ff0000",
                    transition: "color 0.2s ease"
                  }}
                >
                  {errors?.channelName?.message || channelMsg}
                </Typography>
              </Collapse>
            </Box>

            <Box sx={{ ...theme.layouts.flexColumn, gap: "8px", minHeight: "106px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.defaultBold100,
                  position: "relative",
                  width: "fit-content",
                  "&::before": {
                    content: '"*"',
                    position: "absolute",
                    right: "-12px",
                    color: theme.palette.brand.primary
                  }
                }}
              >
                핸들
              </Typography>

              <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                <input
                  style={{ flexGrow: 1 }}
                  className="input-base"
                  type="text"
                  placeholder="핸들주소를 입력해 주세요."
                  {...register("handle", {
                    required: "핸들주소를 입력해 주세요."
                  })}
                />
                <Button
                  variant={watch("handle") ? "dark" : "disabled"}
                  sx={{
                    height: "40px",
                    ...(isMobile && {
                      width: "84px",
                      padding: 0,
                      ...theme.typography.variable.fix13Regular100
                    })
                  }}
                  type="button"
                  onClick={() => handleDuplicateCheck("handle", getValues("handle"))}
                >
                  중복확인
                </Button>
              </Box>
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular100,
                  color: theme.palette.etc.text8,
                  ...(isMobile && {
                    ...theme.typography.variable.xsRegular130
                  })
                }}
              >
                ※ 문자,숫자 혼합가능, 띄어쓰기 불가 (핸들주소는 변경이 불가능하므로 신중하게 선택해 주세요.)
              </Typography>
              <Collapse in={!!(handleMsg || errors?.handle?.message)} timeout={200}>
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular100,
                    color: "#ff0000",
                    transition: "color 0.2s ease"
                  }}
                >
                  {errors?.handle?.message || handleMsg}
                </Typography>
              </Collapse>
            </Box>

            <Box sx={{ ...theme.layouts.flexColumn, gap: "8px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.defaultBold100,
                  position: "relative",
                  width: "fit-content",
                  "&::before": {
                    content: '"*"',
                    position: "absolute",
                    right: "-12px",
                    color: theme.palette.brand.primary
                  }
                }}
              >
                콘텐트 주제
              </Typography>

              {isMobile ? (
                <>
                  <Box
                    sx={{
                      height: 40,
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                      ...(!watch("categoryId") && { color: theme.palette.etc.text8 }),
                      ...theme.layouts.flexContainerBetween,
                      ...theme.typography.variable.smRegular100,
                      padding: "0 11px"
                    }}
                    onClick={() => setIsCategoryDrawerOpen(true)}
                  >
                    {watch("categoryName") || "콘텐츠 주제 선택"}
                    <ChevronDown strokeWidth={1.5} size={16} />
                  </Box>
                  <BottomListSheet open={isCategoryDrawerOpen} onClose={() => setIsCategoryDrawerOpen(false)}>
                    <Box
                      sx={{
                        width: "64px",
                        height: "4px",
                        backgroundColor: theme.palette.gray.G40,
                        borderRadius: "2px",
                        margin: "0 auto "
                      }}
                    />
                    <MenuItem
                      disabled
                      sx={{
                        opacity: "1 !important",
                        padding: "0 30px",
                        ...theme.typography.variable.smRegular140,
                        color: theme.palette.etc.text8
                      }}
                    >
                      콘텐츠 주제 선택
                    </MenuItem>
                    {categoryList.map(v => (
                      <MenuItem
                        key={v.categoryId}
                        onClick={() => {
                          setValue("categoryId", v.categoryId);
                          setValue("categoryName", v.categoryName);
                          setIsCategoryDrawerOpen(false);
                        }}
                        sx={{ padding: "0 30px", ...theme.typography.variable.smRegular140 }}
                      >
                        {v.categoryName}
                      </MenuItem>
                    ))}
                  </BottomListSheet>
                </>
              ) : (
                <Select
                  {...register("categoryId", {
                    required: "콘테츠 주제를 선택해 주세요."
                  })}
                  displayEmpty
                  value={watch("categoryId") || ""}
                  onChange={e => setValue("categoryId", e.target.value)}
                  IconComponent={SelectIcon}
                  sx={{
                    height: 40,
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    fontSize: "14px",
                    ...theme.typography.variable.smRegular130,
                    ...(!watch("categoryId") && { color: theme.palette.etc.text8 }),
                    "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                    "& .MuiSelect-select": { ...theme.typography.variable.smRegular130 }
                  }}
                  MenuProps={{
                    PaperProps: { className: "select-menu-paper" },
                    MenuListProps: { className: "select-menu-list" },
                    anchorOrigin: { vertical: "bottom", horizontal: "left" },
                    transformOrigin: { vertical: "top", horizontal: "left" }
                  }}
                >
                  <MenuItem value="" disabled sx={{ ...theme.typography.variable.smRegular130 }}>
                    카테고리를 선택하세요
                  </MenuItem>
                  {categoryList.map(v => (
                    <MenuItem key={v.categoryId} value={v.categoryId}>
                      {v.categoryName}
                    </MenuItem>
                  ))}
                </Select>
              )}

              <Typography
                sx={{
                  ...theme.typography.variable.smRegular100,
                  color: theme.palette.etc.text8,
                  ...(isMobile && {
                    ...theme.typography.variable.xsRegular130
                  })
                }}
              >
                ※ 채널의 카테고리를 선택해주세요. 선택한 주제는 [채널 홈 &gt; 채널 편집]에서 수정할 수 있습니다.
              </Typography>

              <Collapse in={!!errors?.categoryId} timeout={200}>
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular100,
                    color: "#ff0000",
                    transition: "color 0.2s ease"
                  }}
                >
                  {errors?.categoryId?.message}
                </Typography>
              </Collapse>
            </Box>

            <Box sx={{ ...theme.layouts.flexColumn, gap: "8px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.defaultBold100,
                  position: "relative",
                  width: "fit-content",
                  "&::before": {
                    content: '"*"',
                    position: "absolute",
                    right: "-12px",
                    color: theme.palette.brand.primary
                  }
                }}
              >
                채널 소개
              </Typography>
              <textarea
                className="textarea-base"
                type="text"
                {...register("introduce", {
                  required: "채널 소개를 입력해 주세요."
                })}
                placeholder="채널 소개 내용 입력해 주세요."
                style={{ height: "100px" }}
              />
              <Collapse in={errors?.handle?.message} timeout={200}>
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular100,
                    color: "#ff0000",
                    transition: "color 0.2s ease"
                  }}
                >
                  {errors?.handle?.message}
                </Typography>
              </Collapse>
            </Box>

            <Box sx={{ ...theme.layouts.flexColumn, gap: "8px" }}>
              <Typography sx={{ ...theme.typography.variable.defaultBold100 }}>경력사항</Typography>
              <textarea
                className="textarea-base"
                type="text"
                {...register("careerDetails")}
                placeholder="활동 및 경력사항을 입력해 주세요."
                style={{ height: "200px" }}
              />
            </Box>
          </Stack>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
