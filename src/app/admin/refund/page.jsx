"use client";

import { useCallback, useEffect, useState } from "react";

import { Box, Checkbox, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import {
  AdminButton,
  AdminDataTable,
  AdminDatePicker,
  AdminSelect,
  AdminTextFiled,
  CardStatusText
} from "@/app/admin/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import useSnackbarStore from "@/store/snackbarStore";

export default function RefundPage() {
  const theme = useTheme();
  dayjs.locale("ko");
  const { showSnackbar } = useSnackbarStore.getState();

  // parameter 관리
  const [from, setFrom] = useState(dayjs().startOf("month"));
  const [to, setTo] = useState(dayjs());
  const [union, setUnion] = useState("");

  const handleParameterReset = () => {
    setTo(dayjs());
    setFrom(dayjs().startOf("month"));
    setUnion("");
    setCheckedRows([]);
    setModifiedRows([]);
  };

  // data 관리
  const [rows, setRows] = useState([]);
  const [checkedRows, setCheckedRows] = useState([]);

  // 수정 데이터 관리
  const [modifiedRows, setModifiedRows] = useState([]);

  // 서버 페이지네이션 상태
  const [rowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [sortString, setSortString] = useState(null);

  // 실제 검색에 사용되는 파라미터 (검색 버튼을 눌렀을 때만 업데이트)
  const [searchParams, setSearchParams] = useState(null);

  // 정렬 상태 관리
  const [selectedSort, setSelectedSort] = useState("requestAt,DESC");

  const sortOptions = [
    { value: "requestAt,DESC", label: "최신순" },
    { value: "requestAt,ASC", label: "오래된순" }
  ];

  const handlePageChange = (newPage, _size, _sort) => {
    setCurrentPage(newPage);
    setCheckedRows([]);
    setModifiedRows([]);
    // useEffect가 자동으로 데이터 조회
  };

  const handleSortChange = sort => {
    setSelectedSort(sort);
    setSortString(`${sort}`);
    setCheckedRows([]);
    setModifiedRows([]);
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
    setCheckedRows([]);
    setModifiedRows([]);
    setSearchParams(initialSearchParams);
  }, []);

  // searchParams, currentPage, sortString, selectedTab이 변경되면 데이터 조회
  useEffect(() => {
    if (searchParams) {
      fetchRefundList(currentPage, sortString);
      setCheckedRows([]);
      setModifiedRows([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, currentPage, sortString]);

  const fetchRefundList = useCallback(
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
        const res = await adminApis.getRefundList(searchParams, options);
        if (res?.content && Array.isArray(res.content)) {
          setRows(res.content);
          setModifiedRows(res.content.map(row => ({ refundId: row.refundId, refundAmt: row.refundAmt })));
          setTotalCount(res?.totalElements || 0);
        }
      } catch (err) {
        console.error("환불 목록 조회 실패:", err);
        setModifiedRows([]);
        setRows([]);
        setTotalCount(0);
      }
    },
    [rowsPerPage, searchParams]
  );

  //   검색 버튼
  const handleSearch = () => {
    setCurrentPage(1);
    setSortString(null);
    setCheckedRows([]);
    setModifiedRows([]);
    const currentSearchParams = {
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      union: union
    };
    setSearchParams(currentSearchParams);
  };

  // 천 단위 콤마 함수
  const formatNumberWithComma = value => {
    if (value === "" || value === null || value === undefined) return "";
    return Number(value).toLocaleString("ko-KR");
  };

  const removeComma = value => value.replace(/,/g, "");

  const handleRefundAmtChange = (refundId, value) => {
    const numericValue = removeComma(value).replace(/[^0-9]/g, "");

    // 기존 modifiedRows에서 해당 refundId 찾기
    setModifiedRows(prev => {
      const existingIndex = prev.findIndex(row => row.refundId === refundId);
      const modifiedRow = rows.find(row => row.refundId === refundId);

      if (existingIndex >= 0) {
        // 기존 수정 데이터 업데이트
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], refundAmt: numericValue };
        return updated;
      } else {
        // 새로운 수정 데이터 추가
        if (modifiedRow) {
          return [...prev, { ...modifiedRow, refundAmt: numericValue }];
        } else {
          return [...prev, { refundId: refundId, refundAmt: numericValue }];
        }
      }
    });
  };

  const searchModifiedRow = refundId => {
    const modifiedRow = modifiedRows.find(row => row.refundId === refundId);
    if (modifiedRow) {
      return modifiedRow.refundAmt;
    } else {
      return null;
    }
  };

  const handleRefundPost = async () => {
    if (checkedRows.length === 0) {
      showSnackbar("환불 데이터를 선택해주세요.", "warning", true);
      return;
    }

    const checkedRefundIds = checkedRows.map(row => row.refundId);

    const refundList = modifiedRows
      .filter(row => checkedRefundIds.includes(row.refundId))
      .map(row => ({
        refundId: row.refundId,
        refundAmt: Number(row.refundAmt)
      }));

    try {
      const res = await adminApis.requestRefund(refundList);
      if (res.returnCode === 200) {
        showSnackbar("환불 금액이 저장되었습니다.", "success", true);
        setCheckedRows([]);
        fetchRefundList(currentPage, sortString);
      }
    } catch (err) {
      console.error(err);
      showSnackbar("환불 금액 저장 실패하였습니다.", "error", true);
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
          {/* 검색영역 */}
          <Stack spacing={0.5}>
            <Typography sx={{ ...theme.typography.variable.smRegular120, color: theme.palette.etc.text6 }}>기간</Typography>
            <Stack direction={"row"} spacing={"15px"} alignItems={"center"}>
              <Stack direction={"row"} spacing={"24px"} alignItems={"center"}>
                <Stack direction={"row"}>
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
              </Stack>
            </Stack>
          </Stack>

          <Stack spacing={1}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
              <AdminButton width="90px" type="search" onClick={handleRefundPost} text="환불 금액 저장" />
              <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "12px" }}>
                <AdminButton
                  width="110px"
                  type="reset"
                  text="목록 엑셀 다운로드"
                  onClick={async () => {
                    await adminApis.getExcelRefund();
                  }}
                />
                <AdminSelect value={selectedSort} onChange={e => handleSortChange(e.target.value)} items={sortOptions} />
              </Box>
            </Stack>
          </Stack>

          {/* Table */}
          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack sx={{ flex: 1, overflow: "hidden" }}>
              <AdminDataTable
                serverPagination={true}
                currentPage={currentPage}
                totalCount={totalCount}
                rowsPerPage={rowsPerPage}
                onPageChange={handlePageChange}
                onSortChange={handleSortChange}
                columns={[
                  { key: "checkbox", label: <Checkbox />, flex: 0.3, type: "checkbox" },
                  {
                    key: "userName",
                    label: "ID",
                    flex: 1,
                    renderCell: row => (
                      <Typography
                        sx={{
                          ...theme.typography.adminGridRow,
                          color: theme.palette.etc.text5,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: "100%",
                          px: 2,
                          py: 1
                        }}
                      >
                        {row.userName}
                      </Typography>
                    )
                  },
                  {
                    key: "productTypeName",
                    label: "상품유형",
                    flex: 1
                  },
                  {
                    key: "paymentAt",
                    label: "결제일시",
                    flex: 1.2
                  },
                  {
                    key: "channelName",
                    label: "구독채널",
                    flex: 1,
                    renderCell: row => (
                      <Typography
                        sx={{
                          ...theme.typography.adminGridRow,
                          color: theme.palette.etc.text5,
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
                    key: "payAmount",
                    label: "금액",
                    flex: 1,
                    renderCell: row =>
                      row.payAmount ? (
                        <Typography sx={theme => ({ ...theme.typography.adminGridRow, color: theme.palette.etc.text5 })}>
                          {`${row.payAmount.toLocaleString("ko-KR")}원`}
                        </Typography>
                      ) : (
                        0
                      )
                  },
                  {
                    key: "requestAt",
                    label: "환불 승인 일자",
                    flex: 1.2
                  },
                  {
                    key: "refundAmt",
                    label: "환불금액(수기작성)",
                    flex: 1.2,
                    renderCell: row => {
                      const currentValue = searchModifiedRow(row.refundId) ?? row.refundAmt;
                      // 입력 중에도 콤마가 포함된 포맷팅된 값 표시
                      const displayValue =
                        currentValue === null || currentValue === undefined || currentValue === ""
                          ? ""
                          : formatNumberWithComma(currentValue);

                      return (
                        <AdminTextFiled
                          value={displayValue}
                          onChange={e => {
                            const inputValue = e.target.value;
                            // 콤마 제거 후 숫자만 추출
                            const numericValue = removeComma(inputValue).replace(/[^0-9]/g, "");
                            handleRefundAmtChange(row.refundId, numericValue);
                          }}
                          placeholder="0"
                          hideIcon={true}
                          disabled={row.refundStatus === "COMPLETED"}
                        />
                      );
                    }
                  },
                  {
                    key: "refundStatus",
                    label: "상담 완료 여부",
                    flex: 0.8,
                    renderCell: row => (
                      <CardStatusText
                        active={row.refundStatus && row.refundStatus === "COMPLETED"}
                        activeText="완료"
                        inactiveText="요청"
                      />
                    )
                  },
                  {
                    key: "refundAt",
                    label: "상담 완료",
                    flex: 1.2
                  },
                  {
                    key: "refundAdminName",
                    label: "상담 담당자",
                    flex: 1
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
  );
}
