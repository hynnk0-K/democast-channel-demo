import { useEffect, useMemo, useState } from "react";

import { usePathname, useRouter } from "next/navigation";

import { Box, Button, Stack, Typography } from "@mui/material";

import { CommonButton, NoticeDetailModal } from "@/components/common";

import { PostList, RecentVideoList, SlideAlarmPagination, SubscriberCard } from "@/app/home/dashboard/_components";
import useIsMobile from "@/hooks/useIsMobile";
import parse from "html-react-parser";

import useDashboardStore from "@/store/dashboardStore";

import { formatToKST } from "@/utils/date";
import { extractText } from "@/utils/parseHtml";

export const NOTICE_TYPE_META = {
  REPORT: { label: "신고 알림" },
  NOTICE: { label: "공지사항" },
  EVENT: { label: "이벤트/프로모션 알림" }
};
export const NOTICE_TYPE_ORDER = ["REPORT", "NOTICE", "EVENT"];

export default function PrimeChannelDashBoard({ homeLogoClick, onGoPostManage, latest, onOpenPost, onEditPost }) {
  const isMobile = useIsMobile();
  const isDarkMode = typeof window !== "undefined" && document.documentElement.getAttribute("data-theme") === "DARK";
  const router = useRouter();
  const pathname = usePathname();
  const segments = pathname.split("/");
  const channelId = segments[segments.length - 1];

  const [page, setPage] = useState(1);
  const { channelNoticeList, myHomeData, recentChannelPost, profileData } = useDashboardStore();

  const ALARMS_PER_PAGE = 1;
  const totalItems = channelNoticeList?.length ?? 0;
  const totalPage = Math.max(1, Math.ceil(totalItems / ALARMS_PER_PAGE));

  const currentAlarms = (channelNoticeList ?? []).slice((page - 1) * ALARMS_PER_PAGE, page * ALARMS_PER_PAGE);

  const handle = profileData.handle;

  const hasAlarms = totalItems > 0;
  const [alarmModalOpen, setAlarmModalOpen] = useState(false);
  const selectedAlarm = useMemo(() => (hasAlarms ? currentAlarms[0] : null), [hasAlarms, currentAlarms]);

  useEffect(() => {
    setPage(1);
  }, [totalItems]);

  useEffect(() => {
    if (page > totalPage) setPage(totalPage);
    if (page < 1 && totalItems > 0) setPage(1);
  }, [page, totalPage, totalItems]);

  const handleChannelHomeClick = () => {
    router.push(`/home/channel/${handle}`);
  };
  const handlePostWriteClick = () => {
    router.push(`/home/write`);
  };

  // devLog("info", "알람데이터", channelNoticeList);
  return (
    <Stack>
      <Stack
        direction={isMobile ? "column" : "row"}
        sx={{
          justifyContent: "space-between",
          mt: "18px",
          gap: isMobile ? "12px" : 0
        }}
      >
        {!isMobile && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end"
            }}
          >
            <Typography
              sx={theme => ({
                fontSize: "1.25rem",
                fontWeight: 700,
                lineHeight: "140%",
                color: theme.palette.etc.textBlack
              })}
            >
              알림
            </Typography>
          </Box>
        )}
        <Stack
          spacing={1}
          direction={"row"}
          sx={{
            height: isMobile ? "32px" : "40px",
            width: isMobile ? "100%" : "auto",
            justifyContent: isMobile ? "flex-end" : "flex-start"
          }}
        >
          <Button
            onClick={handleChannelHomeClick}
            sx={theme => ({
              bgcolor: theme.palette.gray.G12,
              width: isMobile ? "auto" : "100%",
              maxWidth: isMobile ? "none" : "120px",
              px: isMobile ? "10px" : "18.7px",
              height: isMobile ? "34px" : "100%",
              maxHeight: "40px"
            })}
          >
            <Typography
              sx={theme => ({
                color: isDarkMode ? "#fff" : theme.palette.etc.text8,
                ...theme.typography.buttonLabel,
                fontSize: isMobile ? "0.875rem" : "0.875rem"
              })}
            >
              채널 홈 가기
            </Typography>
          </Button>
          <Button
            onClick={handlePostWriteClick}
            sx={theme => ({
              bgcolor: theme.palette.brand.primary,
              p: isMobile ? "10px" : "12px",
              width: isMobile ? "auto" : "100%",
              minWidth: isMobile ? "auto" : "120px",
              height: isMobile ? "34px" : "100%",
              maxHeight: "40px"
            })}
          >
            <Typography
              sx={theme => ({
                color: "#fff",
                fontSize: isMobile ? "0.875rem" : "0.875rem",
                fontWeight: 500,
                lineHeight: "100%"
              })}
            >
              새 게시물 쓰기
            </Typography>
          </Button>
        </Stack>
        {isMobile && (
          <Typography
            sx={theme => ({
              fontSize: "1.25rem",
              fontWeight: 700,
              height: "28px",
              color: theme.palette.etc.textBlack
            })}
          >
            알림
          </Typography>
        )}
      </Stack>

      <Stack spacing={isMobile ? "20px" : "40px"} sx={{ mt: isMobile ? "10px" : "19px" }}>
        {/* 알림 카드 */}
        <Stack
          spacing="11px"
          sx={theme => ({
            border: `1px solid ${theme.palette.border.line3}`,
            borderRadius: "10px",
            width: "100%",
            p: isMobile ? 2 : 3
          })}
        >
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
            <Typography
              sx={theme => ({
                fontSize: isMobile ? "1rem" : "1.125rem",
                fontWeight: 500,
                lineHeight: "140%",
                color: theme.palette.etc.text1,
                flex: 1,
                pr: 1
              })}
            >
              {hasAlarms ? (currentAlarms[0]?.subject ?? "알림을 확인하세요.") : "표시할 알림이 없습니다."}
            </Typography>

            {hasAlarms && (
              <SlideAlarmPagination
                currentPage={page}
                totalPage={totalPage}
                onPrev={() => setPage(prev => Math.max(1, prev - 1))}
                onNext={() => setPage(prev => Math.min(totalPage, prev + 1))}
                align="left"
              />
            )}
          </Stack>

          <Stack spacing="20px">
            <Stack spacing="10px">
              {hasAlarms ? (
                currentAlarms.map(alarm => {
                  const textOnly = extractText(alarm.content);
                  return (
                    <Stack key={alarm.id} spacing="10px">
                      <Box
                        className="alarm-list-item"
                        sx={theme => ({
                          fontSize: isMobile ? "0.875rem" : "0.875rem",
                          fontWeight: 400,
                          lineHeight: "140%",
                          color: theme.palette.etc.text5
                        })}
                      >
                        {parse(textOnly)}
                      </Box>
                      <Box
                        sx={theme => ({
                          fontSize: isMobile ? "0.875rem" : "0.75rem",
                          fontWeight: 300,
                          lineHeight: "140%",
                          color: theme.palette.etc.text8
                        })}
                      >
                        {formatToKST(alarm.createAt)}
                      </Box>
                    </Stack>
                  );
                })
              ) : (
                <Typography
                  sx={theme => ({
                    color: theme.palette.etc.text8,
                    fontSize: isMobile ? "0.8125rem" : "0.875rem"
                  })}
                >
                  아직 받은 알림이 없습니다.
                </Typography>
              )}
            </Stack>

            {hasAlarms && (
              <CommonButton
                text="내용보기"
                textSx={theme => ({
                  ...theme.typography.variable.smMedium100,
                  color: isDarkMode ? "#fff" : theme.palette.etc.text8,
                  fontSize: isMobile ? "0.75rem" : "0.875rem"
                })}
                sx={theme => ({
                  bgcolor: theme.palette.gray.G12,
                  borderRadius: "6px",
                  width: "80px",
                  height: "30px"
                })}
                onClick={() => setAlarmModalOpen(true)}
              />
            )}
            <NoticeDetailModal
              open={alarmModalOpen}
              onClose={() => setAlarmModalOpen(false)}
              notice={selectedAlarm}
              noticeTypeMeta={NOTICE_TYPE_META}
            />
          </Stack>
        </Stack>

        {/* 채널 분석 */}
        <Stack spacing="20px">
          <Typography
            sx={theme => ({
              fontSize: isMobile ? "1.125rem" : "1.25rem",
              fontWeight: 700,
              lineHeight: "140%",
              color: theme.palette.etc.textBlack
            })}
          >
            채널 분석
          </Typography>
          <Stack direction={isMobile ? "column" : "row"} spacing={isMobile ? "10px" : "20px"}>
            <SubscriberCard
              label="채널 구독자 수"
              value={myHomeData?.mySubscribe ?? 0}
              tooltipText="목록에 있는 무료 및 유료 구독자 수입니다."
            />
            <SubscriberCard
              label="조회수(최근 30일)"
              value={myHomeData?.periodViews ?? 0}
              tooltipText="지난 30일 동안의 총 조회수입니다."
            />
            <SubscriberCard
              label="게시물 발행 비율(최근 30일)"
              value={`${myHomeData?.periodPublish ?? 0}%`}
              tooltipText="지난 30일 동안 게시물 평균 운영률입니다."
            />
          </Stack>
        </Stack>

        {/* 최신 게시물 */}
        <RecentVideoList latest={recentChannelPost} onOpenPost={onOpenPost} />

        {/* 게시물 리스트 */}
        <PostList onViewAll={onGoPostManage} onEditPost={onEditPost} />
      </Stack>
    </Stack>
  );
}
