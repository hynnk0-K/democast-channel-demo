"use client";

import { useEffect, useMemo, useState } from "react";

import { Box, Button, Checkbox, Stack, Typography, useTheme } from "@mui/material";
import SvgIcon from "@mui/material/SvgIcon";

import { CommonButton, CustomPagination } from "@/components/common";

import { CustomSelect, PostItem, PushHistoryItem, WriteModal } from "@/app/home/dashboard/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { formatDate } from "date-fns";

import useDashboardStore from "@/store/dashboardStore";

function ThinBoxOutlineIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <rect x="5" y="5" width="14" height="14" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1" />
    </SvgIcon>
  );
}

function ThinBoxCheckedIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <rect x="5" y="5" width="14" height="14" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1" />
      <path
        d="M7.5 12.5l3 3 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

function ThinBoxIndeterminateIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <rect x="5" y="5" width="14" height="14" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M8 12h8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </SvgIcon>
  );
}

const TYPE_OPTIONS = ["전체", "텍스트", "동영상"];
const MEMBERSHIP_OPTIONS = ["열람권한", "무료", "회원", "비회원"];
const PAGE_OPTIONS = ["선택", "10개 보기", "50개 보기", "100개 보기"];

const GRID_TEMPLATE_POSTS = "40px 370px 100px 70px 70px 100px 50px 50px 50px";
const GRID_MOBILE_TEMPLATE_POSTS = "40px 1fr";
const GRID_TEMPLATE_PUSH = "60px 1fr 180px 80px 100px";
const GRID_MOBILE_TEMPLATE_PUSH = "60px 400px 180px 80px 100px";

