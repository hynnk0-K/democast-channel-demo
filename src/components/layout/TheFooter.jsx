"use client";

import { useEffect } from "react";

import Image from "next/image";
import { usePathname } from "next/navigation";

import { Button, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { signOut, useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";
import useThemeStore from "@/store/useThemeStore";

import { AppBridge } from "@/utils/appBridge";

export default function TheFooter() {
  const theme = useTheme();
  const { data: session } = useSession();
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const logout = useAuthStore(state => state.logout);
  const isFooterVisible = useHomeStore(state => state.isFooterVisible);
  const toggleFooter = useHomeStore(state => state.toggleFooter);
  const closeFooter = useHomeStore(state => state.closeFooter);
  const mode = useThemeStore(state => state.mode);
  const isMobile = useIsMobile();

  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/help") || pathname.startsWith("/support")) {
      closeFooter();
    }
  }, [pathname]);

  return (
    <div style={{ display: isMobile ? "none" : "block" }}>
      <Button
        variant="text"
        sx={{
          position: "fixed",
          left: "16px",
          bottom: "140px",
          zIndex: 55,
          width: "40px",
          height: "40px",
          boxSizing: "border-box",
          padding: "4px",
          backgroundColor: mode === "DARK" ? "#272727" : "#fff",
          boxShadow: "0px 2px 6px 0px #0000001A",
          ...theme.layouts.flexColumnCenter,
          gap: "4px"
        }}
        onClick={toggleFooter}
      >
        <span style={{ fontSize: "18px" }}>&#169;</span>
        <Image
          src={`/${mode === "DARK" ? "icon-brand-logo-white" : "icon-brand-logo"}.svg`}
          alt="데모미디어 로고"
          width={30}
          height={5}
        />
      </Button>
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: "100%",
          maxHeight: "156px",
          padding: "17px",
          backgroundColor: theme.palette.background.default,
          zIndex: 50,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          gap: "20px",
          color: theme.palette.etc.text8,
          ...theme.typography.variable.xsRegular108,
          borderTop: theme.presets.createBorder(),
          boxShadow: "0px 4px 12px 0px #0000000D",
          transition: "all .5s ease",
          transform: isFooterVisible ? "translateX(0)" : "translateX(-100%)",
          opacity: isFooterVisible ? 1 : 0
        }}
      >
        <Image src="/icon-logo-square.svg" alt="데모캐스트 로고" width={28} height={28} />
        <div style={{ ...theme.layouts.flexColumnStart, gap: "20px" }}>
          <div style={{ ...theme.layouts.flexAlignCenter, gap: "30px" }}>
            <Button
              variant="text"
              sx={{ color: theme.palette.etc.text8, ...theme.typography.variable.xsRegular108 }}
              onClick={() => {
                if (session?.user) {
                  if (session?.user.isApp) {
                    AppBridge.logout();
                  }
                  logout();
                  signOut({ callbackUrl: "/" });
                } else {
                  openLoginModal();
                }
              }}
            >
              {session?.user ? "로그아웃" : "로그인"}
            </Button>
            <a
              href={
                isMobile
                  ? "https://mprovision.demotv.example.com/Operation/Policy/PrivacyPolicy"
                  : "https://provision.demotv.example.com/Operation/Policy/PrivacyPolicy"
              }
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: mode === "DARK" ? "#fff" : theme.palette.etc.text5,
                ...theme.typography.variable.xsMedium108,
                textDecoration: "none"
              }}
            >
              개인정보처리방침
            </a>
            <a
              href={
                isMobile
                  ? "https://mprovision.demotv.example.com/Operation/Policy/TermsOfService"
                  : "https://provision.demotv.example.com/Operation/Policy/TermsOfService"
              }
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: theme.palette.etc.text8, ...theme.typography.variable.xsRegular108, textDecoration: "none" }}
            >
              데모캐스트 이용약관
            </a>
            <a
              href={
                isMobile
                  ? "https://mprovision.demotv.example.com/Operation/Policy/PostOperation"
                  : "https://provision.demotv.example.com/Operation/Policy/PostOperation"
              }
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: theme.palette.etc.text8, ...theme.typography.variable.xsRegular108, textDecoration: "none" }}
            >
              데모캐스트 Prime 운영정책
            </a>
            {/*  // 추후 한경측 답변 도착 후 변경 예정  */}
            <a
              href={
                isMobile
                  ? "https://mprovision.demotv.example.com/Operation/Policy/PostOperation"
                  : "https://provision.demotv.example.com/Operation/Policy/PostOperation"
              }
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: theme.palette.etc.text8, ...theme.typography.variable.xsRegular108, textDecoration: "none" }}
            >
              데모캐스트 Prime 판매회원 약관
            </a>
            <a
              href={
                isMobile
                  ? "https://mprovision.demotv.example.com/Operation/Policy/LegalNotice"
                  : "https://provision.demotv.example.com/Operation/Policy/LegalNotice"
              }
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: theme.palette.etc.text8, ...theme.typography.variable.xsRegular108, textDecoration: "none" }}
            >
              법적고지
            </a>
            <a
              href={isMobile ? "https://mhelp.demotv.example.com/" : "https://help.demotv.example.com/"}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: theme.palette.etc.text8, ...theme.typography.variable.xsRegular108, textDecoration: "none" }}
            >
              고객센터
            </a>
          </div>

          <div style={{ ...theme.layouts.flexColumnStart, gap: "8px" }}>
            <div style={{ ...theme.layouts.flexAlignCenter, gap: "12px" }}>
              <span>사업자 등록번호 000-00-00000</span>
              <span>|</span>
              <span>통신판매업 신고번호 서울 중구 0000-0000호</span>
              <span>|</span>
              <span>호스팅 서비스 제공(주)데모미디어티브이</span>
            </div>
            <span>서울시 중구 데모로 100 (우:00000) (주)데모미디어티브이 대표이사 홍길동</span>
          </div>

          <div style={{ ...theme.layouts.flexColumnStart, gap: "8px" }}>
            <span>
              (주)데모미디어티브이는 통신판매중개시스템의 제공자로서 통신판매의 당사자가 아닙니다. 콘텐츠판매, 환불 등과 관련한
              의무와 책임은 판매자에게 있습니다.
            </span>
            <span>Copyright 데모캐스트TV All rights reserved. 무단 전재 및 재배포 금지.</span>
          </div>
        </div>

        <div
          style={{
            ...theme.layouts.flexColumnStart,
            gap: "10px",
            padding: "10px",
            border: theme.presets.createBorder(),
            borderRadius: "8px"
          }}
        >
          <span>
            &bull; 고객센터 00-0000-0000
            <br />
            &nbsp;&nbsp;월~금 10:00 ~ 17:00
          </span>
          <span>
            &bull; 제휴・문의
            <br />
            &nbsp;&nbsp;democast@demotv.example.com
          </span>
        </div>
      </div>
    </div>
  );
}
