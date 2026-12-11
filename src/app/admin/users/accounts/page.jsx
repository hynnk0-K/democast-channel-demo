"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import {
  AdminButton,
  AdminDataTable,
  AdminDatePicker,
  AdminSelect,
  AdminTextFiled,
  CustomSelectBox,
  CustomSwitchToggle
} from "@/app/admin/_components";
import { UserInfoModal } from "@/app/admin/users/accounts/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import "dayjs/locale/ko";

import { devLog } from "@/utils/log";

export default function AccountsPage() {
  const theme = useTheme();
  dayjs.locale("ko");

  // parameter 관리
  const [from, setFrom] = useState(dayjs().startOf("month"));
  const [to, setTo] = useState(dayjs());
  const [union, setUnion] = useState("");
  const [selectedModifyAt, setSelectedModifyAt] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("전체");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const handleOpenUserModal = (userId, modifyAt) => {
    setSelectedModifyAt(modifyAt);
    setSelectedUserId(userId);
    setIsUserModalOpen(true);
  };
  const handleCloseUserModal = () => {
    setIsUserModalOpen(false);
    setSelectedUserId("");
    setSelectedModifyAt("");
  };

  const handleParameterReset = () => {
    const today = dayjs();
    const startOfMonth = today.startOf("month");

    setFrom(startOfMonth);
    setTo(today);
    setUnion("");
    setSelectedGrade("전체");
    // 초기화 시 화면의 입력값만 초기화하고, 실제 검색 조건(searchParams)은 유지
    // 검색 버튼을 누르기 전까지는 이전 검색 조건으로 데이터를 조회함
  };

  // selector option
  const permissionOption = [
    { label: "일반구독회원", value: "nomal", grade: 1 },
    { label: "프라임구독회원", value: "prime", grade: 2 }
  ];

  // data 관리
  const [rows, setRows] = useState([]);

  // 서버 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0); // 초기값 0으로 수정
  const [totalPages, setTotalPages] = useState(0);
  const [rowsPerPage] = useState(10);
  const [sortString, setSortString] = useState(null); // "createAt,DESC" 형식

  // 실제 검색에 사용되는 파라미터 (검색 버튼을 눌렀을 때만 업데이트)
  const [searchParams, setSearchParams] = useState(null);

  // 검색조건 Selector 핸들러
  const handleGradeChange = e => {
    setSelectedGrade(e.target.value);
  };

  const userType = useMemo(
    () => [
      {
        key: "total",
        label: "전체",
        value: "전체",
        gradeName: ""
      },
      {
        key: "nomal",
        label: "일반구독회원",
        value: "일반구독회원",
        gradeName: "nomal"
      },
      {
        key: "prime",
        label: "프라임구독회원",
        value: "프라임구독회원",
        gradeName: "prime"
      },
      {
        key: "ban",
        label: "정지회원",
        value: "정지회원",
        gradeName: "ban"
      }
    ],
    []
  );

  // Todo : endpoint 변경 필요 : account 엔드포인트 변경 필요(paging 처리 통합)
  // 데이터 조회 함수 (페이징 옵션 포함)
  const fetchAccountsList = useCallback(
    async (page, sort) => {
      try {
        // searchParams state를 사용 (검색 버튼을 눌렀을 때만 업데이트됨)
        if (!searchParams) {
          return; // 검색 조건이 없으면 조회하지 않음
        }

        // 페이징 옵션 생성
        const options = {
          size: rowsPerPage,
          page: page - 1, // AdminDataTable은 1부터, API는 0부터 시작
          ...(sort && { sort }) // 정렬이 있으면 포함
        };

        // searchAccount와 getAccount는 동일한 함수이므로 항상 getAccount 사용
        const response = await adminApis.getAccount(searchParams, options);

        // Spring Page 응답 구조 처리
        // 응답 구조: { content: [...], totalElements: number, totalPages: number, ... }
        if (response?.content && Array.isArray(response.content)) {
          // Spring Page 응답
          setRows(response.content);
          setTotalCount(response.totalElements || 0);
          setTotalPages(response.totalPages || 0);
        } else if (response?.data?.content && Array.isArray(response.data.content)) {
          // 중첩된 응답 구조 (response.data.content)
          setRows(response.data.content);
          setTotalCount(response.data.totalElements || 0);
          setTotalPages(response.data.totalPages || 0);
        } else if (Array.isArray(response)) {
          // 일반 배열 응답 (페이징 없을 때)
          setRows(response);
          setTotalCount(response.length);
          setTotalPages(Math.ceil(response.length / rowsPerPage));
        } else {
          setRows([]);
          setTotalCount(0);
          setTotalPages(0);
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
      union,
      gradeName: userType.find(item => item.value === selectedGrade)?.gradeName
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
      union: "",
      gradeName: ""
    };
    setSearchParams(initialSearchParams);
  }, []);

  // searchParams, currentPage, sortString이 변경되면 데이터 조회
  useEffect(() => {
    if (searchParams) {
      fetchAccountsList(currentPage, sortString);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, currentPage, sortString]);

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

                <AdminSelect value={selectedGrade} onChange={handleGradeChange} items={userType} />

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
          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack direction={"row"} sx={{ minHeight: "32px", alignItems: "center", justifyContent: "space-between" }}>
              <Typography sx={{ ...theme.typography.variable.smMedium130, color: theme.palette.etc.text7 }}>
                총 회원 수 : {totalCount}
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
                    key: "userName",
                    label: "아이디",
                    flex: 1,
                    isLink: true,
                    onClick: row => {
                      handleOpenUserModal(row.userId, row.modifyAt);
                    }
                  },
                  {
                    key: "displayName",
                    label: "필명",
                    flex: 1,
                    isLink: true,
                    onClick: row => {
                      handleOpenUserModal(row.userId, row.modifyAt);
                    }
                  },
                  {
                    key: "createAt",
                    label: "가입일",
                    flex: 1,
                    sortable: true
                  },
                  {
                    key: "gradeName",
                    label: "등급",
                    flex: 0.5,
                    renderCell: row => (
                      <CustomSelectBox
                        value={row.gradeName ?? ""} // 초기값이 null일 수 있으니 기본값 처리
                        options={permissionOption}
                        onChange={async newValue => {
                          const matched = permissionOption.find(opt => opt.value === newValue);
                          if (!matched) return;

                          try {
                            const res = await adminApis.updateAccountGrade(row.userId, matched.grade);
                            if (res) {
                              setRows(prev => prev.map(r => (r.userId === row.userId ? { ...r, gradeName: newValue } : r)));
                            }
                          } catch (err) {
                            devLog("error", "등급 변경 실패", err);
                          }
                        }}
                      />
                    )
                  },
                  { key: "modifyAt", label: "최근업데이트", flex: 1, sortable: true },
                  { key: "modifyId", label: "업데이트관리자", flex: 0.5 },
                  {
                    key: "banYn",
                    label: "영구정지",
                    flex: 0.5,
                    renderCell: row => (
                      <CustomSwitchToggle
                        checked={row["banYn"] === "Y"}
                        onChange={async val => {
                          const newStatus = val === "Y" ? "Y" : "N";

                          try {
                            await adminApis.updateAccountStatus(row.userId, newStatus);

                            // ✅ 현재 화면 데이터 갱신
                            setRows(prev => prev.map(r => (r.userId === row.userId ? { ...r, banYn: newStatus } : r)));
                          } catch (err) {
                            devLog("error", "영구정지 상태 변경 실패", err);
                          }
                        }}
                      />
                    )
                  }
                ]}
                rows={rows || []}
              />
            </Stack>
          </Stack>
        </Stack>
        <UserInfoModal
          open={isUserModalOpen}
          onClose={handleCloseUserModal}
          selectedUserId={selectedUserId}
          recentUpdate={selectedModifyAt}
        />
      </Stack>
    </Stack>
  );
}
