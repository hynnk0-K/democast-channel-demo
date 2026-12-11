"use client";

import { useEffect, useMemo, useState } from "react";

import Image from "next/image";

import { Avatar, Box, Button, Checkbox, Stack, Typography, useTheme } from "@mui/material";
import SvgIcon from "@mui/material/SvgIcon";

import { CommonButton, CustomPagination } from "@/components/common";

import { CustomSelect } from "@/app/home/dashboard/_components";
import useIsMobile from "@/hooks/useIsMobile";

import useDashboardStore from "@/store/dashboardStore";
import useHomeStore from "@/store/homeStore";

import { timeAgo } from "@/utils/date";

function ThinBoxOutlineIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2"
        ry="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
    </SvgIcon>
  );
}

function ThinBoxCheckedIcon({ theme, ...props }) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      {/* 박스: 바탕 + 테두리 */}
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2"
        ry="2"
        fill={theme.palette.brand.primary}   
        stroke={theme.palette.brand.primary} 
        strokeWidth="1"
      />

      {/* 체크 표시: 흰색 */}
      <path
        d="M7.5 12.5l3 3 6-6"
        fill="none"
        stroke={theme.palette.etc.textWhite}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}



function ThinBoxIndeterminateIcon({ theme, ...props }) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2"
        ry="2"
        fill={theme.palette.brand.primary} 
        stroke={theme.palette.brand.primary}
        strokeWidth="1"
      />
      <path
        d="M8 12h8"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </SvgIcon>
  );
}



const PAGE_OPTIONS = ["선택", "10개 보기", "50개 보기", "100개 보기"];

export default function ManageComment({ onDeleteSelected = () => {}, onPageChange = () => {} }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const { channelComments = [], commentPageMeta = {}, fetchComments } = useDashboardStore();

  const [rowsPerPage, setRowsPerPage] = useState(commentPageMeta.size || 10);
  const [pageSizeLabel, setPageSizeLabel] = useState("선택");
  const [currentPage, setCurrentPage] = useState((commentPageMeta.page || 0) + 1);
  const [selectedIds, setSelectedIds] = useState(new Set());

  const totalPages = commentPageMeta.totalPages || 1;

  const handlePageChange = newPage => {
    setCurrentPage(newPage);
    onPageChange(newPage, rowsPerPage);
    setSelectedIds(new Set());
  };

  useEffect(() => {
    fetchComments({ page: currentPage - 1, size: rowsPerPage });
    setSelectedIds(new Set());
  }, [currentPage, rowsPerPage, fetchComments]);

  useEffect(() => {
    setCurrentPage((commentPageMeta.page || 0) + 1);
    setRowsPerPage(commentPageMeta.size || 10);
    setSelectedIds(new Set());
  }, [commentPageMeta.page, commentPageMeta.size]);

  const handlePageSizeChange = val => {
    const n = parseInt(val, 10);
    const nextSize = Number.isNaN(n) ? 10 : n;
    setRowsPerPage(nextSize);
    setCurrentPage(1);
  };

  const visibleIds = useMemo(() => channelComments.map(c => c.commentId), [channelComments]);
  const allSelected = visibleIds.length > 0 && visibleIds.every(id => selectedIds.has(id));
  const someSelected = visibleIds.some(id => selectedIds.has(id)) && !allSelected;

  const toggleAllVisible = checked => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (checked) visibleIds.forEach(id => next.add(id));
      else visibleIds.forEach(id => next.delete(id));
      return next;
    });
  };

  const toggleOne = (id, checked) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <Stack gap={isMobile ? "8px" : "10px"} sx={{ width: "100%", mt: isMobile ? "30px" : "20px" }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography sx={theme => ({ ...theme.typography.variable.xlBold140, color: theme.palette.etc.textBlack })}>
          댓글 관리
        </Typography>
      </Stack>

      <Stack
        direction="row"
        spacing="10px"
        mt={isMobile ? "12px" : "0"}
        sx={{ width: "100%", justifyContent: "flex-end", alignItems: "center", mb: 1 }}
      >
        {!isMobile && (
          <CustomSelect
            label=""
            items={PAGE_OPTIONS}
            value={pageSizeLabel}
            // value={`${rowsPerPage}개 보기`}
            defaultValue="선택"
            onChange={val => {
              if (val === "선택") return;

              setPageSizeLabel(val);

              const n = parseInt(val, 10);
              handlePageSizeChange(n);
            }}
            // onChange={handlePageSizeChange}
            width={100}
          />
        )}
        <CommonButton
          text="삭제"
          onClick={() => onDeleteSelected?.(Array.from(selectedIds))}
          disabled={selectedIds.size === 0}
          sx={theme => ({ bgcolor: theme.palette.etc.text7, height: "34px" })}
          textSx={{
            // color: theme.palette.etc.textWhite,
            color: "#fff",
            fontSize: "0.75rem",
            fontWeight: 400,
            lineHeight: "150%"
          }}
          maxWidth={isMobile ? 45 : 51}
          maxHeight={isMobile ? 34 : 32}
        />
      </Stack>

      {channelComments.length === 0 ? (
        <Box
          sx={theme => ({
            p: "20px 0",
            textAlign: "center",
            ...theme.typography.variable.defaultRegular160,
            ...(isMobile && { fontSize: "14px" })
          })}
        >
          댓글이 없습니다.
        </Box>
      ) : (
        <Box
          sx={{
            width: "100%",
            overflowX: isMobile ? "auto" : "visible",
            "&::-webkit-scrollbar": {
              display: "none",
              height: 0
            },
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          }}
        >
          <Box sx={{ minWidth: isMobile ? "600px" : "auto" }}>
            {channelComments.map((c, idx) => (
              <RowItem
                key={c.commentId}
                data={c}
                checked={selectedIds.has(c.commentId)}
                onCheck={checked => toggleOne(c.commentId, checked)}
                isFirst={idx === 0}
              />
            ))}
          </Box>
        </Box>
      )}
      <Box display="flex" justifyContent="center" mt={2}>
        <CustomPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} isMobile={isMobile} />
      </Box>
    </Stack>
  );
}

