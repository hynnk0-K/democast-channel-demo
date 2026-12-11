"use client";

import { useCallback, useEffect, useState } from "react";

import { Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { CustomSwitchToggle } from "@/app/admin/_components";
import { AdminDatePicker } from "@/app/admin/_components";
import { AdminButton, AdminDataTable, AdminSelect, AdminTextFiled } from "@/app/admin/_components";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";

import { devLog } from "@/utils/log";

export default function TotalChannelPage() {
  const theme = useTheme();
  dayjs.locale("ko");

  // parameter 관리
  const [from, setFrom] = useState(dayjs().startOf("month"));
  const [to, setTo] = useState(dayjs());
  const [union, setUnion] = useState("");
  const [channelGradeName, setChannelGradeName] = useState("전체");
  const [activeYn, setActiveYn] = useState("전체");

  // selector option
  const gradeOptions = [
    { value: "전체", label: "전체" },
    { value: "일반채널운영자", label: "일반채널운영자" },
    { value: "프라임채널운영자", label: "프라임채널운영자" }
  ];

  const activeOptions = [
    { value: "전체", label: "전체" },
    { value: "Y", label: "활동" },
    { value: "N", label: "정지" }
  ];

  // data 관리
  const [rows, setRows] = useState([]);

  // 서버 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [rowsPerPage] = useState(10);
  const [sortString, setSortString] = useState(null); // "createAt,DESC" 형식

  const handleParameterReset = () => {
    const today = dayjs();
    const startOfMonth = today.startOf("month");

    setFrom(startOfMonth);
    setTo(today);
    setUnion("");
    setChannelGradeName("전체");
    setActiveYn("전체");
  };

  // 실제 검색에 사용되는 파라미터 (검색 버튼을 눌렀을 때만 업데이트)
  const [searchParams, setSearchParams] = useState(null);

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

  // ✅ 1. 전체 채널 목록 조회 함수
  const fetchChannelList = useCallback(
    async (page, sort) => {
      try {
        // searchParams state를 사용 (검색 버튼을 눌렀을 때만 업데이트됨)
        if (!searchParams) {
          return; // 검색 조건이 없으면 조회하지 않음
        }

        const options = {
          size: rowsPerPage,
          page: page - 1, // AdminDataTable은 1부터, API는 0부터 시작
          ...(sort && { sort }) // 정렬이 있으면 포함
        };
        const res = await adminApis.getAllChannel(searchParams, options);

        setRows(res.content);
        setTotalCount(res?.totalElements || 0);
        setTotalPages(res?.totalPages || 0);
      } catch (err) {
        console.error("❌ 채널 목록 조회 실패:", err);
        setRows([]);
        setTotalCount(0);
        setTotalPages(0);
      }
    },
    [searchParams]
  );

  // ✅ 2. 첫 마운트 시 초기 검색 조건 설정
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
      union: "",
      activeYn: undefined,
      channelGradeName: undefined
    };
    setSearchParams(initialSearchParams);
  }, []);

  // ✅ 3. 검색 버튼 클릭 시
  const handleSearch = () => {
    setCurrentPage(1); // 검색 시 첫 페이지로
    setSortString(null); // 정렬 초기화

    // 현재 화면의 입력값으로 검색 조건 업데이트
    const currentSearchParams = {
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      union: union,
      activeYn: activeYn === "전체" ? undefined : activeYn,
      channelGradeName: channelGradeName === "전체" ? undefined : channelGradeName
    };
    setSearchParams(currentSearchParams);
    // useEffect가 자동으로 데이터 조회
  };

  // searchParams가 변경되면 데이터 조회
  useEffect(() => {
    if (searchParams) {
      fetchChannelList(currentPage, sortString);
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

  return (
    <Stack sx={{ height: "100%", overflow: "hidden", flex: 1 }}>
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
          {/* 검색영역 */}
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

                <AdminTextFiled value={union} onChange={e => setUnion(e.target.value)} />

                {/* 버튼 영역 */}
                <Stack direction={"row"} spacing={"12px"}>
                  <AdminButton width="80px" type="search" onClick={handleSearch} text="검색" />
                  <AdminButton type="reset" width="80px" onClick={handleParameterReset} text="초기화" />
                </Stack>

                <AdminSelect value={channelGradeName} onChange={e => setChannelGradeName(e.target.value)} items={gradeOptions} />

                <AdminSelect value={activeYn} onChange={e => setActiveYn(e.target.value)} items={activeOptions} />
              </Stack>
            </Stack>
          </Stack>
          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack direction={"row"} sx={{ minHeight: "32px", alignItems: "center", justifyContent: "space-between" }}>
              <Typography sx={{ ...theme.typography.variable.smMedium130, color: theme.palette.etc.text7 }}>
                총 채널 수 : {rows.length}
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
                columns={[
                  // { key: "checkbox", label: <Checkbox />, flex: 0.3, type: "checkbox" },
                  {
                    key: "channelName",
                    label: "채널명",
                    flex: 1.8,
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
                    key: "recentPostAt",
                    label: "최근 게시물 업로드 일자",
                    flex: 1.4,
                    // isLink: true,
                    sortable: true
                    // onClick={}
                  },
                  { key: "subscribeCount", label: "구독자 수", flex: 0.7, sortable: true },
                  { key: "postCount", label: "게시글 수", flex: 0.7, sortable: true },
                  { key: "createAt", label: "생성일", flex: 1.2, sortable: true },
                  { key: "channelGradeName", label: "채널등급", flex: 1 },
                  {
                    key: "activeYn",
                    label: "활동/정지",
                    flex: 0.8,
                    renderCell: row => (
                      <CustomSwitchToggle
                        checked={row["activeYn"] === "Y"}
                        onChange={async val => {
                          const newStatus = val === "Y" ? "Y" : "N";
                          // ✅ 1. API 요청
                          try {
                            await adminApis.updateActiveChannel(row.channelId, newStatus);
                            // devLog("info", "활동/정지 상태 변경됨", {
                            //   id: row.channelId,
                            //   status: newStatus
                            // });

                            // ✅ 2. 상태 업데이트
                            setRows(prev => prev.map(r => (r.channelId === row.channelId ? { ...r, activeYn: newStatus } : r)));
                          } catch (err) {
                            devLog("error", "활동/정지 상태 변경 실패", err);
                          }
                        }}
                      />
                    )
                  },
                  {
                    key: "popularYn",
                    label: "인기채널",
                    flex: 0.8,
                    renderCell: row => (
                      <CustomSwitchToggle
                        checked={row["popularYn"] === "Y"}
                        onChange={async val => {
                          const newStatus = val === "Y" ? "Y" : "N";
                          try {
                            await adminApis.updatePopularChannel(row.channelId, newStatus);
                            // devLog("info", "인기채널 상태 변경됨", {
                            //   id: row.channelId,
                            //   status: newStatus
                            // });
                            setRows(prev => prev.map(r => (r.channelId === row.channelId ? { ...r, popularYn: newStatus } : r)));
                          } catch (err) {
                            devLog("error", "인기채널 상태 변경 실패", err);
                          }
                        }}
                      />
                    )
                  },
                  {
                    key: "recommendYn",
                    label: "추천채널",
                    flex: 0.8,
                    renderCell: row => (
                      <CustomSwitchToggle
                        checked={row["recommendYn"] === "Y"}
                        onChange={async val => {
                          const newStatus = val === "Y" ? "Y" : "N";
                          try {
                            await adminApis.updateRecommendedChannel(row.channelId, newStatus);
                            // devLog("info", "추천채널 상태 변경됨", {
                            //   id: row.channelId,
                            //   status: newStatus
                            // });
                            setRows(prev =>
                              prev.map(r => (r.channelId === row.channelId ? { ...r, recommendYn: newStatus } : r))
                            );
                          } catch (err) {
                            devLog("error", "추천채널 상태 변경 실패", err);
                          }
                        }}
                      />
                    )
                  },

                  { key: "modifyAt", label: "최종조치일", flex: 1 }
                ]}
                rows={rows || []}
              />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
