"use client";

import { useMemo, useState } from "react";

import { Box, Checkbox, Stack, Typography } from "@mui/material";

import { CommonButton, CommonSelect, CustomPagination } from "@/components/common";

// 추가

import useIsMobile from "@/hooks/useIsMobile";
import parse from "html-react-parser";

import theme from "../../../../theme/theme";

const NOTICE_TYPE_OPTIONS = [
  { value: "ALL", label: "전체" },
  { value: "NOTICE", label: "공지" },
  { value: "EVENT", label: "이벤트/프로모션" }
];

const RECENT_OPTIONS = ["전체", "최신순", "과거순"];
const PAGE_OPTIONS = ["선택", "10개 보기", "50개 보기", "100개 보기"];

// HTML에서 텍스트만 추출하는 함수
const extractTextFromHtml = html => {
  if (!html) return "";
  // HTML 태그 제거하고 텍스트만 추출
  return html.replace(/<[^>]*>/g, "").trim();
};

export default function ImportantNotice({
  notices = [],
  pageMeta = {},
  loading = false,

  selectedNoticeType = "ALL",
  onChangeNoticeType = () => {},

  selectedRecent = "최신순",
  onChangeRecent = () => {},

  currentPage = 1,
  rowsPerPage = 10,
  onChangePage = () => {},
  onChangeRowsPerPage = () => {},

  onReadAll = () => {},
  onClickNoticeDetail = () => {}
}) {
  const isMobile = useIsMobile();
  const [hasSelectedPageSize, setHasSelectedPageSize] = useState(false);

  const selectedNoticeTypeLabel = useMemo(
    () => NOTICE_TYPE_OPTIONS.find(o => o.value === selectedNoticeType)?.label ?? "전체",
    [selectedNoticeType]
  );

  const handleNoticeTypeChange = label => {
    const found = NOTICE_TYPE_OPTIONS.find(o => o.label === label);
    onChangeNoticeType(found?.value ?? "ALL");
  };

  const handleRecentChange = val => onChangeRecent(val);

  const handlePageSizeChange = val => {
    if (val === "선택") return;

    const n = parseInt(val, 10);
    onChangeRowsPerPage(Number.isNaN(n) ? 10 : n);
    setHasSelectedPageSize(true);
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
        <Stack direction="row" spacing="10px" alignItems="center">
          {/* 공지 타입: 전체 / 공지 / 이벤트 */}
          <CommonSelect
            label=""
            items={NOTICE_TYPE_OPTIONS.map(t => t.label)}
            value={selectedNoticeTypeLabel}
            defaultValue="전체"
            onChange={handleNoticeTypeChange}
            width={56}
            maxWidth={344}
            hasTitleItem
          />
          {/* 최신순 / 과거순 */}
          <CommonSelect
            label=""
            items={RECENT_OPTIONS}
            value={selectedRecent}
            defaultValue="최신순"
            onChange={handleRecentChange}
            width={68}
            hasTitleItem={false}
          />
        </Stack>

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
            disabled={notices.length === 0}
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
        <Stack
          direction="row"
          alignItems="flex-start"
          sx={{
            py: 2,
            borderBottom: "1px solid hsla(0,0%,0%,0.06)",
            cursor: "pointer"
          }}
        >
          <Typography sx={{ fontSize: "0.875rem", color: "gray", mt: 2, textAlign: "center", width: "100%" }}>
            불러오는 중...
          </Typography>
        </Stack>
      ) : notices.length > 0 ? (
        notices.map(n => <NoticeRow key={n.noticeId} data={n} onClickDetail={() => onClickNoticeDetail(n)} />)
      ) : (
        <Box
          sx={theme => ({
            p: "20px 0",
            textAlign: "center",
            ...theme.typography.variable.defaultRegular160,
            ...(isMobile && { fontSize: "14px" })
          })}
        >
          중요알림이 없습니다.
        </Box>
      )}

      {/* 페이지네이션 */}
      <Box display="flex" justifyContent="center" mt={2}>
        <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={p => onChangePage(p)}
          isMobile={isMobile}
        />
      </Box>
    </Stack>
  );
}

/** 한 줄 공지 */
function NoticeRow({ data, onClickDetail }) {
  const { noticeId, subject, content, readYn, createAt } = data;
  const isMobile = useIsMobile();
  const isRead = String(readYn).toUpperCase() === "Y";

  const mainColor = isRead ? theme.palette.etc.text8 : theme.palette.etc.textBlack;

  // HTML에서 텍스트만 추출
  const contentText = extractTextFromHtml(content);

  const dateStr = createAt
    ? new Date(createAt).toLocaleString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      })
    : "";

  return (
    <Stack
      direction="row"
      alignItems="flex-start"
      sx={{
        py: isMobile ? "10px" : 2,
        borderBottom: "1px solid hsla(0,0%,0%,0.06)",
        cursor: "pointer"
      }}
      onClick={onClickDetail}
    >
      <Stack spacing={isMobile ? 0 : 0.5} sx={{ flex: 1, minWidth: 0 }}>
        {/* 제목 줄 */}
        <Stack direction="row" spacing={1} alignItems="flex-start">
          <Typography sx={{ fontSize: isMobile ? "15px" : "0.875rem", lineHeight: 1.5, color: mainColor }}>•</Typography>
          <Typography
            sx={{
              fontSize: isMobile ? "15px" : "0.875rem",
              color: mainColor,
              lineHeight: 1.5,
              wordBreak: "break-word"
            }}
          >
            {subject || contentText || "제목 없음"}
          </Typography>
        </Stack>

        {/* 내용 일부 (텍스트만 표시) */}
        {contentText && subject && (
          <Typography
            sx={{
              fontSize: "13px",
              color: mainColor,
              pl: "18px",
              lineHeight: 1.6,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden"
            }}
          >
            {contentText}
          </Typography>
        )}

        {/* 날짜 */}
        {dateStr && (
          <Typography
            sx={{
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc.text8,
              pl: "18px",
              lineHeight: 1.6,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden"
            }}
          >
            {dateStr}
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}
