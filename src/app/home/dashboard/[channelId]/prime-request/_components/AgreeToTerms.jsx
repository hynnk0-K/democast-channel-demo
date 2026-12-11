// AgreeToTerms.jsx
"use client";

import { useState } from "react";

import { Divider, Stack, Typography } from "@mui/material";

import CommonButton from "@/components/common/CommonButton";
import CommonCheckBox from "@/components/common/CommonCheckBox";

import AgreementSection from "@/app/home/dashboard/_components/AgreementSection";

import agreeToTermsData from "@/data/AgreeToTermsData";
import useIsMobile from "@/hooks/useIsMobile";

import useSnackbarStore from "@/store/snackbarStore";

// AgreeToTerms.jsx

export default function AgreeToTerms({ onPrev, onNext }) {
  const isMobile = useIsMobile();
  const [agreements, setAgreements] = useState({
    terms: false,
    policy: false,
    user: false,
    seller: false,
    privacyUse: false,
    privacyThird: false
  });

  const [forceUI, setForceUI] = useState({
    terms: false,
    policy: false,
    user: false,
    seller: false,
    privacyUse: false,
    privacyThird: false
  });

  /** 개별 항목 동의 */
  const handleAgreeChange = key => value => {
    setAgreements(prev => ({ ...prev, [key]: value }));

    if (value === true) {
      setForceUI(prev => ({ ...prev, [key]: true }));
    }
  };

  /** 전문보기 → 강제 체크 */
  const handleForceCheck = key => {
    setAgreements(prev => ({ ...prev, [key]: true }));
    setForceUI(prev => ({ ...prev, [key]: true }));
  };

  const allAgreed = Object.values(agreements).every(Boolean);

  /** 전체 동의 */
  const handleAllAgreeChange = e => {
    const checked = e.target.checked;

    setAgreements({
      terms: checked,
      policy: checked,
      user: checked,
      seller: checked,
      privacyUse: checked,
      privacyThird: checked
    });

    setForceUI({
      terms: checked,
      policy: checked,
      user: checked,
      seller: checked,
      privacyUse: checked,
      privacyThird: checked
    });
  };

  return (
    <Stack spacing={"30px"}>
      {/* 제목 */}
      <Stack spacing={"20px"}>
        <Typography
          sx={theme => ({
            ...theme.typography.dashboard[4],
            fontSize: isMobile ? "1.125rem" : "1.25rem",
            color: theme.palette.etc.textBlack
          })}
        >
          서비스 약관 동의
        </Typography>
        {!isMobile && <Divider sx={theme => ({ bgcolor: theme.palette.border.line3 })} />}
        <Stack direction={"row"} sx={{ px: isMobile ? "0" : "20px" }} spacing={1}>
          <Typography
            sx={theme => ({
              ...theme.typography.variable.defaultMedium150,
              fontSize: isMobile ? "0.875rem" : "1rem",
              color: isMobile ? theme.palette.etc.text8 : theme.palette.etc.text5
            })}
          >
            데모캐스트 Prime 콘텐츠 판매회원 이용약관, 운영정책, 이용회원 주의사항, 판매회원 주의사항, Prime <br />
            콘텐츠 이용 제한, 개인정보 수집 및 이용에 전체 동의합니다.
          </Typography>
        </Stack>
      </Stack>

      {/* 약관 목록 */}
      <AgreementSection
        keyName="terms"
        title="데모캐스트Prime 콘텐츠 판매회원 이용약관 동의(필수)"
        content={agreeToTermsData[0]}
        required
        agreed={agreements.terms}
        forceChecked={forceUI.terms}
        onAgreeChange={handleAgreeChange("terms")}
        onForceCheck={() => handleForceCheck("terms")}
      />

      <AgreementSection
        keyName="policy"
        title="운영정책(필수)"
        content={agreeToTermsData[1]}
        required
        agreed={agreements.policy}
        forceChecked={forceUI.policy}
        onAgreeChange={handleAgreeChange("policy")}
        onForceCheck={() => handleForceCheck("policy")}
      />

      <AgreementSection
        keyName="user"
        title="이용회원 주의사항"
        content={agreeToTermsData[2]}
        required
        agreed={agreements.user}
        forceChecked={forceUI.user}
        onAgreeChange={handleAgreeChange("user")}
        onForceCheck={() => handleForceCheck("user")}
      />

      <AgreementSection
        keyName="seller"
        title="판매회원 주의사항(필수)"
        content={agreeToTermsData[3]}
        required
        agreed={agreements.seller}
        forceChecked={forceUI.seller}
        onAgreeChange={handleAgreeChange("seller")}
        onForceCheck={() => handleForceCheck("seller")}
      />

      <AgreementSection
        keyName="privacyUse"
        title="개인정보 수집 및 이용 동의(필수)"
        content={agreeToTermsData[4]}
        required
        agreed={agreements.privacyUse}
        forceChecked={forceUI.privacyUse}
        onAgreeChange={handleAgreeChange("privacyUse")}
        onForceCheck={() => handleForceCheck("privacyUse")}
      />

      <AgreementSection
        keyName="privacyThird"
        title="개인정보 제 3자 제공동의(필수)"
        content={agreeToTermsData[4]}
        required
        agreed={agreements.privacyThird}
        forceChecked={forceUI.privacyThird}
        onAgreeChange={handleAgreeChange("privacyThird")}
        onForceCheck={() => handleForceCheck("privacyThird")}
      />

      {/* 전체 동의 */}
      <Stack
        direction={"row"}
        alignItems={"center"}
        justifyContent={"flex-end"}
        gap={"10px"}
        sx={{ px: "25px", cursor: "pointer" }}
        onClick={() => handleAllAgreeChange({ target: { checked: !allAgreed } })}
      >
        <CommonCheckBox checked={allAgreed} onChange={handleAllAgreeChange} onClick={e => e.stopPropagtion()} />
        <Typography
          sx={theme => ({ ...theme.typography.variable.smMedium100, color: theme.palette.etc.text8, userSelect: "none" })}
        >
          전체 동의합니다.
        </Typography>
      </Stack>

      {/* 버튼 */}
      <Stack justifyContent={"center"} direction={"row"} spacing={"22px"}>
        <CommonButton
          onClick={onPrev}
          text="이전"
          textSx={theme => ({
            ...theme.typography.variable.defaultMedium100,
            // color: theme.palette.etc.text8
            color: "#FFF"
          })}
          maxWidth={isMobile ? 70 : 90}
          maxHeight={isMobile ? 40 : 50}
          sx={theme => ({ bgcolor: theme.palette.gray.G22, py: "18px" })}
        />

        <CommonButton
          text="다음"
          onClick={() => {
            if (!allAgreed) {
              useSnackbarStore.getState().showSnackbar("서비스 약관 전체 동의가 필요합니다.", "error");
              return;
            }
            onNext();
          }}
          disabled={!allAgreed}
          textSx={theme => ({ ...theme.typography.variable.defaultMedium100, color: theme.palette.background.default })}
          maxWidth={isMobile ? 70 : 90}
          maxHeight={isMobile ? 40 : 50}
          sx={theme => ({
            bgcolor: allAgreed ? theme.palette.brand.primary : theme.palette.etc.text7,
            py: "18px",
            cursor: allAgreed ? "pointer" : "not-allowed",
            pointerEvents: allAgreed ? "auto" : "none"
          })}
        />
      </Stack>
    </Stack>
  );
}
