"use client";

import { useCallback, useEffect, useState } from "react";

import { Checkbox, Stack, Typography, useTheme } from "@mui/material";

import { AdminButton, AdminDataTable, AdminDatePicker, AdminTabs, AdminTextFiled } from "@/app/admin/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import useAdminStore from "@/store/adminStore";

export default function CancelRefundPage() {
  const theme = useTheme();
  const { today } = useAdminStore();

  // 검색 파라미터
  const [from, setFrom] = useState(dayjs().subtract(7, "day"));
  const [to, setTo] = useState(dayjs());
  const [union, setUnion] = useState("");

  // 탭 관리
  const tabItems = [
    { title: "프라임채널별 구독회원", value: 0, key: "prime" },
    { title: "전체 구독회원", value: 1, key: "all" }
  ];
  const [selectedTab, setSelectedTab] = useState(0);

  // 데이터 관리
  const [rows, setRows] = useState([]);

  // 서버 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [rowsPerPage] = useState(10);
  const [sortString, setSortString] = useState(null);

  // 검색 파라미터
  const [searchParams, setSearchParams] = useState(null);

  // 체크된 행
  const [checkedRows, setCheckedRows] = useState([]);

  const handleParameterReset = () => {
    setTo(dayjs());
    setFrom(dayjs().subtract(7, "day"));
    setUnion("");
    setCheckedRows([]);
  };

  // 데이터 조회 함수
  const fetchData = useCallback(
    async (page, sort) => {
      try {
        if (!searchParams) return;

        const options = {
          size: rowsPerPage,
          page: page - 1,
          ...(sort && { sort })
        };

        // TODO: 실제 API 호출로 교체
        // const response = await adminApis.getSubscriptionList(searchParams, options);
        // setRows(response.content);
        // setTotalCount(response?.totalElements || 0);
        // setTotalPages(response?.totalPages || 0);

        // 임시 데이터
        const tempRows = [
          {
            id: 1,
            channelName: "한눈에 보는 증권 현황",
            createAt: "2025.03.10",
            subscriberCount: 2558,
            saleStartAt: "2025.03.10",
            totalSalesAmount: "20,000원"
          },
          {
            id: 2,
            channelName: "한눈에 보는 증권 현황",
            createAt: "2025.03.10",
            subscriberCount: 2558,
            saleStartAt: "2025.03.10",
            totalSalesAmount: "20,000원"
          },
          {
            id: 3,
            channelName: "한눈에 보는 증권 현황",
            createAt: "2025.03.10",
            subscriberCount: 2558,
            saleStartAt: "2025.03.10",
            totalSalesAmount: "20,000원"
          },
          {
            id: 4,
            channelName: "한눈에 보는 증권 현황",
            createAt: "2025.03.10",
            subscriberCount: 2558,
            saleStartAt: "2025.03.10",
            totalSalesAmount: "20,000원"
          }
        ];
        setRows(tempRows);
        setTotalCount(tempRows.length);
        setTotalPages(1);
        setCheckedRows([]);
      } catch (err) {
        console.error("데이터 조회 실패:", err);
        setRows([]);
        setTotalCount(0);
        setTotalPages(0);
      }
    },
    [rowsPerPage, searchParams]
  );

  // 검색 핸들러
  const handleSearch = () => {
    setCurrentPage(1);
    setSortString(null);
    setCheckedRows([]);

    const currentSearchParams = {
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      union
    };
    setSearchParams(currentSearchParams);
  };

  // 페이지 변경 핸들러
  const handlePageChange = newPage => {
    setCurrentPage(newPage);
    setCheckedRows([]);
  };

  // 정렬 변경 핸들러
  const handleSortChange = sort => {
    setSortString(sort);
    setCheckedRows([]);
  };

  // 초기 로드
  useEffect(() => {
    const nowDate = dayjs().format("YYYY-MM-DD");
    setTo(dayjs(nowDate));
    setFrom(dayjs(nowDate).subtract(7, "day"));

    const initialSearchParams = {
      from: dayjs(nowDate).subtract(7, "day").format("YYYY-MM-DD"),
      to: nowDate,
      union: ""
    };
    setSearchParams(initialSearchParams);
  }, []);

  // 탭 변경 시 초기화
  useEffect(() => {
    if (!searchParams) return;

    handleParameterReset();
    setRows([]);
    setTotalCount(0);
    setTotalPages(0);
    setCurrentPage(1);
    setSortString(null);

    const resetSearchParams = {
      from: dayjs().subtract(7, "day").format("YYYY-MM-DD"),
      to: dayjs().format("YYYY-MM-DD"),
      union: ""
    };
    setSearchParams(resetSearchParams);
  }, [selectedTab]);

  // searchParams, currentPage, sortString 변경 시 데이터 조회
  useEffect(() => {
    if (searchParams) {
      fetchData(currentPage, sortString);
    }
  }, [searchParams, currentPage, sortString]);

  return (
    <Stack sx={{ height: "100%", overflow: "hidden", flex: 1 }}>
      <AdminTabs
        sx={{ background: theme.palette.background.dashboard, mb: "25px" }}
        tabItems={tabItems}
        selectedTab={selectedTab}
        onChange={(_, newValue) => setSelectedTab(newValue)}
      />
      <Stack sx={{ px: "30px", pt: "25px", pb: "20px", height: "100%", overflow: "hidden" }}>
        <Stack
          sx={theme => ({
            bgcolor: theme.palette.background.default,
            width: "100%",
            height: "100%",
            py: "24px",
            px: "30px",
            overflow: "hidden",
            gap: "10px",
            boxShadow: "2px 4px 24px 0px #00000024",
            borderRadius: "8px"
          })}
        >
          {/* 검색 영역 */}
          <Stack spacing={0.5}>
            <Typography sx={{ ...theme.typography.variable.smRegular120, color: theme.palette.etc.text6 }}>
              기간
            </Typography>
            <Stack direction="row" spacing="15px" alignItems="center">
              <Stack direction="row" spacing="24px" alignItems="center">
                <Stack direction="row">
                  <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ko">
                    <Stack
                      direction="row"
                      alignItems="center"
                      sx={{
                        width: "100%",
                        minWidth: "160px",
                        height: "100%",
                        maxHeight: "32px",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px"
                      }}
                    >
                      <AdminDatePicker value={from} onChange={newValue => setFrom(newValue)} format="YYYY.MM.DD" />
                      <Typography sx={{ fontSize: "0.75rem", fontWeight: 400 }}>~</Typography>
                      <AdminDatePicker value={to} onChange={newValue => setTo(newValue)} format="YYYY.MM.DD" />
                    </Stack>
                  </LocalizationProvider>
                </Stack>

                <AdminTextFiled value={union} onChange={e => setUnion(e.target.value)} />
              </Stack>

              <Stack direction="row" spacing="12px">
                <AdminButton width="80px" type="search" onClick={handleSearch} text="검색" />
                <AdminButton type="reset" width="80px" onClick={handleParameterReset} text="초기화" />
              </Stack>
            </Stack>
          </Stack>

          {/* 중간 정보 */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography sx={{ ...theme.typography.variable.smMedium130, color: theme.palette.etc.text7 }}>
              총 프라임 채널 : {totalCount}
            </Typography>
          </Stack>

          {/* 테이블 */}
          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack sx={{ flex: 1, overflow: "hidden" }}>
              <AdminDataTable
                currentPage={currentPage}
                totalCount={totalCount}
                totalPages={totalPages}
                rowsPerPage={rowsPerPage}
                onPageChange={handlePageChange}
                onSortChange={handleSortChange}
                columns={[
                  { key: "checkbox", label: <Checkbox />, flex: 0.3, type: "checkbox" },
                  { key: "channelName", label: "프라임 채널명", flex: 2, isLink: true },
                  { key: "createAt", label: "프라임 채널 생성일", flex: 1, sortable: true },
                  { key: "subscriberCount", label: "구독자 수", flex: 0.5 },
                  { key: "saleStartAt", label: "판매시작일", flex: 0.5, sortable: true },
                  { key: "totalSalesAmount", label: "총판매금액", flex: 0.7 }
                ]}
                rows={rows || []}
                onSelectedRowsChange={setCheckedRows}
              />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}