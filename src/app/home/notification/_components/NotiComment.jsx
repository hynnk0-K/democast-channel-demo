// app/home/notification/_components/NotiComment.tsx
"use client";

import { useMemo, useState } from "react";

import { Box, Checkbox, Stack, Typography } from "@mui/material";

import { CommonButton, CommonSelect, CustomPagination } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

import theme from "../../../../theme/theme";

// app/home/notification/_components/NotiComment.tsx

// app/home/notification/_components/NotiComment.tsx

const RECENT_OPTIONS = ["최신순", "과거순"];
const PAGE_OPTIONS = ["선택", "10개 보기", "50개 보기", "100개 보기"];

export default function NotiComment({
  notifications = [],
  pageMeta = {},
  loading = false,

  selectedChannelId = "all",
  onChangeChannelId = () => {},

  selectedRecent = "전체",
  onChangeRecent = () => {},

  currentPage = 1,
  rowsPerPage = 10,
  onChangePage = () => {},
  onChangeRowsPerPage = () => {},

  onReadAll = () => {}
}) {
  const isMobile = useIsMobile();
  const openPostModal = useHomeStore(s => s.openPostModal);

  const { data: session } = useSession();
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [hasSelectedPageSize, setHasSelectedPageSize] = useState(false);

  const channelOptions = useMemo(() => {
    const list = session?.user?.channelList ?? [];
    return ["전체", ...list.map(ch => ch.name)];
  }, [session?.user?.channelList]);

  const channelNameToIdMap = useMemo(() => {
    const list = session?.user?.channelList ?? [];
    const map = new Map();
    list.forEach(ch => map.set(ch.name, ch.channelId));
    return map;
  }, [session?.user?.channelList]);

  const selectedChannelLabel = useMemo(() => {
    if (selectedChannelId === "all") return "전체";
    const list = session?.user?.channelList ?? [];
    const ch = list.find(c => c.channelId === selectedChannelId);
    return ch?.name ?? "전체";
  }, [selectedChannelId, session?.user?.channelList]);

  const handleChannelChange = val => {
    if (val === "전체") return onChangeChannelId("all");
    const id = channelNameToIdMap.get(val);
    onChangeChannelId(id ?? "all");
  };

  const handleRecentChange = val => onChangeRecent(val);

  const handlePageSizeChange = val => {
    if (val === "선택") return;

    const n = parseInt(val, 10);
    onChangeRowsPerPage(Number.isNaN(n) ? 10 : n);
    setSelectedIds(new Set());
    setHasSelectedPageSize(true);
  };

  const visibleIds = useMemo(() => notifications.map(n => n.id), [notifications]);

  const toggleOne = (id, checked) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const totalPages = pageMeta.totalPages || 1;

  const handleOpenComment = async (notifyId, postId) => {
    if (!postId) return;

    try {
      await api.patch(`/notification/read/${notifyId}`);

      openPostModal(`/post/${postId}`, {}, notifyId);
    } catch (e) {
      console.error("댓글 알림 열기 실패:", e);
    }
  };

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
            items={channelOptions}
            value={selectedChannelLabel}
            defaultValue="전체"
            onChange={handleChannelChange}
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
      ) : notifications.length > 0 ? (
        notifications.map(n => (
          <RowItem
            key={n.id}
            data={n}
            checked={selectedIds.has(n.id)}
            onCheck={checked => toggleOne(n.id, checked)}
            onOpen={() => handleOpenComment(n.id, n.postId)}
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
          댓글 알림이 없습니다.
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

function RowItem({ data, checked, onCheck, onOpen }) {
  const openPostModal = useHomeStore(s => s.openPostModal);
  const isMobile = useIsMobile();
  const { id, sentAt, content, postTitle, postId, readYn } = data;

  const isRead = String(readYn).toUpperCase() === "Y";
  const mainColor = isRead ? theme.palette.etc.text8 : theme.palette.text.primary;

  const dateStr = sentAt
    ? new Date(sentAt).toLocaleString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      })
    : "-";

  const handleOpen = async () => {
    if (!postId) {
      useSnackbarStore.getState().showSnackbar("게시물이 없습니다.", "error");
      return;
    }

    try {
      await api.patch(`/notification/read/${id}`);
    } catch (e) {}

    openPostModal(`/post/${postId}`, {}, id);
  };

  return (
    <Stack
      direction="row"
      alignItems="flex-start"
      sx={{
        py: isMobile ? "10px" : 2,
        borderBottom: "1px solid hsla(0,0%,0%,0.06)",
        cursor: postId ? "pointer" : "default"
      }}
      onClick={handleOpen}
    >
      <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
        {/* • [필명]님이 댓글을 남겼습니다. */}
        <Stack direction="row" spacing={1} alignItems="flex-start">
          <Typography sx={{ fontSize: isMobile ? "15px" : "0.875rem", lineHeight: 1.4 }}>•</Typography>
          <Typography
            sx={theme => ({
              fontSize: isMobile ? "15px" : "0.875rem",
              color: mainColor,
              lineHeight: 1.4,
              wordBreak: "break-word"
            })}
          >
            {content}
          </Typography>
        </Stack>

        {/* 게시물 제목 */}
        {postTitle && (
          <Typography
            sx={theme => ({
              fontSize: isMobile ? "13px" : "0.875rem",
              fontWeight: 600,
              color: mainColor,
              textDecoration: "underline",
              pl: "18px",
              lineHeight: 1.4
            })}
          >
            {postTitle}
          </Typography>
        )}

        {/* 날짜 */}
        <Typography
          sx={{
            fontSize: isMobile ? "12px" : "0.75rem",
            color: "#9aa0a6",
            pl: "18px",
            lineHeight: 1.3
          }}
        >
          {dateStr}
        </Typography>
      </Stack>
    </Stack>
  );
}
