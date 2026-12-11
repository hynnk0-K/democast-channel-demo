"use client";

import { useMemo, useState } from "react";

import { Box, Checkbox, Stack, Typography, useMediaQuery } from "@mui/material";

import { CommonButton, CommonSelect, CustomPagination } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useHomeStore from "@/store/homeStore";

import { formatKoreanDate } from "@/utils/date";

import theme from "../../../../theme/theme";

const REPORT_TYPE_FILTERS = [
  { value: "ALL", label: "전체" },
  { value: "SPAM", label: "스팸홍보/도배 메세지" },
  { value: "ADULT", label: "음란 메세지" },
  { value: "ILLEGAL", label: "불법정보 포함" },
  { value: "PROFANITY", label: "욕설/생명경시/차별적 표현" },
  { value: "PRIVACY", label: "개인정보 노출 메세지" },
  { value: "OFFENSIVE", label: "불쾌한 표현" },
  { value: "COPYRIGHT", label: "명예훼손 또는 저작권 침해" },
  { value: "OTHER", label: "기타" }
];

const RECENT_OPTIONS = ["최신순", "과거순"];
const PAGE_OPTIONS = ["선택", "10개 보기", "50개 보기", "100개 보기"];

export default function NotiReport({
  reports = [],
  pageMeta = {},
  loading = false,

  selectedReportType = "ALL",
  onChangeReportType = () => {},

  selectedRecent = "전체",
  onChangeRecent = () => {},

  currentPage = 1,
  rowsPerPage = 10,
  onChangePage = () => {},
  onChangeRowsPerPage = () => {},

  onReadAll = () => {},
  onClickReportDetail = () => {}
}) {
  const isMobile = useIsMobile();
  const { data: session } = useSession();
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [hasSelectedPageSize, setHasSelectedPageSize] = useState(false);

  const selectedReportTypeLabel = useMemo(() => {
    return REPORT_TYPE_FILTERS.find(t => t.value === selectedReportType)?.label ?? "전체";
  }, [selectedReportType]);

  const handleReportTypeChange = label => {
    const found = REPORT_TYPE_FILTERS.find(t => t.label === label);
    onChangeReportType(found?.value ?? "ALL");
  };

  const filteredReports = useMemo(() => {
    if (selectedReportType === "ALL") return reports;
    return reports.filter(r => r.reportType === selectedReportType);
  }, [reports, selectedReportType]);

  const handleRecentChange = val => onChangeRecent(val);

  const handlePageSizeChange = val => {
    if (val === "선택") return;

    const n = parseInt(val, 10);
    onChangeRowsPerPage(Number.isNaN(n) ? 10 : n);
    setSelectedIds(new Set());
    setHasSelectedPageSize(true);
  };

  const visibleIds = useMemo(() => reports.map(r => r.reportId), [reports]);

  const toggleOne = (id, checked) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const totalPages = pageMeta.totalPages || 1;

  return (
    <Stack sx={{ width: "100%", mt: "20px" }}>
      {/* 상단 필터 영역 */}
      <Stack
        direction="row"
        sx={{
          width: "100%",
          height: "40px",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1
        }}
      >
        {/* 왼쪽: 채널 / 최신순 */}
        <Stack direction="row" spacing="10px" alignItems="center">
          <CommonSelect
            label=""
            items={REPORT_TYPE_FILTERS.map(t => t.label)}
            value={selectedReportTypeLabel}
            defaultValue="전체"
            onChange={handleReportTypeChange}
            width={56}
            maxWidth={344}
            hasTitleItem
          />
          <CommonSelect
            label=""
            items={RECENT_OPTIONS}
            value={selectedRecent}
            defaultValue="전체"
            onChange={handleRecentChange}
            width={68}
            hasTitleItem={false}
          />
        </Stack>

        {/* 오른쪽: 선택 / 모두 읽음 */}
        <Stack direction="row" spacing="10px" alignItems="center">
          {!isMobile && (
            <CommonSelect
              label=""
              items={PAGE_OPTIONS}
              value={hasSelectedPageSize ? `${rowsPerPage}개 보기` : "선택"}
              defaultValue="10개 보기"
              onChange={handlePageSizeChange}
              width={58}
            />
          )}
          <CommonButton
            text="모두 읽음으로 처리"
            onClick={() => onReadAll()}
            disabled={selectedIds.size === 0}
            sx={theme => ({
              bgcolor: theme.palette.etc.text7,
              height: isMobile ? "24px" : "34px",
              px: "4px",
              borderRadius: isMobile ? "8px" : "auto"
            })}
            textSx={theme => ({
              ...theme.typography.variable.smMedium100,
              fontSize: isMobile ? "11px" : "0.875rem",
              color: theme.palette.background.default
            })}
            maxWreportIdth={isMobile ? 92 : 105}
            maxHeight={isMobile ? 24 : 30}
          />
        </Stack>
      </Stack>

      {/* 리스트 */}
      {loading ? (
        <Typography sx={{ fontSize: "0.875rem", color: "gray", mt: 2, textAlign: "center" }}>불러오는 중...</Typography>
      ) : reports.length > 0 ? (
        filteredReports.map(r => (
          <ReportRow
            key={r.reportId}
            data={r}
            checked={selectedIds.has(r.reportId)}
            onCheck={checked => toggleOne(r.reportId, checked)}
            onClickDetail={() => onClickReportDetail(r)}
          />
        ))
      ) : (
        <Box
          sx={theme => ({
            p: "20px 0",
            textAlign: "center",
            ...theme.typography.variable.defaultRegular160,
            ...(isMobile && { fontSize: "14px" })
          })}
        >
          신고 알림이 없습니다.
        </Box>
      )}

      {/* 페이지네이션 */}
      <Box display="flex" justifyContent="center" mt={2}>
        <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={p => {
            onChangePage(p);
            setSelectedIds(new Set());
          }}
          isMobile={isMobile}
        />
      </Box>
    </Stack>
  );
}

