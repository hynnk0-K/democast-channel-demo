"use client";

import { useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Divider, Stack, Typography, useTheme } from "@mui/material";

import { CommonModal } from "@/components/common";
import { ChannelCreateModal } from "@/components/common";

import { HelpGuideSection } from "@/app/help/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useAuthStore from "@/store/authStore";
import useHomeStore from "@/store/homeStore";

const GUIDE_SECTIONS = [
  {
    title: "콘텐츠 만들기",
    description: "데모캐스트 Prime 기본 주제 중 하나를 정해 지식을 나누세요. 글, 사진, 동영상 링크 등을 활용하세요.",
    linkText: "데모캐스트에서 무엇을 만들 수 있습니까? →",
    path: "/help/content-guide"
  },
  {
    title: "유료 구독 늘리기",
    description: "데모캐스트에서 구독자를 찾고 늘리기 위한 가이드입니다.",
    linkText: "유료 구독 가이드 가기 →",
    path: "/help/subscription-guide"
  },
  {
    title: "유료화 바꾸기",
    description: "모든 작가가 유료로 전환하고 구독으로 돈을 버는 것에 대해 알아야 할 사항입니다.",
    linkText: "유료화 바꾸기 가기 →",
    path: "/help/subscription-upgrade"
  }
];

export default function HelpPage() {
  const theme = useTheme();
  const router = useRouter();
  const { data: session } = useSession();
  const openChannelCreateModal = useHomeStore(state => state.openChannelCreateModal);
  const isMobile = useIsMobile();
  const openLoginModal = useAuthStore(state => state.openLoginModal);
  const [alertOpen, setAlertOpen] = useState(false);

  const handleCreateChannel = () => {
    if (!session?.user.accessToken) {
      return openLoginModal();
    }

    const channelList = session?.user?.channelList ?? [];

    if (channelList.length === 0) {
      openChannelCreateModal();
      return;
    }

    setAlertOpen(true);
  };

  // 스타일 변수
  const quoteImageSize = isMobile ? { width: 40, height: 26 } : { width: 50, height: 32 };
  const quoteBoxSize = isMobile ? { maxWidth: "50px", maxHeight: "32px" } : { maxWidth: "70px", maxHeight: "46px" };
  const titleTypography = isMobile
    ? { ...theme.typography.variable.xxlBold100 }
    : { fontSize: "1.97rem", fontWeight: 700, lineHeight: "100%" };
  const descriptionTypography = isMobile
    ? { ...theme.typography.variable.smMedium100 }
    : { fontSize: "1.25rem", fontWeight: 500, lineHeight: "100%" };
  const dividerHeight = isMobile ? "32px" : "48px";
  const buttonStyle = isMobile ? { maxWidth: "300px", height: "40px" } : { maxWidth: "350px", height: "60px", minHeight: "60px" };
  const buttonTextTypography = isMobile ? { ...theme.typography.variable.smBold120 } : { ...theme.typography.variable.xlBold120 };

  return (
    <>
      <Box
        component={isMobile ? Box : Stack}
        sx={
          isMobile
            ? {
                flex: 1,
                display: "flex",
                flexDirection: "column",
                paddingTop: "66px",
                paddingBottom: "max(40px, env(safe-area-inset-bottom))",
                overflow: "auto",
                scrollbarGutter: "stable"
              }
            : { position: "relative" }
        }
      >
        {/* 첫 번째 섹션: 인용구와 버튼 */}
        <Stack
          spacing={isMobile ? "40px" : "92px"}
          sx={{
            alignItems: "center",
            position: "relative",
            ...(isMobile ? { marginTop: "60px" } : { height: "calc(100svh - 72px)" })
          }}
        >
          {!isMobile && (
            <Box
              sx={{
                position: "absolute",
                top: "62px",
                left: "160px",
                transform: "rotate(90deg)",
                transformOrigin: "top left"
              }}
            >
              <Typography
                sx={{
                  color: "transparent",
                  backgroundImage: "linear-gradient(to right,hsla(23, 96%, 59%, 1), hsla(323, 99%, 64%, 1))",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  whiteSpace: "nowrap",
                  ...theme.layouts.flexAlignCenter,
                  gap: "6px"
                }}
              >
                <span style={{ ...theme.typography.variable.xxlExtraBold100Caros, fontSize: "60px" }}>DEMOCAST</span>
                <span style={{ fontSize: "60px", fontWeight: 900, fontFamily: "Noto Sans KR" }}>시작하기</span>
              </Typography>
            </Box>
          )}
          <Stack spacing={isMobile ? "20px" : "20px"} sx={{ alignItems: "center" }}>
            <Box sx={quoteBoxSize}>
              <Image src="/icon-leftQuotes.svg" alt="HelpLeftQuotesImage" {...quoteImageSize} />
            </Box>
            <Stack sx={{ gap: isMobile ? "40px" : "50px", textAlign: "center", width: "100%" }}>
              <Typography sx={titleTypography}>
                첫 발을 떼기{" "}
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(to right, hsla(23, 96%, 59%, 1), hsla(323, 99%, 64%, 1))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    display: "inline-block"
                  }}
                >
                  좋은 날
                </Box>
                입니다.
              </Typography>

              <Stack spacing={isMobile ? "30px" : "30px"} alignItems="center">
                <Stack spacing={0.5} textAlign="center">
                  <Typography sx={descriptionTypography}>데모캐스트과 함께</Typography>
                  <Typography sx={descriptionTypography}>
                    생방송 콘텐츠를 <b>가장 빨리 받아보고,</b>
                  </Typography>
                </Stack>

                <Box
                  sx={{
                    width: "1px",
                    height: dividerHeight,
                    bgcolor: "hsla(0, 0%, 0%, 0.4)"
                  }}
                />

                <Typography sx={descriptionTypography}>
                  좋은 콘텐츠를 <b>구독</b>하고
                </Typography>

                <Box
                  sx={{
                    width: "1px",
                    height: dividerHeight,
                    bgcolor: "hsla(0, 0%, 0%, 0.4)"
                  }}
                />

                <Typography sx={descriptionTypography}>
                  콘텐츠를 <b>서로 나눠</b>, 투자를 완성해보세요
                </Typography>
              </Stack>
            </Stack>
            <Box sx={quoteBoxSize}>
              <Image src="/icon-rightQuotes.svg" alt="HelpRightQuotesImage" {...quoteImageSize} />
            </Box>
          </Stack>

          <Button
            onClick={handleCreateChannel}
            sx={theme => ({
              bgcolor: theme.palette.brand.primary,
              width: "100%",
              ...buttonStyle,
              borderRadius: "10px"
            })}
          >
            <Typography
              sx={{
                ...buttonTextTypography,
                color: "#fff"
              }}
            >
              DEMOCAST 채널 생성하기
            </Typography>
          </Button>
        </Stack>

        {/* 신뢰가 있는 콘텐츠 */}
        <Stack
          spacing={isMobile ? "30px" : "60px"}
          sx={{
            ...(isMobile
              ? {
                  mt: "100px",
                  height: "844px",
                  px: "22px",
                  alignItems: "center",
                  justifyContent: "center"
                }
              : {
                  pt: "120px",
                  pb: "62px",
                  alignItems: "center"
                }),
            bgcolor: "hsla(180, 4%, 95%, 0.5)"
          }}
        >
          <Stack
            spacing={isMobile ? "30px" : "40px"}
            sx={{ textAlign: "center", width: "100%", ...(isMobile ? {} : { maxWidth: "720px" }) }}
          >
            <Typography
              sx={theme => ({
                ...(isMobile
                  ? theme.typography.variable.xxlBold140
                  : { fontSize: "2.25rem", fontWeight: 700, lineHeight: "140%" }),
                whiteSpace: "pre-line"
              })}
            >
              <Box
                component="span"
                sx={{
                  color: "transparent",
                  backgroundImage: "linear-gradient(90deg, #FB7F31 0%, #FE4688 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}
              >
                &apos;콘텐츠&apos;와 &apos;투자&apos;의 선순환
              </Box>
            </Typography>
            {isMobile ? (
              <Stack spacing={"12px"} sx={{ alignItems: "center", p: 0 }}>
                <Typography sx={theme => ({ ...theme.typography.variable.smMedium100, whiteSpace: "nowrap" })}>
                  데모캐스트 Prime 계정을 만들고 투자 정보를 나누고 얻으세요.
                </Typography>
                <Typography sx={theme => ({ ...theme.typography.variable.smMedium100 })}>
                  정보가 쌓이면 Prime 계정을 유료로 전환하고
                </Typography>
                <Typography sx={theme => ({ ...theme.typography.variable.smMedium100 })}>콘텐츠로 수익을 만드세요.</Typography>
              </Stack>
            ) : (
              <Typography sx={theme => ({ ...theme.typography.variable.xlMedium150, whiteSpace: "pre-line" })}>
                {
                  "데모캐스트 Prime 계정을 만들고 투자 정보를 나누고 얻으세요.\n정보가 쌓이면 Prime 계정을 유료로 전환하고 콘텐츠로 수익을 만드세요."
                }
              </Typography>
            )}
          </Stack>

          <Box sx={isMobile ? { py: "40px" } : {}}>
            <Image
              src={"/icon-prime-primary.svg"}
              alt="HelpPrimeLogoIcon"
              width={isMobile ? 80 : 178}
              height={isMobile ? 80 : 200}
            />
          </Box>

          <Stack spacing={isMobile ? "30px" : "40px"} width={"100%"} sx={isMobile ? {} : { maxWidth: "720px" }}>
            {GUIDE_SECTIONS.map(section => (
              <HelpGuideSection
                key={section.title}
                title={section.title}
                description={section.description}
                linkText={section.linkText}
                onClick={() => router.push(section.path)}
              />
            ))}
          </Stack>
        </Stack>

        {/* 3분이면 데모캐스트 : 콘텐츠 발행 */}
        <Stack
          spacing={isMobile ? "30px" : "60px"}
          sx={{
            ...(isMobile
              ? {
                  height: "844px",
                  px: "22px",
                  justifyContent: "center",
                  alignItems: "center"
                }
              : {
                  py: "120px",
                  alignItems: "center"
                })
          }}
        >
          <Stack alignItems={"center"} spacing={isMobile ? 3 : 5} textAlign={"center"} sx={isMobile ? {} : { maxWidth: "720px" }}>
            <Typography
              sx={theme => ({
                ...(isMobile
                  ? { ...theme.typography.variable.xl2Bold120 }
                  : { fontSize: "2.25rem", fontWeight: 700, lineHeight: "120%" })
              })}
            >
              3분이면 데모캐스트 Prime 시작
            </Typography>
            {isMobile ? (
              <Stack spacing={"12px"} sx={{ alignItems: "center" }}>
                <Typography sx={theme => ({ ...theme.typography.variable.smMedium130 })}>
                  &apos;콘텐츠 만들기&apos; 어렵지 않습니다.
                </Typography>
                <Typography
                  sx={theme => ({
                    ...theme.typography.variable.smMedium130,
                    ...theme.layouts.flexColumn
                  })}
                >
                  <span style={{ whiteSpace: "nowrap" }}>증시, 기업, 투자전략, ETF, 채권, 외환, 해외 경제, 경제 금융</span>
                  <span>상식, 명언, 취업 등 관심 있는 분야를 정하고</span>
                  <span>지식을 나누면 됩니다.</span>
                </Typography>
                <Typography sx={theme => ({ ...theme.typography.variable.smMedium130 })}>
                  단, 구독자의 신뢰를 얻기 위한 꾸준한 노력이 필요합니다.
                </Typography>
              </Stack>
            ) : (
              <Typography sx={theme => ({ ...theme.typography.variable.xlMedium150, whiteSpace: "pre-line" })}>
                {
                  "'콘텐츠 만들기' 어렵지 않습니다.\n 증시, 기업, 투자전략, ETF, 채권, 외환, 해외 경제, 경제 금융 상식, 명언, 취업 등\n관심 있는 분야를 정하고 지식을 나누면 됩니다.\n단, 구독자의 신뢰를 얻기 위한 꾸준한 노력이 필요합니다."
                }
              </Typography>
            )}
          </Stack>

          <Box
            sx={
              isMobile
                ? {
                    height: "160px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }
                : {}
            }
          >
            <Image src={"/icon-help.svg"} alt="HelpContentImage" width={isMobile ? 160 : 260} height={isMobile ? 123 : 200} />
          </Box>

          <Stack width={"100%"} spacing={isMobile ? "30px" : "60px"} sx={isMobile ? {} : { maxWidth: "720px" }}>
            <Stack spacing={"12px"}>
              <Stack direction={"row"} justifyContent={"space-between"} alignItems="center">
                <Typography
                  sx={theme => ({
                    ...(isMobile ? theme.typography.variable.defaultBold100 : theme.typography.variable.xlBold100)
                  })}
                >
                  Prime 게시
                </Typography>
              </Stack>
              <Divider />
              <Stack spacing={"12px"}>
                <Typography
                  sx={theme => ({
                    ...(isMobile ? theme.typography.variable.smMedium130 : theme.typography.variable.defaultMedium100),
                    whiteSpace: "pre-line"
                  })}
                >
                  무엇을 시작하는 지 알리세요. 당신의 Prime이 중요한 이유, 구독자들이 얻을 수 있는 것들을 소개하세요.
                </Typography>
                <Typography
                  onClick={() => router.push("/help/post-guide")}
                  sx={theme => ({
                    ...(isMobile ? theme.typography.variable.smMedium100 : theme.typography.variable.defaultMedium100),
                    color: theme.palette.brand.primary,
                    cursor: "pointer"
                  })}
                >
                  콘텐츠 발행 게시하는 방법 →
                </Typography>
              </Stack>
            </Stack>
            <Stack spacing={"12px"}>
              <Stack direction={"row"} justifyContent={"space-between"} alignItems="center">
                <Typography
                  sx={theme => ({
                    ...(isMobile ? theme.typography.variable.defaultBold100 : theme.typography.variable.xlBold100)
                  })}
                >
                  Prime 유료화
                </Typography>
              </Stack>
              <Divider />
              <Stack spacing={"10px"}>
                <Typography
                  sx={theme => ({
                    ...(isMobile ? theme.typography.variable.smMedium130 : theme.typography.variable.defaultMedium140),
                    whiteSpace: "pre-line"
                  })}
                >
                  데모캐스트 Prime 구독자가 놀고 있다면 &apos;유료화&apos;를 고민해보세요. 일정 기준을 충족한다면, 당신이 설정한
                  {isMobile ? " " : "\n"}
                  가격에 따라 수익을 얻을 수 있습니다.
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Box>

      <CommonModal
        open={alertOpen}
        onClose={setAlertOpen}
        type="alert"
        title="채널을 생성할 수 없어요!"
        content={"이미 채널이 생성된 일반채널 운영자입니다."}
        confirmText="확인"
        singleAction
      />

      <ChannelCreateModal />
    </>
  );
}
