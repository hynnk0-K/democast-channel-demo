"use client";

import { useCallback, useEffect, useState } from "react";

import { Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminTabs } from "@/app/admin/_components";
import { AdminButton, AdminDatePicker, AdminTextFiled } from "@/app/admin/_components";
import { AdminDataTable } from "@/app/admin/_components";
import { SubscriberModal } from "@/app/admin/users/accounts/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import { devLog } from "@/utils/log";

export default function PrimeSubscriptionsPage() {
  const theme = useTheme();
  dayjs.locale("ko");

  // parameter 관리
  const [to, setTo] = useState(dayjs());
  const [from, setFrom] = useState(dayjs().startOf("month"));
  const [union, setUnion] = useState("");

  const handleParameterReset = () => {
    setTo(dayjs());
    setFrom(dayjs().startOf("month"));
    setUnion("");
  };

  // selected 관리
  const [selectedChannelId, setSelectedChannelId] = useState(null);
  const [channelSubscribeOpen, setChannelSubscribeOpen] = useState(false);

  //Tab 관리
  const tabItems = [
    { title: "프라임채널 구독회원", value: 0, key: "prime-channel" },
    { title: "일반채널 구독회원", value: 1, key: "nomal-channel" }
  ];
  const [selectedTab, setSelectedTab] = useState(0);

  // data 관리
  const [rows, setRows] = useState([]);

  // 서버 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [rowsPerPage] = useState(10);
  const [sortString, setSortString] = useState(null); // "createAt,DESC" 형식

  // 실제 검색에 사용되는 파라미터 (검색 버튼을 눌렀을 때만 업데이트)
  const [searchParams, setSearchParams] = useState(null);

  const fetchSubscriptionsData = useCallback(
    async (page, sort, type) => {
      try {
        // searchParams state를 사용 (검색 버튼을 눌렀을 때만 업데이트됨)
        if (!searchParams) {
          return; // 검색 조건이 없으면 조회하지 않음
        }

        const options = {
          size: rowsPerPage,
          page: page - 1, // AdminDataTable은 1부터, API는 0부터
          ...(sort && { sort }) // 정렬이 있으면 포함
        };

        const response =
          type === "prime-channel"
            ? await adminApis.getPrimeSubscribe(searchParams, options)
            : await adminApis.getNomalSubscribe(searchParams, options);

        // Spring Page 응답 구조 처리
        // 응답 구조: { content: [...], totalElements: number, totalPages: number, ... }
        if (response?.content && Array.isArray(response.content)) {
          // Spring Page 응답
          setRows(response.content);
          setTotalCount(response?.totalElements || 0);
          setTotalPages(response?.totalPages || 0);
        }
      } catch (error) {
        devLog("error", "❌ 계정 목록 조회 실패", error);
        setRows([]);
        setTotalCount(0);
        setTotalPages(0);
      }
    },
    [rowsPerPage, searchParams]
  );

  // 검색 핸들러
  const handleSearch = () => {
    setCurrentPage(1); // 검색 시 첫 페이지로
    setSortString(null); // 정렬 초기화

    // 현재 화면의 입력값으로 검색 조건 업데이트
    const currentSearchParams = {
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      union
    };
    setSearchParams(currentSearchParams);
    // useEffect가 자동으로 데이터 조회
  };

  // 페이지 변경 핸들러
  const handlePageChange = (newPage, _size, _sort) => {
    setCurrentPage(newPage);
    // useEffect가 자동으로 데이터 조회
  };

  // 정렬 변경 핸들러
  const handleSortChange = sort => {
    setSortString(sort);
    // useEffect가 자동으로 데이터 조회
  };

  // 초기 날짜 설정 및 데이터 로드
  useEffect(() => {
    const nowDate = dayjs().format("YYYY-MM-DD");
    const setDefaultDate = () => {
      setTo(dayjs(nowDate));
      setFrom(dayjs(nowDate).startOf("month"));
    };
    setDefaultDate();

    // 초기 검색 조건 설정
    const initialSearchParams = {
      from: dayjs(nowDate).startOf("month").format("YYYY-MM-DD"),
      to: nowDate,
      union: ""
    };
    setSearchParams(initialSearchParams);
  }, []);

  // 탭 변경 시 초기화 후 데이터 로드
  useEffect(() => {
    if (!searchParams) return; // 초기 로드 전에는 실행하지 않음

    handleParameterReset();
    setRows([]);
    setTotalCount(0);
    setTotalPages(0);
    setCurrentPage(1);
    setSortString(null);

    // 탭 변경 시 검색 조건 초기화
    const resetSearchParams = {
      from: dayjs().startOf("month").format("YYYY-MM-DD"),
      to: dayjs().format("YYYY-MM-DD"),
      union: ""
    };
    setSearchParams(resetSearchParams);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTab]);

  // searchParams, currentPage, sortString, selectedTab이 변경되면 데이터 조회
  useEffect(() => {
    if (searchParams) {
      fetchSubscriptionsData(currentPage, sortString, tabItems[selectedTab].key);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, currentPage, sortString]);

  const handleChannelClick = handle => {
    // 환경 변수 우선 사용
    let redirectBase = process.env.NEXT_PUBLIC_APPLICATION_URL;

    if (!redirectBase) {
      // 현재 도메인 확인
      const currentOrigin = window.location.origin;
      const currentHost = window.location.hostname;

      // admin 도메인이면 실제 애플리케이션 도메인으로 변환
      if (currentHost.includes("admin")) {
        // admin.example.com -> dev.example.com
        // prd-admin.example.com -> prd.example.com
        redirectBase = currentOrigin.replace("admin.", "");
      } else if (currentHost === "localhost" || currentHost === "127.0.0.1") {
        // 로컬 개발 환경이면 dev.example.com 사용
        redirectBase = "https://dev.example.com";
      } else {
        // 로컬 개발 환경이면 현재 origin 사용 (localhost:3000)
        redirectBase = currentOrigin;
      }
    }

    const url = `${redirectBase}/home/channel/${handle}`;
    window.open(url, "_blank");
  };

  const handleSubscribeCntClick = channelId => {
    setSelectedChannelId(channelId);
    setChannelSubscribeOpen(true);
  };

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
            <Typography sx={{ ...theme.typography.variable.smRegular120, color: theme.palette.etc.text6 }}>기간</Typography>
            <Stack direction={"row"} spacing={"15px"} alignItems={"center"}>
              <Stack direction={"row"} spacing={"24px"} alignItems={"center"}>
                {/* 기간, 승인반려 대기중 정이 드롭다운 */}
                <Stack direction={"row"}>
                  {/* 달력 및 기간 표기 */}
                  <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={"ko"}>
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

                {/* <AdminSelect value={selected} onChange={dayHandleCh ange} items={dayOptions} /> */}

                <AdminTextFiled value={union} onChange={e => setUnion(e.target.value)} />
              </Stack>
              {/* 버튼 영역 */}
              <Stack direction={"row"} spacing={"12px"}>
                <AdminButton width="80px" type="search" onClick={handleSearch} text="검색" />
                <AdminButton
                  type="reset"
                  width="80px"
                  onClick={() => {
                    handleParameterReset();
                  }}
                  text="초기화"
                />
              </Stack>
            </Stack>
          </Stack>

          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack direction={"row"} sx={{ minHeight: "32px", alignItems: "center", justifyContent: "space-between" }}>
              <Typography sx={{ ...theme.typography.variable.smMedium130, color: theme.palette.etc.text7 }}>
                총 {selectedTab === 0 ? "프라임 채널" : "채널"} : {totalCount}
              </Typography>
            </Stack>
            <Stack sx={{ flex: 1, overflow: "hidden" }}>
              <AdminDataTable
                serverPagination={true}
                currentPage={currentPage}
                totalCount={totalCount}
                totalPages={totalPages}
                rowsPerPage={rowsPerPage}
                onPageChange={handlePageChange}
                onSortChange={handleSortChange}
                initialSort={sortString}
                columns={[
                  {
                    key: "channelName",
                    label: selectedTab === 0 ? "프라임 채널명" : "채널명",
                    flex: 2,
                    isLink: true,
                    onClick: row => handleChannelClick(row.handle),
                    renderCell: row => (
                      <Typography
                        onClick={() => handleChannelClick(row.handle)}
                        sx={{
                          ...theme.typography.adminGridRow,
                          color: theme.palette.etc.text5,
                          textDecoration: "underline",
                          cursor: "pointer",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: "100%",
                          px: 2,
                          py: 1
                        }}
                      >
                        {row.channelName}
                      </Typography>
                    )
                  },
                  {
                    key: "createAt",
                    label: selectedTab === 0 ? "프라임 채널 생성일" : "채널 생성일",
                    flex: 1,
                    sortable: true
                  },
                  {
                    key: "subscribeCount",
                    label: "구독자 수",
                    flex: 0.5,
                    isLink: true,
                    onClick: row => handleSubscribeCntClick(row.channelId)
                  },
                  ...(selectedTab === 0
                    ? [
                        { key: "sellAt", label: "판매시작일", flex: 1 },
                        { key: "realAllPrice", label: "총판매금액", flex: 0.7 }
                      ]
                    : [])
                ]}
                rows={rows || []}
              />
            </Stack>
          </Stack>
        </Stack>
        <SubscriberModal
          open={channelSubscribeOpen}
          onClose={() => setChannelSubscribeOpen(false)}
          channelId={selectedChannelId}
        />
      </Stack>
    </Stack>
  );
}
