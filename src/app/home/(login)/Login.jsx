"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  Box,
  Button,
  Checkbox,
  Collapse,
  Dialog,
  DialogContent,
  Stack,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";

import { signInWithCredentials, signInWithSocial } from "@/app/api/actions/authAction";
import { Check, X } from "lucide-react";
import { useForm } from "react-hook-form";

import useAuthStore from "@/store/authStore";

const errorMessages = {
  501: "아이디또는 비밀번호가 잘못 되었습니다.\n아이디와 비밀번호를 정확히 입력해 주세요.",
  502: "현재 고객님의 계정은 휴면 상태입니다.\n1년 이상 미접속 시 자동으로 휴면회원으로 전환되며,\n본인인증 후 정상적으로 서비스 이용이 가능합니다.",
  505: "영구정지된 계정입니다.\n데모캐스트 관리자에 문의해 주십시요."
};

export default function LoginComponent() {
  const theme = useTheme();
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    watch,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      userId: "",
      password: ""
    }
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberId, setRememberId] = useState(false);
  const passwordRef = useRef(null);
  const [loginError, setLoginError] = useState("");
  const router = useRouter();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isLoginModalState = useAuthStore(state => state.isLoginModalState);
  const closeLoginModal = useAuthStore(state => state.closeLoginModal);

  useEffect(() => {
    if (!isLoginModalState) {
      reset({ userId: "", password: "" });
      setRememberId(false);
      setShowPassword(false);
      setLoginError("");
    } else {
      // 다시 열릴 때 rememberId 복원
      const savedId = localStorage.getItem("DEMOCAST_REMEMBER_ID");
      if (savedId) {
        setValue("userId", savedId);
        setRememberId(true);
      }
      setLoginError("");
    }
  }, [isLoginModalState, reset, setValue]);

  const handleLogin = async form => {
    if (rememberId) localStorage.setItem("DEMOCAST_REMEMBER_ID", form.userId);
    const res = await signInWithCredentials(form);

    if (!res.ok) {
      setLoginError(
        errorMessages[res?.data] ??
          "일시적 로그인 오류입니다. 잠시 후 다시 시도해 주세요.\n계속 실패 시 데모캐스트 관리자에게 문의해 주세요."
      );
      return;
    }

    if (res.ok) {
      closeLoginModal();
      router.push("/home");
      reset();
      setLoginError("");
    }
  };

  const handleSocialLogin = async provider => {
    const res = await signInWithSocial(provider);

    if (!res.ok) {
      setLoginError(
        errorMessages[res?.data] ??
          "일시적 로그인 오류입니다. 잠시 후 다시 시도해 주세요.\n계속 실패 시 데모캐스트 관리자에게 문의해 주세요."
      );
      return;
    }

    if (res.ok) {
      closeLoginModal();
      router.push("/home");
      reset();
      setLoginError("");
    }
  };

  return (
    <Dialog
      open={isLoginModalState}
      onClose={() => closeLoginModal()}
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
          maxHeight: "calc(100vh - 40px)",
          ...theme.layouts.flexColumn
        }
      }}
    >
      <Button
        onClick={() => closeLoginModal()}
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
          },
          [theme.breakpoints.down("md")]: {
            minWidth: 0
          }
        }}
      >
        <X size={20} color={theme.palette.etc.textBlack} strokeWidth={1.5} />
      </Button>
      <DialogContent sx={{ flexGrow: 1, ...theme.layouts.flexColumn, marginTop: "40px" }}>
        <Box
          component="form"
          onSubmit={handleSubmit(handleLogin)}
          sx={{ ...theme.layouts.flexColumnCenter, width: "360px", gap: "30px", margin: "0 auto" }}
        >
          <Stack sx={{ gap: "6px", alignItems: "center" }}>
            <Box sx={{ p: 0, position: "relative", width: "80px", height: "80px" }}>
              <Image
                src="/icon-logo-square.svg"
                alt="Logo"
                layout="fill"
                style={{ objectFit: "cover", filter: "drop-shadow(0px 0px 10px rgba(0, 0, 0, 0.2))" }}
              />
            </Box>

            <Typography sx={{ ...theme.typography.variable.xl2SemiBold100 }}>데모캐스트</Typography>
          </Stack>
          <Typography sx={{ ...theme.typography.variable.xl2SemiBold100 }}>데모캐스트TV 통합회원 로그인</Typography>
          <Stack sx={{ gap: "10px", width: "100%", minHeight: "178px" }}>
            <Box sx={{ position: "relative", width: "100%" }}>
              <input
                type="text"
                className="input-base"
                placeholder="아이디를 입력해 주세요."
                onKeyDown={e => {
                  if (e.key === "Tab" && !e.shiftKey) {
                    if (passwordRef.current) {
                      e.preventDefault();
                      passwordRef.current.focus();
                    }
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    handleSubmit(handleLogin)();
                  }
                }}
                {...register("userId", {
                  required: "아이디를 입력해주세요.",
                  onBlur: e => setValue("userId", e.target.value.trim())
                })}
                autoComplete="off"
                style={{
                  width: "100%",
                  paddingRight: "32px",
                  textIndent: "10px",
                  ...theme.typography.variable.defaultRegularFixed22
                }}
              />

              {watch("userId") && (
                <Button
                  tabIndex={-1}
                  variant="text"
                  onClick={() => setValue("userId", "")}
                  sx={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "12px",
                    height: "12px",
                    borderRadius: "100%",
                    backgroundColor: theme.palette.gray.G40,
                    ...theme.layouts.flexContainerCenter
                  }}
                >
                  <X size={8} color="#fff" />
                </Button>
              )}
            </Box>
            <Box sx={{ position: "relative", width: "100%" }}>
              <input
                className="input-base"
                type={showPassword ? "text" : "password"}
                placeholder="비밀번호를 입력하세요."
                ref={passwordRef}
                {...register("password", {
                  required: "비밀번호를 입력해 주세요.",
                  onBlur: e => setValue("password", e.target.value.trim())
                })}
                onKeyDown={e => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleSubmit(handleLogin)();
                  }
                }}
                style={{
                  width: "100%",
                  paddingRight: "52px",
                  textIndent: "10px",
                  ...theme.typography.variable.defaultRegularFixed22
                }}
              />

              <Button
                variant="text"
                onClick={() => setShowPassword(prev => !prev)}
                sx={{
                  position: "absolute",
                  right: watch("password") ? "30px" : "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "20px",
                  height: "20px",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  padding: 0
                }}
              >
                <Image
                  src={showPassword ? "/icon-showPW.svg" : "/icon-hidePW.svg"}
                  alt="비밀번호 보기/숨기기"
                  width={20}
                  height={20}
                />
              </Button>

              {watch("password") && (
                <Button
                  variant="text"
                  onClick={() => setValue("password", "")}
                  sx={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "12px",
                    height: "12px",
                    borderRadius: "100%",
                    backgroundColor: theme.palette.gray.G40,
                    ...theme.layouts.flexContainerCenter
                  }}
                >
                  <X size={8} color="#fff" />
                </Button>
              )}
            </Box>
            <Stack direction="row" sx={{ alignItems: "center", gap: "8px" }}>
              <Checkbox
                checked={rememberId}
                onChange={(_, checked) => {
                  setRememberId(checked);
                  if (checked) {
                    const currentId = getValues("userId");
                    if (currentId) {
                      localStorage.setItem("DEMOCAST_REMEMBER_ID", currentId);
                    }
                  } else {
                    localStorage.removeItem("DEMOCAST_REMEMBER_ID");
                  }
                }}
                icon={
                  <Box
                    sx={{
                      width: "20px",
                      height: "20px",
                      border: theme.presets.createBorder("#A9AFB3"),
                      borderRadius: "100%"
                    }}
                  />
                }
                checkedIcon={
                  <Box
                    sx={{
                      backgroundColor: theme.palette.brand.primary,
                      width: "20px",
                      height: "20px",
                      borderRadius: "100%",
                      ...theme.layouts.flexContainerCenter
                    }}
                  >
                    <Check color="#fff" size={16} />
                  </Box>
                }
              />

              <Box sx={{ ...theme.typography.variable.smRegular100, color: "#707274" }}>아이디 저장</Box>
            </Stack>

            <Collapse in={!!loginError || errors?.userId || errors?.password}>
              <Box
                sx={{
                  whiteSpace: "pre-line",
                  ...theme.typography.variable.xsRegularFixed14,
                  color: theme.palette.status.error,
                  textAlign: "left"
                }}
              >
                {loginError || errors?.userId?.message || errors?.password?.message}
              </Box>
            </Collapse>
          </Stack>

          <Stack sx={{ gap: "10px", width: "100%" }}>
            <Button variant="default" sx={{ height: "44px" }} type="submit">
              로그인
            </Button>

            <Stack
              direction="row"
              sx={{
                ...theme.layouts.flexContainerCenter,
                gap: "16px",
                width: "100%"
              }}
            >
              <a
                href="https://member.demotv.example.com/Join/RegistMain"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#707274", ...theme.typography.variable.smRegular100, textDecoration: "none" }}
              >
                비밀번호 찾기
              </a>
              <hr style={{ width: "2px", height: "18px", backgroundColor: "#e0e0e0" }} />
              <a
                href="https://member.demotv.example.com/Join/RegistMain"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#707274", ...theme.typography.variable.smRegular100, textDecoration: "none" }}
              >
                아이디 찾기
              </a>
              <hr style={{ width: "2px", height: "18px", backgroundColor: "#e0e0e0" }} />
              <a
                href="https://member.demotv.example.com/Join/RegistMain"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#707274", ...theme.typography.variable.smRegular100, textDecoration: "none" }}
              >
                회원가입
              </a>
            </Stack>
          </Stack>

          <Stack
            sx={{
              gap: "30px",
              width: "100%",
              padding: "30px 0",
              borderTop: theme.presets.createBorder(),
              borderBottom: theme.presets.createBorder()
            }}
          >
            <Typography sx={{ ...theme.typography.variable.xl2SemiBold100 }}>간편로그인</Typography>

            <Box sx={{ ...theme.layouts.flexContainerCenter, gap: "100px" }}>
              <Button
                variant="text"
                sx={{ width: "60px", height: "60px" }}
                type="button"
                onClick={() => handleSocialLogin("naver")}
              >
                <Image src="/icon-naver.svg" alt="네이버 로그인 버튼" width={60} height={60} />
              </Button>
              <Button
                variant="text"
                sx={{ width: "60px", height: "60px" }}
                type="button"
                onClick={() => handleSocialLogin("kakao")}
              >
                <Image src="/icon-kakao.svg" alt="카카오 로그인 버튼" width={60} height={60} />
              </Button>
            </Box>
          </Stack>

          <Stack sx={{ gap: "20px" }}>
            <Typography sx={{ ...theme.typography.variable.xsRegular150, color: "#707274" }}>
              브라우저를 닫아도 로그인이 유지될 수 있습니다. 개인정보 보호를 위해 공공장소에서 이용 시에는 꼭 로그아웃 해주세요.
            </Typography>

            <Stack sx={{ gap: "6px" }}>
              <Box sx={{ ...theme.layouts.flexContainerCenter, gap: "7px" }}>
                <a
                  href={
                    isMobile
                      ? "https://mprovision.demotv.example.com/Operation/Policy/TermsOfService"
                      : "https://provision.demotv.example.com/Operation/Policy/TermsOfService"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: theme.palette.etc.textBlack,
                    ...theme.typography.variable.xxsRegular100,
                    textDecoration: "none"
                  }}
                >
                  서비스이용약관
                </a>
                <hr style={{ width: "0.5px", height: "10px", backgroundColor: "#A9AFB3" }} />
                <a
                  href={
                    isMobile
                      ? "https://mprovision.demotv.example.com/Operation/Policy/PrivacyPolicy"
                      : "https://provision.demotv.example.com/Operation/Policy/PrivacyPolicy"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: theme.palette.etc.textBlack,
                    ...theme.typography.variable.xxsRegular100,
                    textDecoration: "none"
                  }}
                >
                  개인정보처리방침
                </a>
                <hr style={{ width: "0.5px", height: "10px", backgroundColor: "#A9AFB3" }} />
                <span
                  style={{
                    color: theme.palette.etc.text8,
                    ...theme.typography.variable.xxsRegular100,
                    textDecoration: "none",
                    cursor: "pointer"
                  }}
                  onClick={() => {
                    closeLoginModal();
                    router.push("/support");
                  }}
                >
                  자주묻는 질문(회원관련)
                </span>
                <hr style={{ width: "0.5px", height: "10px", backgroundColor: "#A9AFB3" }} />
                <a
                  href={isMobile ? "https://mhelp.demotv.example.com/" : "https://help.demotv.example.com/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: theme.palette.etc.text8, ...theme.typography.variable.xxsRegular100, textDecoration: "none" }}
                >
                  고객센터
                </a>
              </Box>
              <Typography sx={{ ...theme.typography.variable.xxsRegular100, color: "#707274", textAlign: "center" }}>
                Copyright @
                <a
                  href="https://www.demotv.example.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#707274", ...theme.typography.variable.xxsBold100, textDecoration: "none" }}
                >
                  데모캐스트TV
                </a>
                All Rights Reseverd.
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
