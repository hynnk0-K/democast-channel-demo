"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Stack, Typography } from "@mui/material";

import { CommonButton } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";

export default function CompleteApplication({ onPrev, onNext }) {
  const isMobile = useIsMobile();
  const router = useRouter();
  return (
    <Stack spacing={"70px"} alignItems={"center"} mt={isMobile ? "53px" : "0"}>
      <Stack spacing={"30px"}>
        <Stack spacing={"40px"} alignItems={"center"}>
          <Image
            src={"/img-applyPrimeSuccess.png"}
            alt="CompleteApplication"
            width={isMobile ? 280 : 500}
            height={isMobile ? 88 : 156}
          />
          <Typography
            sx={theme => ({
              fontSize: isMobile ? "1.125rem" : "1.75rem",
              fontWeight: "600",
              lineHeight: "100%",
              whiteSpace: "pre-line",
              textAlign: "center",
              color: theme.palette.etc.text5
            })}
          >
            {"데모캐스트 Prime\n판매회원 가입 신청이 완료되었습니다."}
          </Typography>
        </Stack>
        <Stack spacing={"20px"}>
          <Typography
            sx={theme => ({
              fontSize: isMobile ? "0.875rem" : "1.25rem",
              fontWeight: "400",
              lineHeight: "100%",
              whiteSpace: "pre-line",
              textAlign: "center",
              color: theme.palette.etc.text5
            })}
          >
            {"신청하신 접수된 정보로 가입 심사를 진행합니다."}
          </Typography>
          <Typography
            sx={theme => ({
              fontSize: isMobile ? "0.75rem" : "0.9375rem",
              fontWeight: "400",
              lineHeight: "150%",
              whiteSpace: "pre-line",
              textAlign: "center",
              color: theme.palette.etc.text8
            })}
          >
            {isMobile
              ? "심사는 신청일로부터 영업일 기준 최대 3일 ~ 5일까지\n소요될 수 있습니다.\n\n심사가 완료되면 가입한 데모캐스트TV 이메일 및 데모캐스트 채널 대시보드\n에서 심사결과를 안내드립니다."
              : "심사는 신청일로부터 영업일 기준 최대 3일 ~ 5일까지 소요될 수 있습니다.\n심사가 완료되면 가입한 데모캐스트TV 이메일 및 데모캐스트 채널 대시보드에서 심사결과를 안내드립니다."}
          </Typography>
        </Stack>
      </Stack>
      <CommonButton
        onClick={() => router.push("/home")}
        text={"홈으로 이동"}
        textSx={theme => ({
          ...theme.typography.variable.defaultMedium100,
          fontSize: isMobile ? "0.75rem" : "1rem",
          color: theme.palette.background.default
        })}
        maxWidth={isMobile ? "100px" : "190px"}
        maxHeight={isMobile ? "40px" : "50px"}
        sx={theme => ({ bgcolor: theme.palette.brand.primary, py: "18px" })}
      />
    </Stack>
  );
}
