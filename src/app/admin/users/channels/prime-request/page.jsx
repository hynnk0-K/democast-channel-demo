"use client";

import { useCallback, useEffect, useState } from "react";

import { Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminButton, AdminDatePicker, AdminSelect, AdminTextFiled } from "@/app/admin/_components";
import { PrimeRequestTable } from "@/app/admin/users/channels/prime-request/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import useSnackbarStore from "@/store/snackbarStore";

export default function PrimeRequestPage() {
  const theme = useTheme();
  dayjs.locale("ko");
  const { showSnackbar } = useSnackbarStore.getState();

  const [status, setStatus] = useState("전체");
  const [from, setFrom] = useState(dayjs().startOf("month"));
  const [to, setTo] = useState(dayjs());
  const [union, setUnion] = useState("");

  const handleParameterReset = () => {
    setStatus("전체");
    setTo(dayjs());
    setFrom(dayjs().startOf("month"));
    setUnion("");
  };

  const statusOptions = [
    { label: "전체", value: "전체" },
    { label: "승인", value: "승인" },
    { label: "반려", value: "반려" },
    { label: "대기", value: "대기" },
    { label: "정지", value: "정지" }
  ];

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

  // 페이지 변경 핸들러
  const handlePageChange = (newPage, _size, _sort) => {
    setCurrentPage(newPage);
    // useEffect가 자동으로 데이터 조회
  };

  // // 정렬 변경 핸들러
  // const handleSortChange = sort => {
  //   setSortString(sort);
  //   // useEffect가 자동으로 데이터 조회
  // };

  const handleChange = event => {
    setStatus(event.target.value);
  };

  // ✅ 1. 전체 채널 목록 조회 함수
  const fetchPrimeRequestList = useCallback(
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
        const res = await adminApis.getPrimeRequestUser(searchParams, options);

        setRows(res.content);
        setTotalCount(res?.totalElements || 0);
        setTotalPages(res?.totalPages || 0);
      } catch (err) {
        console.error("❌ 프라임채널 신청한 유저 목록 조회 실패:", err);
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
      status: status === "전체" ? "" : status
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
      status: status === "전체" ? "" : status
    };
    setSearchParams(currentSearchParams);
    // useEffect가 자동으로 데이터 조회
  };

  // searchParams가 변경되면 데이터 조회
  useEffect(() => {
    if (searchParams) {
      fetchPrimeRequestList(currentPage, sortString);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, currentPage, sortString]);

  const handleStatusChange = async (row, status) => {
    const payload = {
      id: row.id,
      userId: row.userId,
      resultYn: status
    };
    const res = await adminApis.updatePrimeRequestStatus(payload);
    if (res) {
      if (res.data.returnCode === 500) {
        showSnackbar(res.data.returnMessage, "error", true);
      }

      if (res.data === "변경됨" && res.status === 200) {
        showSnackbar(res.data, "success", true);
        fetchPrimeRequestList(currentPage, sortString);
      }

      if (res.status === 200 && res.data !== "변경됨" && res.data.returnMessage !== "변경됨") {
        showSnackbar(res.data.returnMessage, "error", true);
      }
    } else {
      console.log("상태 변경 실패");
    }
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

                <AdminSelect value={status} onChange={handleChange} items={statusOptions} />

                <AdminTextFiled value={union} onChange={e => setUnion(e.target.value)} />
              </Stack>

              {/* 버튼 영역 */}
              <Stack direction={"row"} spacing={"12px"}>
                <AdminButton width="80px" type="search" onClick={handleSearch} text="검색" />
                <AdminButton width="80px" type="reset" onClick={handleParameterReset} text="초기화" />
              </Stack>
            </Stack>
          </Stack>

          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack direction={"row"} sx={{ minHeight: "32px", alignItems: "center", justifyContent: "space-between" }}>
              <Typography sx={{ ...theme.typography.variable.smMedium130, color: theme.palette.etc.text7 }}>
                조회된 채널 수 : {totalCount || 0}
              </Typography>
            </Stack>
            <Stack sx={{ flex: 1, overflow: "hidden" }}>
              <PrimeRequestTable
                rows={rows || []}
                rowsPerPage={rowsPerPage}
                currentPage={currentPage}
                totalCount={totalCount}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                handleStatusChange={handleStatusChange}
              />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
      {/* <SellerInfoModal open={isSellerModalOpen} onClose={closeSellerModal} /> */}
    </Stack>
  );
}