function ReportRow({ data, checked, onCheck, onClickDetail }) {
  const openPostModal = useHomeStore(s => s.openPostModal);

  const { reportId, postId, postTitle, reporterDisplayName, reportReason, reportContent, createAt, status, sentAt, readYn } =
    data;

  const nick = reporterDisplayName || "회원";
  const reason = reportReason || reportContent || "";
  const statusText = status || "운영자 검토중";

  const isMobile = useIsMobile();

  // 신고 시간
  const reportedAtRaw = createAt || sentAt;
  const reportedAt = createAt
    ? new Date(createAt).toLocaleString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      })
    : "-";

  const handleOpenPost = () => {
    if (postId) openPostModal(`/post/${postId}`, {}, reportId);
  };

  const isRead = String(readYn).toUpperCase() === "Y";

  const mainTextColor = isRead ? theme.palette.etc.text8 : theme.palette.text.primary;
  const linkColor = isRead ? theme.palette.etc.text8 : theme.palette.brand.pri;
  const linkDecoration = isRead ? "none" : "underline";

  return (
    <Stack
      direction="row"
      alignItems="flex-start"
      sx={theme => ({
        py: isMobile ? "10px" : 2,
        borderBottom: `1px solid ${theme.palette.border.line3}`,
        cursor: postId ? "pointer" : "default"
      })}
      onClick={handleOpenPost}
    >
      {/* 내용 */}
      <Stack spacing={isMobile ? 0 : 0.5} sx={{ flex: 1, minWidth: 0 }}>
        {/* 신고 접수 */}
        <Stack direction="row" spacing={1} alignItems="flex-start">
          <Typography sx={theme => ({ fontSize: isMobile ? "15px" : "0.875rem", lineHeight: 1.5, color: mainTextColor })}>
            •
          </Typography>
          <Typography
            sx={theme => ({
              fontSize: isMobile ? "15px" : "0.875rem",
              lineHeight: 1.5,
              wordBreak: "break-word",
              color: mainTextColor
            })}
          >
            [신고 접수] 회원님의 게시물이 신고되었습니다.
          </Typography>
        </Stack>

        {/* 신고자/내용/시간 */}
        <Typography
          sx={theme => ({
            fontSize: "13px",
            color: mainTextColor,
            pl: "18px",
            lineHeight: 1.6
          })}
        >
          신고자 : {nick}
        </Typography>
        {reason && (
          <Typography
            sx={themem => ({
              fontSize: "13px",
              color: mainTextColor,
              pl: "18px",
              lineHeight: 1.6
            })}
          >
            신고내용 : “{reason}”
          </Typography>
        )}
        <Typography
          sx={theme => ({
            fontSize: "13px",
            color: mainTextColor,
            pl: "18px",
            lineHeight: 1.6
          })}
        >
          신고시간 : {formatKoreanDate(createAt)}
        </Typography>

        {/* 신고 확인 / 상태 */}
        <Stack direction="row" spacing={2} sx={{ pl: "18px", pt: isMobile ? 0 : 0.5 }}>
          <Typography
            sx={theme => ({
              fontSize: "0.75rem",
              color: linkColor,
              cursor: "pointer",
              textDecoration: "underline",
              textDecorationThickness: "1px",
              textUnderlineOffset: 2
            })}
            onClick={e => {
              e.stopPropagation();
              // handleOpenPost();
              onClickDetail?.();
            }}
          >
            신고 확인
          </Typography>
          {/* <Typography
            sx={{
              fontSize: "0.8rem",
              color: "#9aa0a6"
            }}
          >
            처리 상태 : {statusText}
          </Typography> */}
        </Stack>
      </Stack>
    </Stack>
  );
}