export default function PostManageTable({
  // posts
  serverPosts = [],
  totalPages = 1,
  page,
  rowsPerPage,
  typeFilter,
  membershipFilter,

  onPageChange,
  onPageSizeChange,
  onTypeFilterChange,
  onMembershipFilterChange,

  onDeleteSelected,
  onSendPushSelected,

  pushHistories = [],
  pushTotalPages,
  pushPage,
  pushSize,
  pushTotalEl,
  pushRemain,
  onPushPageChange,
  onEditPost,
  handlePushPageSizeChange
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const [tab, setTab] = useState("posts"); // "posts" | "push"

  const [localPage, setLocalPage] = useState(1);
  const [localRowsPerPage, setLocalRowsPerPage] = useState(10);
  const [localTypeFilter, setLocalTypeFilter] = useState("전체");
  const [localMembershipFilter, setLocalMembershipFilter] = useState("열람권한");
  const mapMembershipTypeToLabel = value => {
    switch (value) {
      case "FREE_MEMBER":
        return "무료";
      case "MEMBER":
        return "회원";
      case "NON_MEMBER":
        return "비회원";
      default:
        return "-";
    }
  };

  const currentPage = page ?? localPage;
  const currentRowsPerPage = rowsPerPage ?? localRowsPerPage;
  const [pageSizeLabel, setPageSizeLabel] = useState("선택");
  const [pushPageSizeLabel, setPushPageSizeLabel] = useState("선택");
  const currentTypeFilter = typeFilter ?? localTypeFilter;
  const currentMembershipFilter = membershipFilter ?? localMembershipFilter;

  const [selectedIds, setSelectedIds] = useState(new Set());

  const [editPostId, setEditPostId] = useState(null);

  const posts = serverPosts;

  const visibleIds = useMemo(() => posts.map(p => p.postId), [posts]);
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

  const toggleSelectOne = (postId, checked) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (checked) next.add(postId);
      else next.delete(postId);
      return next;
    });
  };

  const handlePageSizeChange = val => {
    const n = parseInt(String(val), 10);
    const size = Number.isNaN(n) ? 10 : n;
    onPageSizeChange?.(size);
    if (!onPageSizeChange) {
      setLocalRowsPerPage(size);
      setLocalPage(1);
    }
    setSelectedIds(new Set());
  };

  const handleTypeFilterChange = val => {
    onTypeFilterChange?.(val);
    if (!onTypeFilterChange) {
      setLocalTypeFilter(val);
      setLocalPage(1);
    }
    setSelectedIds(new Set());
  };

  const handleMembershipFilterChange = val => {
    onMembershipFilterChange?.(val);
    if (!onMembershipFilterChange) {
      setLocalMembershipFilter(val);
      setLocalPage(1);
    }
    setSelectedIds(new Set());
  };

  const currentPushPage = pushPage ?? 1;
  const currentPushTotalPages = pushTotalPages ?? 1;

  const handlePageChange = p => {
    onPageChange?.(p);
    if (!onPageChange) setLocalPage(p);
    setSelectedIds(new Set());
  };

  const handlePushPageChange = p => {
    onPushPageChange?.(p);
  };

  const fetchPost = useDashboardStore.getState().fetchDashboard;

  const formatPushDate = dateString => {
    if (!dateString) return "-";
    const d = new Date(dateString);

    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mi = String(d.getMinutes()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
  };

  return (
    <Stack sx={{ width: "100%", mt: isMobile ? "30px" : "20px" }}>
      {/* 탭 헤더 */}
      <Stack direction="row" gap={isMobile ? "8px" : "10px"} alignItems="center">
        <Button onClick={() => setTab("posts")} sx={{ minWidth: "auto", p: 0 }}>
          <Typography
            sx={theme => ({
              font: tab === "posts" ? theme.typography.variable.xlBold140 : theme.typography.variable.xlRegular120,
              color: tab === "posts" ? theme.palette.etc.textBlack : theme.palette.gray.G35
            })}
          >
            게시물 관리
          </Typography>
        </Button>

        <Stack sx={theme => ({ color: theme.palette.gray.G35 })}>|</Stack>

        <Button onClick={() => setTab("push")} sx={{ minWidth: "auto", p: 0 }}>
          <Typography
            sx={theme => ({
              font: tab === "push" ? theme.typography.variable.xlBold140 : theme.typography.variable.xlRegular120,
              color: tab === "push" ? theme.palette.etc.textBlack : theme.palette.gray.G35
            })}
          >
            푸시알림 발송내역
          </Typography>
        </Button>
      </Stack>

      {tab === "posts" && (
        <>
          {/* 상단 컨트롤 */}
          <Stack
            direction={isMobile ? "column" : "row"}
            spacing={isMobile ? "8px" : "10px"}
            sx={{
              width: "100%",
              justifyContent: isMobile ? "flex-start" : "flex-end",
              alignItems: isMobile ? "stretch" : "center",
              mt: isMobile ? "20px" : 0
            }}
          >
            {/* 모바일: 푸시알림 남은 수량 상단 */}
            {isMobile && (
              <Stack direction="row" alignItems="center" justifyContent={"space-between"}>
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={theme => ({
                    ...theme.typography.variable.xsRegular140,
                    color: theme.palette.etc.text7
                  })}
                >
                  <Typography
                    sx={theme => ({
                      ...theme.typography.variable.xsRegular140,
                      fontSize: "0.75rem",
                      color: theme.palette.etc.text12
                    })}
                  >
                    푸시알림 남은 수량:
                  </Typography>
                  <Typography
                    sx={theme => ({
                      ...theme.typography.variable.xsBold108,
                      fontSize: "0.75rem",
                      color: theme.palette.etc.textBlack
                    })}
                  >
                    &nbsp;{Number(pushRemain || 0).toLocaleString()}개
                  </Typography>
                </Stack>
                <Stack direction="row" alignItems="center" gap={"0.5rem"}>
                  <Button
                    onClick={() => {
                      const ids = Array.from(selectedIds);
                      onSendPushSelected?.(ids);
                    }}
                    sx={theme => ({
                      bgcolor: theme.palette.brand.primary,
                      p: isMobile ? "8px 10px" : "12px",
                      minWidth: isMobile ? "auto" : "108px",
                      height: isMobile ? "34px" : "30px",
                      whiteSpace: "nowrap"
                    })}
                  >
                    <Typography
                      sx={theme => ({
                        ...theme.typography.variable.xsRegular140,
                        fontSize: "0.75rem",
                        color: theme.palette.background.default
                      })}
                    >
                      푸시알림 보내기
                    </Typography>
                  </Button>
                  <CommonButton
                    text="삭제"
                    onClick={() => onDeleteSelected?.(Array.from(selectedIds))}
                    disabled={selectedIds.size === 0}
                    sx={theme => ({
                      ...theme.typography.variable.xsRegular140,
                      bgcolor: theme.palette.etc.text7,
                      height: "34px",
                      minWidth: isMobile ? "45px" : "51px"
                    })}
                    textSx={theme => ({
                      ...theme.typography.variable.xsRegular140,
                      fontSize: isMobile ? "0.75rem" : "0.8125rem",
                      color: theme.palette.background.default
                    })}
                    maxWidth={isMobile ? 44 : 51}
                    maxHeight={isMobile ? 34 : 34}
                  />
                </Stack>
              </Stack>
            )}
            <Stack direction={"row"} gap={isMobile ? "30px" : "30px"}>
              <CustomSelect
                label=""
                items={TYPE_OPTIONS}
                value={currentTypeFilter}
                defaultValue="전체"
                onChange={handleTypeFilterChange}
                width={58}
                hasTitleItem
              />
              <CustomSelect
                label=""
                items={MEMBERSHIP_OPTIONS}
                value={currentMembershipFilter}
                defaultValue="열람권한"
                onChange={handleMembershipFilterChange}
                width={82}
                hasTitleItem
              />
              {!isMobile && (
                <CustomSelect
                  items={PAGE_OPTIONS}
                  value={pageSizeLabel}
                  defaultValue="선택"
                  onChange={val => {
                    if (val === "선택") return;

                    setPageSizeLabel(val);

                    const n = parseInt(val, 10);
                    handlePageSizeChange(n);
                  }}
                  width={58}
                />
              )}
            </Stack>

            {!isMobile && (
              <>
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={theme => ({
                    ...theme.typography.variable.xsRegular140,
                    color: theme.palette.etc.text7,
                    maxWidth: 280,
                    minWidth: 140
                  })}
                >
                  <Typography
                    alignItems={"center"}
                    sx={theme => ({
                      ...theme.typography.variable.xsRegular140,
                      color: theme.palette.etc.text12
                    })}
                  >
                    푸시알림 남은 수량:
                  </Typography>
                  <Typography
                    sx={theme => ({
                      ...theme.typography.variable.xsBold108,
                      color: theme.palette.etc.textBlack
                    })}
                  >
                    &nbsp; {Number(pushRemain || 0).toLocaleString()}개
                  </Typography>
                </Stack>

                <Button
                  onClick={() => {
                    const ids = Array.from(selectedIds);
                    onSendPushSelected?.(ids);
                  }}
                  sx={theme => ({
                    bgcolor: theme.palette.brand.primary,
                    p: "12px",
                    minWidth: "108px",
                    height: "100%",
                    maxHeight: "30px"
                  })}
                >
                  <Typography
                    sx={theme => ({
                      ...theme.typography.variable.xsRegular140,
                      color: "#fff"
                    })}
                  >
                    푸시알림 보내기
                  </Typography>
                </Button>

                <CommonButton
                  text={"삭제"}
                  onClick={() => onDeleteSelected?.(Array.from(selectedIds))}
                  disabled={selectedIds.size === 0}
                  sx={theme => ({
                    ...theme.typography.variable.xsRegular140,
                    bgcolor: theme.palette.etc.text7,
                    height: "34px"
                  })}
                  textSx={theme => ({
                    ...theme.typography.variable.xsRegular140,
                    color: "#fff"
                  })}
                  maxWidth={51}
                  maxHeight={32}
                />
              </>
            )}
          </Stack>
          {posts.length === 0 ? (
            <Box
              sx={theme => ({
                p: "40px 0 20px",
                textAlign: "center",
                ...theme.typography.variable.defaultRegular160,
                ...(isMobile && { fontSize: "14px" })
              })}
            >
              게시물이 없습니다.
            </Box>
          ) : (
            <Stack
              sx={theme => ({
                mt: "12px",
                border: `1px solid ${theme.palette.border.line3}`,
                borderRadius: "4px",
                overflowX: isMobile ? "auto" : "visible",
                "&::-webkit-scrollbar": {
                  display: "none",
                  height: 0
                },
                scrollbarWidth: "none",
                msOverflowStyle: "none"
              })}
            >
              <Box sx={{ minWidth: isMobile ? "908px" : "auto" }}>
                {/* posts 헤더 */}
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={theme => ({
                    boxSizing: "border-box",
                    heigth: "32px",
                    bgcolor: theme.palette.gray.G12,
                    display: "grid",
                    gridTemplateColumns: GRID_TEMPLATE_POSTS,
                    borderBottom: theme.presets.createBorder()
                  })}
                >
                  <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <Checkbox
                      checked={allSelected}
                      indeterminate={someSelected}
                      onChange={e => toggleAllVisible(e.target.checked)}
                      icon={<ThinBoxOutlineIcon />}
                      checkedIcon={<ThinBoxCheckedIcon />}
                      indeterminateIcon={<ThinBoxIndeterminateIcon />}
                      sx={{
                        p: 0,
                        color: theme.palette.gray.G40,
                        "&.Mui-checked": {
                          color: theme.palette.brand.primary
                        },
                        "&.MuiCheckbox-indeterminate": {
                          color: theme.palette.brand.primary
                        }
                      }}
                    />
                  </Box>

                  <Box textAlign={"center"}>
                    <Typography
                      sx={theme => ({
                        ...theme.typography.variable.xsMedium120,
                        color: theme.palette.etc.text12
                      })}
                    >
                      게시물
                    </Typography>
                  </Box>

                  {["유형", "공개상태", "열람권한", "날짜", "조회수", "댓글", "좋아요"].map(label => (
                    <Box key={label} sx={{ textAlign: "center" }}>
                      <Typography
                        sx={theme => ({
                          ...theme.typography.variable.xsMedium120,
                          color: theme.palette.etc.text12
                        })}
                      >
                        {label}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                {/* posts 리스트 */}
                {posts.map(post => {
                  const date = post.createAt.split("T")[0];
                  return (
                    <PostItem
                      key={post.postId}
                      postId={post.postId}
                      content={post.content}
                      thumbnail={null}
                      title={post.title}
                      type={post.mediaYn === "Y" ? "동영상" : "텍스트"}
                      status={post.openYn === "Y" ? "공개" : "비공개"}
                      membershipType={mapMembershipTypeToLabel(post.membershipType)}
                      date={formatDate(date, "yyyy.MM.dd.")}
                      view={post.view}
                      comment={post.commentCount}
                      like={post.like}
                      selectable
                      selected={selectedIds.has(post.postId)}
                      onSelectToggle={toggleSelectOne}
                      openOnClick={false}
                      onEditClick={postId => onEditPost?.(postId)}
                    />
                  );
                })}
              </Box>
            </Stack>
          )}
          {/* posts 페이지네이션 */}
          <Box display="flex" justifyContent="center" mt={2}>
            <CustomPagination
              currentPage={currentPage}
              totalPages={Math.max(1, totalPages)}
              onPageChange={handlePageChange}
              isMobile={isMobile}
            />
          </Box>
        </>
      )}

      {tab === "push" && (
        <>
          {!isMobile && (
            <Stack
              direction="row"
              spacing={"10px"}
              sx={{
                width: "100%",
                justifyContent: "flex-end",
                alignItems: "center",
                mt: isMobile ? "12px" : 0
              }}
            >
              <CustomSelect
                label=""
                items={PAGE_OPTIONS}
                value={pushPageSizeLabel}
                defaultValue="선택"
                onChange={val => {
                  if (val === "선택") return;

                  setPushPageSizeLabel(val);

                  const n = parseInt(val, 10);
                  handlePushPageSizeChange(n);
                }}
                width={88}
              />
            </Stack>
          )}
          {pushHistories.length === 0 ? (
            <Box
              sx={theme => ({
                p: "40px 0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                ...theme.typography.variable.defaultRegular160,
                ...(isMobile && { fontSize: "14px" })
              })}
            >
              발송내역이 없습니다.
            </Box>
          ) : (
            <Stack
              sx={theme => ({
                mt: "12px",
                border: `1px solid ${theme.palette.border.line3}`,
                borderRadius: "4px",
                minHeight: isMobile ? "454px" : "454px",
                overflowX: isMobile ? "auto" : "visible",
                "&::-webkit-scrollbar": {
                  display: "none",
                  height: 0
                },
                scrollbarWidth: "none",
                msOverflowStyle: "none"
              })}
            >
              <Box sx={{ minWidth: isMobile ? "820px" : "auto" }}>
                {/* push 헤더 */}
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={theme => ({
                    borderBottom: `1px solid ${theme.palette.border.line3}`,
                    borderRadius: "4px 4px 0 0",
                    height: "32px",
                    bgcolor: theme.palette.gray.G12,
                    display: "grid",
                    gridTemplateColumns: isMobile ? GRID_MOBILE_TEMPLATE_PUSH : GRID_TEMPLATE_PUSH
                  })}
                >
                  {["번호", "콘텐츠", "발송시각", "건수", "발송상태"].map(label => (
                    <Box
                      key={label}
                      sx={{
                        textAlign: "center",
                        px: label === "콘텐츠" ? "15px" : 0
                      }}
                    >
                      <Typography
                        sx={theme => ({
                          ...theme.typography.variable.xsMedium120,
                          color: theme.palette.etc.text12
                        })}
                      >
                        {label}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                {/* push 리스트 */}
                {pushHistories.map((h, idx) => (
                  <PushHistoryItem
                    key={h.appPushSummaryId ?? idx}
                    no={(currentPushPage - 1) * pushSize + (idx + 1)}
                    title={h.title || "-"}
                    sentAt={formatPushDate(h.createAt)}
                    count={h.count ?? 0}
                    status={h.status ?? "-"}
                    border={false}
                    clickable={false}
                    isMobile={isMobile}
                  />
                ))}
              </Box>
            </Stack>
          )}
          {/* push 페이지네이션 */}
          <Box display="flex" justifyContent="center" mt={2}>
            <CustomPagination
              currentPage={currentPushPage}
              totalPages={Math.max(1, currentPushTotalPages)}
              onPageChange={handlePushPageChange}
              isMobile={isMobile}
            />
          </Box>
        </>
      )}
      <WriteModal open={Boolean(editPostId)} postId={editPostId} onClose={() => setEditPostId(null)} />
    </Stack>
  );
}
