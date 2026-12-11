"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

import { Box, Divider, Stack, Typography } from "@mui/material";

import {
  AgreeToTerms,
  CompleteApplication,
  EnterInformation,
  SellerType,
  Stepper
} from "@/app/home/dashboard/[channelId]/prime-request/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useDashboardStore from "@/store/dashboardStore";
import usePageTitleStore from "@/store/pageTitleStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";
import { devLog } from "@/utils/log";

export default function PrimeRequestPage() {
  const router = useRouter();
  // const [allowed, setAllowed] = useState(null);
  const { data: session } = useSession();
  const isMobile = useIsMobile();

  //TODO: 오픈 전 주석 해제 필요
  //  useEffect(() => {
  //     const allow = sessionStorage.getItem("primeRequestAllow");

  //     if (!allow) {
  //       alert("잘못된 접근입니다.");
  //       router.back("");
  //     } else {
  //       setAllowed(true);
  //     }
  //   }, []);

  //   if (!allowed) return null;

  const [activeStep, setActiveStep] = useState(0);
  const [phoneVerified, setPhoneVerified] = useState(false);

  const setPageTitle = usePageTitleStore(state => state.setPageTitle);
  const showSnackbar = useSnackbarStore(state => state.showSnackbar);

  useEffect(() => {
    setPageTitle("데모캐스트 Prime 신청");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const frontOrigin = window.location.origin;

    const handleMessage = e => {
      if (e.origin !== frontOrigin) return;
      if (!e.data || e.data.type !== "DEMOCAST_NICE_AUTH_DONE") return;

      if (e.data.success) {
        setPhoneVerified(true);
        showSnackbar("본인인증이 완료되었습니다.", "success");
      } else {
        showSnackbar("본인인증에 실패했습니다. 다시 시도해 주세요.", "error");
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [showSnackbar]);

  {
    /* 사업자 인증 */
  }
  const handleBizNoCheck = async bizNo => {
    if (!bizNo || bizNo.trim().length === 0) {
      showSnackbar("사업자등록번호를 입력해주세요.", "warning");
      return;
    }

    try {
      const res = await api.get("/prime-bizno-check", {
        params: { businessRegistrationNumber: bizNo.replace(/-/g, "") } // 하이픈 제거해서 보낼 경우
      });

      // devLog("info", "prime-bizno-check 결과", res?.data);

      const ok =
        (res.returnCode === 200 || res.data?.returnCode === 200) &&
        (res.data?.returnMessage === "success" || res.returnMessage === "success");

      return !!ok;
    } catch (e) {
      devLog("error", "prime-bizno-check 실패", e);
      return false;
    }
  };

  useEffect(() => {
    const box = document.getElementById("scroll-container");
    if (box) {
      box.scrollTo({
        top: 0
      });
    }
  }, [activeStep]);

  return (
    <Stack sx={{ width: "100%", alignItems: "center" }}>
      {/* 상단 바 */}
      <Stack sx={{ py: isMobile ? "18px" : "70px", maxWidth: "720px", width: "100%" }} spacing={isMobile ? "36px" : "70px"}>
        <Stepper activeStep={activeStep} />
        {activeStep === 0 && (
          <SellerType onNext={() => setActiveStep(1)} onBizNoCheck={handleBizNoCheck} phoneVerified={phoneVerified} />
        )}
        {activeStep === 1 && <AgreeToTerms onPrev={() => setActiveStep(0)} onNext={() => setActiveStep(2)} />}
        {activeStep === 2 && <EnterInformation onPrev={() => setActiveStep(1)} onNext={() => setActiveStep(3)} />}
        {activeStep === 3 && <CompleteApplication onPrev={() => setActiveStep(1)} onNext={() => setActiveStep(3)} />}
      </Stack>
    </Stack>
  );
}
