"use client";

import Image from "next/image";
import { useEffect } from "react";

import { Box, Stack, useTheme } from "@mui/material";

import { NoticeDetailModal, CommonTabs } from "@/components/common";
import { NotiComment, NotiLike, NotiReport, ImportantNotice } from "@/app/home/notification/_components";

import useNotificationStore from "@/store/notificationStore";
import useHomeStore from "@/store/homeStore";
import useIsMobile from "@/hooks/useIsMobile";

// 썸네일 생성 헬퍼 함수
const createThumbnailElement = (postDetail) => {
  if (!postDetail) {
    return (
      <Box
        sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          src="/icon-dashboard-text-black.svg"
          alt="fallback"
          width={32}
          height={32}
        />
      </Box>
    );
  }

  const html = postDetail?.article || "";

  let extracted =
    html.match(/<img[^>]*\ssrc\s*=\s*["']([^"']+)["']/i)?.[1] ||
    html.match(/<img[^>]*\ssrc\s*=\s*([^>\s]+)/i)?.[1] ||
    null;

  if (extracted?.startsWith("//")) extracted = `https:${extracted}`;

  if (extracted?.startsWith("/")) {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    extracted = origin ? `${origin}${extracted}` : extracted;
  }

  const isDarkMode =
    typeof window !== "undefined" &&
    document.documentElement.getAttribute("data-theme") === "DARK";

  const isVideo = postDetail?.type === "video" || postDetail?.mediaYn === "Y";

  const fallback = isVideo
    ? isDarkMode
      ? "/icon-dashboard-video-white.svg"
      : "/icon-dashboard-video-black.svg"
    : isDarkMode
    ? "/icon-dashboard-text-white.svg"
    : "/icon-dashboard-text-black.svg";

  if (extracted) {
    return (
      <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
        <Image
          src={extracted}
          alt="thumbnail"
          fill
          sizes="(max-width: 600px) 100vw, 400px"
          style={{ objectFit: "cover" }}
        />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        src={fallback}
        alt="fallback"
        width={32}
        height={32}
        style={{ objectFit: "contain" }}
      />
    </Box>
  );
};

export default function NotificationPage() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const isPostModalState = useHomeStore((s) => s.isPostModalState);

  const tabItems = [
    { title: "좋아요" },
    { title: "댓글" },
    { title: "신고" },
    { title: "중요알림" },
  ];

  // Store에서 상태와 액션들 가져오기
  const {
    selectedTab,
    setSelectedTab,
    // 좋아요
    likeNotis,
    likePageMeta,
    likeLoading,
    likeChannelId,
    setLikeChannelId,
    likeRecent,
    setLikeRecent,
    likePage,
    setLikePage,
    likeRowsPerPage,
    setLikeRowsPerPage,
    fetchLikeNotifications,
    handleReadAllLike,
    // 댓글
    commentNotis,
    commentPageMeta,
    commentLoading,
    commentChannelId,
    setCommentChannelId,
    commentRecent,
    setCommentRecent,
    commentPage,
    setCommentPage,
    commentRowsPerPage,
    setCommentRowsPerPage,
    fetchCommentNotifications,
    handleReadAllComment,
    // 신고
    reportList,
    reportPageMeta,
    reportLoading,
    reportType,
    setReportType,
    reportRecent,
    setReportRecent,
    reportPage,
    setReportPage,
    reportRowsPerPage,
    setReportRowsPerPage,
    reportDetailOpen,
    setReportDetailOpen,
    selectedReportNotice,
    fetchReports,
    handleReadAllReport,
    openReportDetail,
    // 중요 공지
    importantList,
    importantPageMeta,
    importantLoading,
    importantType,
    setImportantType,
    importantRecent,
    setImportantRecent,
    importantPage,
    setImportantPage,
    importantRowsPerPage,
    setImportantRowsPerPage,
    noticeDetailOpen,
    setNoticeDetailOpen,
    noticeDetail,
    fetchImportantNotices,
    handleImportantReadAll,
    openImportantDetail,
  } = useNotificationStore();

  const handleChange = (_, newValue) => setSelectedTab(newValue);

  // 신고 상세 열기 핸들러 (썸네일 생성 함수 전달)
  const handleOpenReportDetail = (reportItem) => {
    openReportDetail(reportItem, createThumbnailElement);
  };

  // 좋아요 탭 데이터 fetch
  useEffect(() => {
    if (selectedTab === 0) {
      fetchLikeNotifications();
    }
  }, [selectedTab, likePage, likeRowsPerPage, likeRecent, likeChannelId, fetchLikeNotifications]);

  useEffect(() => {
    if (!isPostModalState && selectedTab === 0) {
      fetchLikeNotifications();
    }
  }, [isPostModalState, selectedTab, fetchLikeNotifications]);

  // 댓글 탭 데이터 fetch
  useEffect(() => {
    if (selectedTab === 1) {
      fetchCommentNotifications();
    }
  }, [selectedTab, commentPage, commentRowsPerPage, commentRecent, commentChannelId, fetchCommentNotifications]);

  useEffect(() => {
    if (!isPostModalState && selectedTab === 1) {
      fetchCommentNotifications();
    }
  }, [isPostModalState, selectedTab, fetchCommentNotifications]);

  // 신고 탭 데이터 fetch
  useEffect(() => {
    if (selectedTab === 2) {
      fetchReports();
    }
  }, [selectedTab, reportPage, reportRowsPerPage, reportRecent, reportType, fetchReports]);

  // 중요 공지 탭 데이터 fetch
  useEffect(() => {
    if (selectedTab === 3) {
      fetchImportantNotices();
    }
  }, [selectedTab, importantPage, importantRowsPerPage, importantRecent, importantType, fetchImportantNotices]);

  return (
    <Stack
      sx={{
        alignItems: "center",
        width: "100%",
        p: isMobile ? "0" : "40px 0",
        height: "calc(100vh - 70px)",
        scrollbarGutter: "stable",
      }}
    >
      <Stack sx={{ maxWidth: "720px", width: "100%", flexGrow: 1 }}>
        <Box sx={{ width: "100%", overflowX: "auto", borderBottom: theme.presets.createBorder() }}>
          <CommonTabs
            tabItems={tabItems}
            selectedTab={selectedTab}
            onChange={handleChange}
            labelSx={(theme) => ({ fontSize: isMobile ? "15px" : "0.875rem" })}
            width={isMobile ? "3.75rem" : "auto"}
            forceFullWidth
          />
        </Box>

        {selectedTab === 0 && (
          <NotiLike
            notifications={likeNotis}
            pageMeta={likePageMeta}
            loading={likeLoading}
            selectedChannelId={likeChannelId}
            onChangeChannelId={setLikeChannelId}
            selectedRecent={likeRecent}
            onChangeRecent={setLikeRecent}
            currentPage={likePage}
            rowsPerPage={likeRowsPerPage}
            onChangePage={setLikePage}
            onChangeRowsPerPage={setLikeRowsPerPage}
            onReadAll={handleReadAllLike}
          />
        )}

        {selectedTab === 1 && (
          <NotiComment
            notifications={commentNotis}
            pageMeta={commentPageMeta}
            loading={commentLoading}
            selectedChannelId={commentChannelId}
            onChangeChannelId={setCommentChannelId}
            selectedRecent={commentRecent}
            onChangeRecent={setCommentRecent}
            currentPage={commentPage}
            rowsPerPage={commentRowsPerPage}
            onChangePage={setCommentPage}
            onChangeRowsPerPage={setCommentRowsPerPage}
            onReadAll={handleReadAllComment}
          />
        )}

        {selectedTab === 2 && (
          <NotiReport
            reports={reportList}
            pageMeta={reportPageMeta}
            loading={reportLoading}
            selectedReportType={reportType}
            onChangeReportType={setReportType}
            selectedRecent={reportRecent}
            onChangeRecent={setReportRecent}
            currentPage={reportPage}
            rowsPerPage={reportRowsPerPage}
            onChangePage={setReportPage}
            onChangeRowsPerPage={setReportRowsPerPage}
            onReadAll={handleReadAllReport}
            onClickReportDetail={handleOpenReportDetail}
          />
        )}
        <NoticeDetailModal
          open={reportDetailOpen}
          onClose={() => setReportDetailOpen(false)}
          notice={selectedReportNotice}
        />

        {selectedTab === 3 && (
          <ImportantNotice
            notices={importantList}
            pageMeta={importantPageMeta}
            loading={importantLoading}
            selectedNoticeType={importantType}
            onChangeNoticeType={setImportantType}
            selectedRecent={importantRecent}
            onChangeRecent={setImportantRecent}
            currentPage={importantPage}
            rowsPerPage={importantRowsPerPage}
            onChangePage={setImportantPage}
            onChangeRowsPerPage={setImportantRowsPerPage}
            onReadAll={handleImportantReadAll}
            onClickNoticeDetail={openImportantDetail}
          />
        )}

        <NoticeDetailModal
          open={noticeDetailOpen}
          onClose={() => setNoticeDetailOpen(false)}
          notice={noticeDetail}
        />
      </Stack>
    </Stack>
  );
}