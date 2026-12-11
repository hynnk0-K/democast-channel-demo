"use client";

import { Box, Button, Stack, Typography } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

export default function PrimeApplySection({
  today = "",
  primeData = null,
  canApply = false,
  subscriberDeficit = 0,
  postDeficit = 0,
  dayDeficit = 0,
  onApply = () => {},
  onNotifyClick,
  primeEligible = false,
  isNotifyRegistered = false
}) {
  const isMobile = useIsMobile();

  const active = canApply;

  const cardStyle = theme => ({
    border: `1px solid ${theme.palette.border.line3}`,
    p: isMobile ? "24px" : "24px",
    width: "100%",
    maxWidth: isMobile ? "100%" : "440px",
    height: "100%",
    borderRadius: "10px",
    transition: "border-color .15s ease, box-shadow .15s ease",
    "&:hover": {
      borderColor: theme.palette.text.primary,
      borderWidth: "1px",
      borderStyle: "solid",
      boxShadow: `0px 4px 10px 0px ${theme.palette.border.line3}`
    }
  });

  return (
    <Stack sx={{ mt: "19px" }}>
      {/* 헤더 */}
      <Stack
        direction={"row"}
        sx={{
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-end" : "center",
          gap: isMobile ? "16px" : 0
        }}
      >
        <Stack spacing="5px" minWidth={isMobile ? "140px" : "0"} minHeight={isMobile ? "52px" : "none"}>
          <Typography
            sx={theme => ({
              ...theme.typography.variable.xlBold140,
              fontSize: isMobile ? "1.125rem" : "1.25rem",
              color: theme.palette.etc.textBlack
            })}
          >
            자격요건
          </Typography>
          <Typography
            sx={theme => ({
              ...theme.typography.variable.smRegular140,
              fontSize: isMobile ? "0.75rem" : "0.875rem",
              color: theme.palette.etc.text5
            })}
          >
            {today} 일 기준입니다.
          </Typography>
        </Stack>
        <Button
          onClick={active ? onApply : undefined}
          disabled={!active}
          sx={theme => {
            const baseTextColor = active
              ? theme.palette.background.default
              : primeEligible
                ? theme.palette.etc.text8
                : theme.palette.etc.textBlack;
            return {
              bgcolor: active ? theme.palette.brand.primary : theme.palette.gray.G8,
              fontSize: isMobile ? "0.75rem" : "0.875rem",
              borderRadius: "8px",
              boxSizing: "border-box",
              p: isMobile ? "8px" : "8px 16px",
              width: isMobile ? "177px" : "100%",
              maxWidth: isMobile ? "100%" : "220px",
              height: isMobile ? "70%" : "100%",
              minHeight: "34px",
              "& .prime-apply-text": {
                color: baseTextColor
              },
              "&:hover": {
                bgcolor: active ? "#E64D00" : theme.palette.gray.G20
              },
              "&:hover .prime-apply-text": {
                color: theme.palette.etc.text8
              },
              "&.Mui-disabled": {
                opacity: 1,
                cursor: "default",
                bgcolor: theme.palette.gray.G20
              },
              "&.Mui-disabled .prime-apply-text": {
                color: primeEligible ? theme.palette.etc.text8 : theme.palette.etc.textBlack
              }
            };
          }}
        >
          <Typography
            className="prime-apply-text"
            sx={theme => ({
              ...theme.typography.variable.smMedium100,
              fontSize: isMobile ? "0.75rem" : "0.875rem",
              color: theme.palette.etc.text5
            })}
          >
            지금 Prime 채널로 신청하세요!
          </Typography>
        </Button>
      </Stack>

      {/* 카드 영역 */}
      <Stack spacing={isMobile ? "12px" : "24px"} sx={theme => ({ color: theme.palette.etc.text5, mt: "20px" })}>
        {isMobile ? (
          <>
            {/* 모바일: 1열 배치 */}
            {/* 현재 구독자 수 */}
            <Box sx={cardStyle}>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center" }}>
                <Stack spacing={1}>
                  <Typography
                    sx={theme => ({
                      color: theme.palette.etc.text5,
                      fontSize: isMobile ? "1rem" : "0.875rem",
                      fontWeight: 500,
                      lineHeight: "140%"
                    })}
                  >
                    현재 구독자 수
                  </Typography>
                  <Stack direction="row" spacing="5px" sx={{ alignItems: "flex-end" }}>
                    <Typography
                      sx={theme => ({
                        color: theme.palette.etc.textBlack,
                        fontSize: isMobile ? "1.25rem" : "1.5rem",
                        fontWeight: 700,
                        lineHeight: "100%"
                      })}
                    >
                      {primeData?.mySubscribe ?? "-"}
                    </Typography>
                    <Typography
                      sx={theme => ({
                        color: theme.palette.etc.text5,
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        lineHeight: "140%",
                        display: isMobile ? "none" : "inline-block"
                      })}
                    >
                      명
                    </Typography>
                  </Stack>
                </Stack>
                <Stack alignItems="flex-end">
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.75rem", fontWeight: 400, lineHeight: "140%" })}
                  >
                    자격 기준
                  </Typography>
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.875rem", fontWeight: 500, lineHeight: "140%" })}
                  >
                    20명
                  </Typography>
                </Stack>
              </Stack>
            </Box>

            {/* 게시물 업로드 수 */}
            <Box sx={cardStyle}>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center" }}>
                <Stack spacing={1}>
                  <Typography
                    sx={theme => ({
                      color: theme.palette.etc.text5,
                      fontSize: isMobile ? "1rem" : "0.875rem",
                      fontWeight: 500,
                      lineHeight: "140%"
                    })}
                  >
                    게시물 업로드 수
                  </Typography>
                  <Stack direction="row" spacing="5px" sx={{ alignItems: "flex-end" }}>
                    <Typography
                      sx={theme => ({
                        color: theme.palette.etc.textBlack,
                        fontSize: isMobile ? "1.25rem" : "1.5rem",
                        fontWeight: 700,
                        lineHeight: "100%"
                      })}
                    >
                      {primeData?.postCount ?? "-"}
                    </Typography>
                    <Typography
                      sx={theme => ({
                        color: theme.palette.etc.text5,
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        lineHeight: "140%"
                      })}
                    >
                      개
                    </Typography>
                  </Stack>
                </Stack>
                <Stack alignItems="flex-end">
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.75rem", fontWeight: 400, lineHeight: "140%" })}
                  >
                    자격 기준
                  </Typography>
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.875rem", fontWeight: 500, lineHeight: "140%" })}
                  >
                    게시글 10개
                  </Typography>
                </Stack>
              </Stack>
            </Box>

            {/* 채널 생성일 */}
            <Box sx={cardStyle}>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center" }}>
                <Stack spacing={1}>
                  <Typography
                    sx={theme => ({
                      color: theme.palette.etc.text5,
                      fontSize: isMobile ? "1rem" : "0.875rem",
                      fontWeight: 500,
                      lineHeight: "140%"
                    })}
                  >
                    채널 생성일
                  </Typography>
                  <Stack direction="row" spacing="5px" sx={{ alignItems: "flex-end" }}>
                    <Typography
                      sx={theme => ({
                        color: theme.palette.etc.textBlack,
                        fontSize: isMobile ? "1.25rem" : "1.5rem",
                        fontWeight: 700,
                        lineHeight: "100%"
                      })}
                    >
                      {primeData?.days ?? "-"}
                    </Typography>
                    <Typography
                      sx={theme => ({
                        color: theme.palette.etc.text5,
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        lineHeight: "140%"
                      })}
                    >
                      일
                    </Typography>
                  </Stack>
                </Stack>
                <Stack alignItems="flex-end">
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.75rem", fontWeight: 400, lineHeight: "140%" })}
                  >
                    자격 기준
                  </Typography>
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.875rem", fontWeight: 500, lineHeight: "140%" })}
                  >
                    생성일로부터 30일
                  </Typography>
                </Stack>
              </Stack>
            </Box>

            {/* 요약 박스 */}
            <Box sx={cardStyle}>
              <Stack spacing={0.5}>
                <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.875rem", fontWeight: 500, lineHeight: "150%" })}
                  >
                    현재 구독자 수
                  </Typography>
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.875rem", fontWeight: 500, lineHeight: "150%" })}
                  >
                    {subscriberDeficit > 0 ? `${subscriberDeficit}명 부족` : `${primeData?.mySubscribe ?? 0}명 충족`}
                  </Typography>
                </Stack>
                <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.875rem", fontWeight: 500, lineHeight: "150%" })}
                  >
                    게시글 업로드 수
                  </Typography>
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.875rem", fontWeight: 500, lineHeight: "150%" })}
                  >
                    {postDeficit > 0 ? `${postDeficit}개 부족` : `${primeData?.postCount ?? 0}개 충족`}
                  </Typography>
                </Stack>
                <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.875rem", fontWeight: 500, lineHeight: "150%" })}
                  >
                    채널 생성일
                  </Typography>
                  <Typography
                    sx={theme => ({ color: theme.palette.etc.text5, fontSize: "0.875rem", fontWeight: 500, lineHeight: "150%" })}
                  >
                    {primeData?.createAt || ""}
                  </Typography>
                </Stack>
              </Stack>
            </Box>
          </>
        ) : (
          <>
            {/* 데스크탑: 2열 배치 (기존) */}
            <Stack direction="row" sx={{ width: "100%", justifyContent: "space-between", gap: "24px" }}>
              {/* 현재 구독자 수 */}
              <Box sx={cardStyle}>
                <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                  <Stack spacing={2}>
                    <Typography sx={{ fontSize: "1rem", fontWeight: 500, lineHeight: "140%" }}>현재 구독자 수</Typography>
                    <Stack direction="row" spacing="5px" sx={{ alignItems: "flex-end" }}>
                      <Typography
                        sx={theme => ({
                          color: theme.palette.etc.textBlack,
                          fontSize: "1.875rem",
                          fontWeight: 700,
                          lineHeight: "100%"
                        })}
                      >
                        {primeData?.mySubscribe ?? "-"}
                      </Typography>
                      <Typography sx={{ fontSize: "1rem", fontWeight: 500, lineHeight: "140%" }}>명</Typography>
                    </Stack>
                  </Stack>
                  <Stack alignItems="flex-end">
                    <Typography sx={{ fontSize: "1rem", fontWeight: 400, lineHeight: "140%" }}>자격 기준</Typography>
                    <Typography sx={{ fontSize: "1rem", fontWeight: 500, lineHeight: "140%" }}>20명</Typography>
                  </Stack>
                </Stack>
              </Box>

              {/* 게시물 업로드 수 */}
              <Box sx={cardStyle}>
                <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                  <Stack spacing={2}>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "140%" })}
                    >
                      게시물 업로드 수
                    </Typography>
                    <Stack direction="row" spacing="5px" sx={{ alignItems: "flex-end" }}>
                      <Typography
                        sx={theme => ({
                          color: theme.palette.etc.textBlack,
                          fontSize: "1.875rem",
                          fontWeight: 700,
                          lineHeight: "100%"
                        })}
                      >
                        {primeData?.postCount ?? "-"}
                      </Typography>
                      <Typography
                        sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "140%" })}
                      >
                        개
                      </Typography>
                    </Stack>
                  </Stack>
                  <Stack alignItems="flex-end">
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 400, lineHeight: "140%" })}
                    >
                      자격 기준
                    </Typography>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "140%" })}
                    >
                      게시글 10개
                    </Typography>
                  </Stack>
                </Stack>
              </Box>
            </Stack>

            <Stack direction="row" sx={{ width: "100%", justifyContent: "space-between", gap: "24px" }}>
              {/* 채널 생성일 */}
              <Box sx={cardStyle}>
                <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                  <Stack spacing={2}>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "140%" })}
                    >
                      채널 생성일
                    </Typography>
                    <Stack direction="row" spacing="5px" sx={{ alignItems: "flex-end" }}>
                      <Typography
                        sx={theme => ({
                          color: theme.palette.etc.textBlack,
                          fontSize: "1.875rem",
                          fontWeight: 700,
                          lineHeight: "100%"
                        })}
                      >
                        {primeData?.days ?? "-"}
                      </Typography>
                      <Typography
                        sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "140%" })}
                      >
                        일
                      </Typography>
                    </Stack>
                  </Stack>
                  <Stack alignItems="flex-end">
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 400, lineHeight: "140%" })}
                    >
                      자격 기준
                    </Typography>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "140%" })}
                    >
                      생성일로부터 30일
                    </Typography>
                  </Stack>
                </Stack>
              </Box>

              {/* 요약 박스 */}
              <Box sx={cardStyle}>
                <Stack>
                  <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "150%" })}
                    >
                      현재 구독자 수
                    </Typography>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "150%" })}
                    >
                      {subscriberDeficit > 0 ? `${subscriberDeficit}명 부족` : `${primeData?.mySubscribe ?? 0}명 충족`}
                    </Typography>
                  </Stack>
                  <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "150%" })}
                    >
                      게시글 업로드 수
                    </Typography>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "150%" })}
                    >
                      {postDeficit > 0 ? `${postDeficit}개 부족` : `${primeData?.postCount ?? 0}개 충족`}
                    </Typography>
                  </Stack>
                  <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "150%" })}
                    >
                      채널 생성일
                    </Typography>
                    <Typography
                      sx={theme => ({ color: theme.palette.etc.text5, fontSize: "1rem", fontWeight: 500, lineHeight: "150%" })}
                    >
                      {primeData?.createAt || ""}
                    </Typography>
                  </Stack>
                </Stack>
              </Box>
            </Stack>
          </>
        )}
      </Stack>

      {/* 알림 설정 */}
      <Stack sx={{ mt: isMobile ? "40px" : "50px", alignItems: "center" }} spacing={isMobile ? "20px" : "26px"}>
        <Typography
          sx={theme => ({
            ...theme.typography.variable.lgBold100,
            fontSize: isMobile ? "1rem" : "1.125rem",
            color: theme.palette.etc.text1,
            textAlign: "center"
          })}
        >
          자격요건을 충족하면 알려드릴까요?
        </Typography>
        <Button
          onClick={onNotifyClick}
          disabled={isNotifyRegistered}
          sx={theme => ({
            borderRadius: "30px",
            bgcolor: isNotifyRegistered ? theme.palette.brand.primary : theme.palette.etc.text8,
            p: isMobile ? "14px" : "0",
            width: isMobile ? "87px" : "100%",
            maxWidth: "120px",
            height: "100%",
            minHeight: "40px",
            boxSizing: "border-box",
            "&:hover": {
              bgcolor: isNotifyRegistered ? theme.palette.brand.primary : theme.palette.etc.text6
            },
            "&.Mui-disabled": {
              opacity: 1,
              bgcolor: theme.palette.brand.primary
            }
          })}
        >
          <Typography
            sx={theme => ({
              ...theme.typography.variable.defaultMedium100,
              fontSize: isMobile ? "0.75rem" : "1rem",
              color: "#fff"
            })}
          >
            알림 신청
            {/* {isNotifyRegistered ? "신청 완료" : "알림 신청"} */}
          </Typography>
        </Button>
      </Stack>
    </Stack>
  );
}
