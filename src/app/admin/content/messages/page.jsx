"use client";

import { useCallback, useEffect, useState } from "react";

import { Checkbox, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { CustomSwitchToggle } from "@/app/admin/_components";
import { AdminButton, AdminDataTable, AdminDatePicker, AdminSelect, AdminTextFiled } from "@/app/admin/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import useSnackbarStore from "@/store/snackbarStore";

import { AdminSendMessageModal } from "../../_components";

export default function MessagePage() {
  const theme = useTheme();
  dayjs.locale("ko");
  const { showSnackbar } = useSnackbarStore.getState();
  const [messageState, setMessageState] = useState(false);

  // parameter 관리
  const [from, setFrom] = useState(dayjs().startOf("month"));
  const [to, setTo] = useState(dayjs());
  const [union, setUnion] = useState("");
  const [checkedRows, setCheckedRows] = useState([]);

  const handleParameterReset = () => {
    setTo(dayjs());
    setFrom(dayjs().startOf("month"));
    setUnion("");
    // 초기화 시 화면의 입력값만 초기화하고, 실제 검색 조건(searchParams)은 유지
    // 검색 버튼을 누르기 전까지는 이전 검색 조건으로 데이터를 조회함
  };

  // selector option
  const sortOption = [
    { value: "createAt,DESC", label: "최신순" },
    { value: "createAt,ASC", label: "오래된순" }
  ];

  // data 관리
  const [rows, setRows] = useState([]);

  // 서버 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0); // 초기값 0으로 수정
  const [totalPages, setTotalPages] = useState(0);
  const [rowsPerPage] = useState(10);
  const [sortString, setSortString] = useState("createAt,DESC"); // "createAt,DESC" 형식

  // 실제 검색에 사용되는 파라미터 (검색 버튼을 눌렀을 때만 업데이트)
  const [searchParams, setSearchParams] = useState(null);

  // 페이지 변경 핸들러
  const handlePageChange = (newPage, _size, _sort) => {
    setCurrentPage(newPage);
    setCheckedRows([]);
    // useEffect가 자동으로 데이터 조회
  };

  // 정렬 변경 핸들러
  const handleSortChange = sort => {
    setSortString(sort);
    setCheckedRows([]);
    // useEffect가 자동으로 데이터 조회
  };

  const fetchMessageList = useCallback(
    async (page, sort) => {
      try {
        if (!searchParams) {
          return;
        }

        const options = {
          size: rowsPerPage,
          page: page - 1,
          ...(sort && { sort })
        };

        const response = await adminApis.getMessageList(searchParams, options);
        setRows(response.content);
        setTotalCount(response?.totalElements || 0);
        setTotalPages(response?.totalPages || 0);
        setCheckedRows([]);
      } catch (err) {
        console.error("❌ 메시지 목록 불러오기 실패", err);
      }
    },
    [searchParams]
  );

  const handleSearch = () => {
    setCurrentPage(1); // 검색 시 첫 페이지로

    setCheckedRows([]);
    // 현재 화면의 입력값으로 검색 조건 업데이트
    const currentSearchParams = {
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      union
    };
    setSearchParams(currentSearchParams);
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
    setCheckedRows([]);
    setSearchParams(initialSearchParams);
  }, []);

  // searchParams, currentPage, sortString이 변경되면 데이터 조회
  useEffect(() => {
    if (searchParams) {
      fetchMessageList(currentPage, sortString);
      setCheckedRows([]);
    }
  }, [searchParams, currentPage, sortString]);

  const handleWarnMessage = async () => {
    if (checkedRows.length === 0) {
      showSnackbar("경고할 메시지를 선택해주세요.", "warning");
      return;
    }

    const chatIds = checkedRows.map(row => row.chatId);

    try {
      await adminApis.warningMessage(chatIds);
      showSnackbar("메시지가 경고되었습니다.", "success");
      setCheckedRows([]);
    } catch (err) {
      console.error("❌ 메시지 경고 실패:", err);
      showSnackbar("메시지 경고 중 오류 발생", "error");
    }
  };

  return (
    <>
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

                  <AdminTextFiled value={union} onChange={e => setUnion(e.target.value)} />
                </Stack>
                {/* 버튼 영역 */}
                <Stack direction={"row"} spacing={"12px"}>
                  <AdminButton width="80px" type="search" onClick={handleSearch} text="검색" />
                  <AdminButton
                    type="reset"
                    width="80px"
                    onClick={() => {
                      // 날짜 초기화
                      handleParameterReset();
                    }}
                    text="초기화"
                  />
                </Stack>
              </Stack>
            </Stack>
            {/* 중간 버튼 영역 */}
            <Stack spacing={1}>
              <Stack direction="row" justifyContent="space-between">
                <Stack direction="row" spacing={1}>
                  <AdminButton width="80px" type="search" onClick={handleWarnMessage} text="경고알림" />
                </Stack>
                <Stack direction="row" spacing={1}>
                  <AdminButton width="80px" type="search" onClick={() => setMessageState(true)} text="메세지쓰기" />
                  <AdminSelect value={sortString} onChange={e => handleSortChange(e.target.value)} items={sortOption} />
                </Stack>
              </Stack>
            </Stack>
            <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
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
                    { key: "checkbox", label: <Checkbox />, flex: 0.3, type: "checkbox" },
                    { key: "chatId", label: "번호", flex: 1 },
                    { key: "message", label: "내용", flex: 3 },
                    { key: "sender", label: "보낸필명", flex: 2 },
                    { key: "receiver", label: "받은필명", flex: 2 },
                    { key: "sendAt", label: "등록일", flex: 1.2 },
                    {
                      key: "banYn",
                      label: "영구정지",
                      flex: 1,
                      renderCell: row => (
                        <CustomSwitchToggle
                          checked={row["banYn"] === "Y"}
                          onChange={async val => {
                            const newStatus = val === "Y" ? "Y" : "N"; // true → Y, false → N
                            const params = { userId: row.userId, banYn: newStatus };

                            try {
                              const res = await adminApis.patchMessageBlockYn(params);

                              if (res.data.returnCode === 200) {
                                // 성공 시 로컬 상태 업데이트
                                fetchMessageList(currentPage, sortString);
                              } else {
                                showSnackbar("차단 상태 변경에 실패했습니다.", "error");
                              }
                            } catch (error) {
                              console.error("❌ 차단 상태 변경 실패:", error);
                              showSnackbar("차단 요청 중 오류가 발생했습니다.", "error");
                            }
                          }}
                        />
                      )
                    }
                  ]}
                  rows={rows || []}
                  onSelectedRowsChange={setCheckedRows}
                />
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
      <AdminSendMessageModal open={messageState} onClose={() => setMessageState(false)} />
    </>
  );
}
