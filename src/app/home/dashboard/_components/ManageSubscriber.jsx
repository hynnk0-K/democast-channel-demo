"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Pagination,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";

import { CommonButton, CustomPagination } from "@/components/common";

import { CustomSelect } from "@/app/home/dashboard/_components";
import useIsMobile from "@/hooks/useIsMobile";

import useDashboardStore from "@/store/dashboardStore";

import { getTodayDate } from "@/utils/date";

const RECENT_OPTIONS = ["최신순", "과거순"];
const PAGE_OPTIONS = ["선택", "10개 보기", "50개 보기", "100개 보기"];

export default function ManageSubscriber() {
  const isMobile = useIsMobile();

  const { channelSubscribers, subscriberPageMeta, fetchSubscribers } = useDashboardStore();

  const [rowsPerPage, setRowsPerPage] = useState(subscriberPageMeta.size || 10);
  const [currentPage, setCurrentPage] = useState((subscriberPageMeta.page || 0) + 1);
  const [recentFilter, setRecentFilter] = useState("최신순");
  const [keyword, setKeyword] = useState("");
  const [kwFocused, setKwFocused] = useState(false);

  useEffect(() => {
    fetchSubscribers({ page: 0, size: rowsPerPage, sort: recentFilter === "최신순" ? "createAt,DESC" : "createAt,ASC" });
  }, []);

  useEffect(() => {
    setCurrentPage((subscriberPageMeta.page || 0) + 1);
    setRowsPerPage(subscriberPageMeta.size || 10);
  }, [subscriberPageMeta.page, subscriberPageMeta.size]);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchSubscribers({
      page: 0,
      size: rowsPerPage,
      sort: "string",
      subscriber: keyword.trim()
    });
  };

  const handlePageSizeChange = val => {
    const n = parseInt(val, 10);
    const newSize = Number.isNaN(n) ? 10 : n;
    setRowsPerPage(newSize);
    setCurrentPage(1);
    fetchSubscribers({
      page: 0,
      size: newSize,
      sort: "string",
      subscriber: keyword.trim()
    });
  };

  const handlePageChange = p => {
    setCurrentPage(p);
    fetchSubscribers({
      page: p - 1,
      size: rowsPerPage,
      sort: "string",
      subscriber: keyword.trim()
    });
  };

  const handleRecentChange = val => {
    setRecentFilter(val);
    setCurrentPage(1);
    fetchSubscribers({
      page: 0,
      size: rowsPerPage,
      sort: "string",
      subscriber: keyword.trim()
    });
  };

  const totalPages = subscriberPageMeta.totalPages || 1;

  return (
    <Stack sx={{ width: "100%", mt: isMobile ? "30px" : "20px" }} spacing={"10px"}>
      <Typography sx={theme => ({ ...theme.typography.variable.xlBold140, color: theme.palette.etc.textBlack })}>
        구독자 관리
      </Typography>
      <Stack spacing={isMobile ? "10px" : "8px"}>
        <Stack
          direction={"row"}
          spacing={"10px"}
          alignItems={"center"}
          sx={theme => ({ bgcolor: theme.palette.gray.G12, py: "10px", px: isMobile ? "18px" : "14px", borderRadius: "10px" })}
        >
          <Typography
            sx={theme => ({
              height: 38,
              fontFamily: "'Noto Sans KR', sans-serif",
              fontWeight: 500,
              fontStyle: "normal",
              fontSize: "12px",
              lineHeight: "280%",
              letterSpacing: 0,
              color: theme.palette.etc.text12
            })}
          >
            구독자명
          </Typography>
          <TextField
            value={keyword}
            onFocus={() => setKwFocused(true)}
            onBlur={() => setKwFocused(false)}
            placeholder={kwFocused ? "" : "구독자 ID/필명 검색"}
            onChange={e => setKeyword(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") handleSearch();
            }}
            size="small"
            sx={theme => ({
              flex: 1,
              minWidth: 100,
              maxWidth: isMobile ? 202 : 170,
              "& .MuiOutlinedInput-root": {
                height: isMobile ? "34px" : "32px",
                maxHeight: 34,
                backgroundColor: theme.palette.etc.textWhite,
                borderRadius: "8px",
                "& fieldset": { borderWidth: 1 }
              },
              "& .MuiOutlinedInput-input": {
                color: theme.palette.etc.text12,
                padding: "6px 12px",
                fontSize: "12px",
                lineHeight: "18px",
                height: "18px",
                "::placeholder": {
                  color: theme.palette.etc.text12,
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "12px",
                  lineHeight: "18px",
                  letterSpacing: 0
                }
              }
            })}
          />
          <CommonButton
            text={"조회"}
            onClick={handleSearch}
            sx={theme => ({ bgcolor: theme.palette.brand.primary, height: isMobile ? "34px" : "32px" })}
            textSx={{
              color: "hsla(0, 0%, 100%, 1)",
              fontSize: "0.75rem",
              fontWeight: 400,
              lineHeight: "150%"
            }}
            maxWidth={46}
            maxHeight={34}
          />
        </Stack>
        <Stack
          direction={"row"}
          spacing={"10px"}
          sx={{ width: "100%", justifyContent: isMobile ? "flex-start" : "flex-end", alignItems: "center" }}
        >
          <CustomSelect
            label=""
            items={RECENT_OPTIONS}
            value={recentFilter}
            defaultValue="최신순"
            onChange={handleRecentChange}
            width={82}
          />
          {!isMobile && (
            <CustomSelect
              label=""
              items={PAGE_OPTIONS}
              value={`${rowsPerPage}개 보기`}
              defaultValue="선택"
              onChange={handlePageSizeChange}
              width={100}
            />
          )}
        </Stack>
        {channelSubscribers.length === 0 ? (
          <Box
            sx={theme => ({
              p: "20px 0",
              textAlign: "center",
              ...theme.typography.variable.defaultRegular160,
              ...(isMobile && { fontSize: "14px" })
            })}
          >
            구독자가 없습니다.
          </Box>
        ) : (
          <Box
            sx={{
              width: "100%",
              overflowX: isMobile ? "auto" : "visible",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": {
                display: "none"
              }
            }}
          >
            <Box sx={{ minWidth: isMobile ? "600px" : "auto" }}>
              <TableContainer
                component={Paper}
                elevation={0}
                sx={theme => ({ border: `1px solid ${theme.palette.border.line3}`, boxShadow: "none" })}
              >
                <Table
                  size="small"
                  sx={{
                    tableLayout: "fixed",
                    width: "100%",
                    "& .MuiTableRow-root": { height: 40 },
                    "& .MuiTableCell-root": { py: 0 }
                  }}
                >
                  <TableHead sx={theme => ({ bgcolor: theme.palette.gray.G12 })}>
                    <TableRow sx={theme => ({ height: 40, borderBottom: `1px solid ${theme.palette.border.line3}` })}>
                      {["필명", "구독일", "마지막 게시물 확인일", "댓글 작성 수", "신규 게시물 알림 수신"].map(header => (
                        <TableCell
                          key={header}
                          sx={theme => ({
                            ...theme.typography.variable.smMedium130,
                            textAlign: "center",
                            width: "20%",
                            color: theme.palette.etc.text12
                          })}
                        >
                          {header}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {channelSubscribers.map(row => (
                      <TableRow
                        key={`${row.userId}-${row.createAt}`}
                        height={40}
                        sx={theme => ({
                          borderBottom: `1px solid ${theme.palette.border.line3}`,
                          "&:hover": { bgcolor: theme.palette.gray.G20 }
                        })}
                      >
                        <TableCell
                          sx={theme => ({
                            ...theme.typography.variable.smMedium130,
                            color: theme.palette.etc.text12,
                            textAlign: "center",
                            width: "20%",
                            whiteSpace: "pre-line"
                          })}
                        >
                          {row.displayName || row.userName}
                        </TableCell>
                        <TableCell
                          sx={theme => ({
                            ...theme.typography.variable.smRegular120,
                            color: theme.palette.etc.text12,
                            textAlign: "center",
                            width: "20%"
                          })}
                        >
                          {getTodayDate(row.createAt)}
                        </TableCell>
                        <TableCell
                          sx={theme => ({
                            ...theme.typography.variable.smRegular120,
                            color: theme.palette.etc.text12,
                            textAlign: "center",
                            width: "20%"
                          })}
                        >
                          {row.latestReadAt ? getTodayDate(row.latestReadAt) : "-"}
                        </TableCell>
                        <TableCell
                          sx={theme => ({
                            ...theme.typography.variable.smRegular120,
                            color: theme.palette.etc.text12,
                            textAlign: "center",
                            width: "20%"
                          })}
                        >
                          {row.commentCount ?? "-"}
                        </TableCell>
                        <TableCell
                          sx={theme => ({
                            ...theme.typography.variable.smRegular120,
                            color: theme.palette.etc.text12,
                            textAlign: "center",
                            width: "20%"
                          })}
                        >
                          {row.postNotiYn === "Y" ? "ON" : "OFF"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Box>
        )}
        <Stack direction="row" justifyContent="center">
          <CustomPagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            isMobile={isMobile}
          />
        </Stack>
      </Stack>
    </Stack>
  );
}
