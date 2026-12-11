"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Stack, Typography } from "@mui/material";

import usePageTitleStore from "@/store/pageTitleStore";

export default function SignUpPage() {
  const setPageTitle = usePageTitleStore(state => state.setPageTitle);
  useEffect(() => {
    setPageTitle("데모캐스트 Prime 신청");
  }, []);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState("");
  const open = Boolean(anchorEl);

  const handleMenuOpen = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    useAuthStore.getState().logout();
    handleMenuClose();
    router.push("/home");
  };

  return (
    <Stack sx={{ width: "100%", minHeight: "100vh", alignItems: "center" }}>
      {/* ✅ 상단 바 */}
      <Stack
        sx={{
          mt: "72px",
          width: "100%",
          py: "26px",
          bgcolor: "hsla(60, 10%, 96%, 1)",
          flex: "flex-end"
        }}
      >
        <Stack
          direction={"row"}
          spacing={"31px"}
          sx={{
            // alignItems: "center",
            justifyContent: "center",
            py: "42px"
          }}
        >
          <Box>
            <Image src={"/Logo60x60.png"} alt="Logo60x60" width={60} height={60} />
          </Box>
          <Stack spacing={"30px"}>
            <Stack
              direction={"row"}
              sx={{
                "& > *": {
                  borderRight: "1px solid hsla(0, 0%, 5%, 1)"
                },
                "& > :first-of-type": {
                  pr: "12px",
                  borderRight: "1px solid hsla(0, 0%, 5%, 1)"
                },
                "& > :not(:first-of-type):not(:last-child)": {
                  px: "12px"
                },
                "& > :last-child": {
                  pl: "12px", // 마지막은 오른쪽 패딩 없이 왼쪽만
                  borderRight: "none"
                }
              }}
            >
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default, pl: 0 })}>로그아웃</Typography>
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.bold })}>개인정보처리방침</Typography>
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default })}>데모캐스트 이용약관</Typography>
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default })}>데모캐스트 Prime 운영정책</Typography>
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default })}>데모캐스트 Prime 판매회원 약관</Typography>
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default })}>법적고지</Typography>
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default })}>고객센터</Typography>
            </Stack>
            <Stack spacing={1}>
              <Stack
                direction={"row"}
                sx={{
                  "& > *": {
                    borderRight: "1px solid hsla(0, 0%, 5%, 1)"
                  },
                  "& > :first-of-type": {
                    pr: "12px",
                    borderRight: "1px solid hsla(0, 0%, 5%, 1)"
                  },
                  "& > :not(:first-of-type):not(:last-child)": {
                    px: "12px"
                  },
                  "& > :last-child": {
                    pl: "12px", // 마지막은 오른쪽 패딩 없이 왼쪽만
                    borderRight: "none"
                  }
                }}
              >
                <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default, pl: 0 })}>
                  사업자 등록번호 000-00-00000
                </Typography>
                <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default })}>
                  통신판매업 신고번호 서울 중구 0000-0000호
                </Typography>
                <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default })}>
                  호스팅 서비스 제공(주)데모미디어티브이
                </Typography>
              </Stack>
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default })}>
                서울시 중구 데모로 100 (우:00000) (주)데모미디어티브이 대표이사 홍길동
              </Typography>
              <Stack
                direction={"row"}
                sx={{
                  "& > *": {
                    borderRight: "1px solid hsla(0, 0%, 5%, 1)"
                  },
                  "& > :first-of-type": {
                    pr: "12px",
                    borderRight: "1px solid hsla(0, 0%, 5%, 1)"
                  },
                  "& > :not(:first-of-type):not(:last-child)": {
                    px: "12px"
                  },
                  "& > :last-child": {
                    pl: "12px", // 마지막은 오른쪽 패딩 없이 왼쪽만
                    borderRight: "none"
                  }
                }}
              >
                <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default, pl: 0 })}>
                  고객센터 0000-0000(월~금 08:00 ~ 23:00) / 일 12:30 ~ 22:30 / 토・공휴일 10:00 ~ 15:00)
                </Typography>
                <Typography
                  sx={theme => ({
                    ...theme.typography.dashboard.footer.default
                  })}
                >
                  제휴・문의 이메일 wwwquick@demotv.example.com
                </Typography>
              </Stack>
            </Stack>
            <Stack spacing={1}>
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.bold })}>
                (주)데모미디어티브이는 통신판매중개시스템의 제공자로서 통신판매의 당사자가 아닙니다. 콘텐츠판매, 환불 등과 관련한
                의무와 책임은 판매자에게 있습니다.
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.dashboard.footer.default })}>
                Copyright 데모캐스트TV All rights reserved. 무단 전재 및 재배포 금지.
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