function RowItem({ data, checked, onCheck, isFirst }) {
  const theme = useTheme();
  const openPostModal = useHomeStore(s => s.openPostModal);

  const {
    comment,
    commentId,
    createDisplayName,
    createImagePath,
    createId,
    createAt,
    postTitle,
    postFilePath,
    postId,
    replyCount
  } = data;

  const dateStr = timeAgo(createAt);

  const isDarkMode = typeof window !== "undefined" && document.documentElement.getAttribute("data-theme") === "DARK";

  const typeIcon = isDarkMode ? "/icon-dashboard-text-white.svg" : "/icon-dashboard-text-black.svg";

  const handleOpen = () => {
    openPostModal(`/post/${postId}`, {}, commentId);
  };

  const getProfileImage = () => {
    if (!createImagePath) return "/icon-profile.svg";

    if (createImagePath.startsWith("http")) {
      return createImagePath;
    }

    return `${process.env.NEXT_PUBLIC_API_URL}${createImagePath}`;
  };

  const profileImage = getProfileImage();

  return (
    <Stack
      direction="row"
      alignItems="flex-start"
      sx={theme => ({
        py: 1.5,
        borderBottom: `1px solid ${theme.palette.border.line3}`,
        borderTop: isFirst ? `1px solid ${theme.palette.border.line3}` : "none",
        "&:hover": { bgcolor: theme.palette.gray.G20 }
      })}
      onClick={handleOpen}
    >
      <Box onClick={e => e.stopPropagation()} sx={{ width: 48, display: "flex", justifyContent: "center" }}>
        <Checkbox
          checked={checked}
          onChange={e => onCheck?.(e.target.checked)}
          icon={<ThinBoxOutlineIcon />}
          checkedIcon={<ThinBoxCheckedIcon theme={theme} />}         
          indeterminateIcon={<ThinBoxIndeterminateIcon theme={theme} />}
          sx={{
            p: 0,
            color: theme.palette.gray.G40,
          }}
        />
      </Box>

      <Stack sx={{ flex: 1 }} spacing={0.5}>
        <Stack direction="row" spacing={1} alignItems="flex-start">
          <Box>
            {/* 적용된 아바타 */}
            <Avatar src={profileImage} alt="avatar" sx={{ width: 40, height: 40 }} />
          </Box>

          <Stack>
            <Stack direction="row" gap={1} alignItems={"center"}>
              <Typography sx={theme => ({ ...theme.typography.variable.smBold150, color: theme.palette.etc.text5 })}>
                {createDisplayName || "익명"}
              </Typography>
              <Typography sx={theme => ({ ...theme.typography.variable.smRegular150, color: theme.palette.etc.text8 })}>
                {dateStr}
              </Typography>
            </Stack>

            <Typography
              sx={theme => ({
                ...theme.typography.variable.smRegular150,
                fontSize: "0.875rem",
                color: theme.palette.etc.text6,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden"
              })}
            >
              {comment}
            </Typography>

            <Box mt={1} px={1} py={0.5} maxWidth={70} sx={theme => ({ bgcolor: theme.palette.gray.G18, borderRadius: "40px" })}>
              <Typography
                textAlign={"center"}
                sx={theme => ({ fontSize: "0.75rem", color: theme.palette.etc.text9, textDecoration: "underline" })}
              >
                답글 {replyCount ?? 0}개
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Stack>

      <Stack direction="row" spacing={1} sx={{ alignItems: "center", minWidth: 260, maxWidth: 320 }}>
        <Box
          sx={theme => ({
            width: 121,
            height: 70,
            borderRadius: "6px",
            overflow: "hidden",
            bgcolor: theme.palette.gray.G12,
            flexShrink: 0
          })}
        >
          {postFilePath ? (
            <Image src={postFilePath} alt="thumb" width={121} height={70} style={{ objectFit: "cover" }} />
          ) : (
            <Image
              src={typeIcon}
              alt="thumb"
              width={24}
              height={24}
              style={{ objectFit: "contain", margin: "24px auto", display: "block" }}
            />
          )}
        </Box>

        <Typography
          width={"154px"}
          height={"100%"}
          sx={theme => ({
            ...theme.typography.variable.smRegular140,
            color: theme.palette.etc.text6,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis"
          })}
        >
          {postTitle}
        </Typography>
      </Stack>
    </Stack>
  );
}
