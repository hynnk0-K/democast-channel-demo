"use client";

import { useCallback, useEffect, useState } from "react";

import { Box, Checkbox, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { CustomSelectBox } from "@/app/admin/_components";
import { AdminButton, AdminDataTable, AdminDatePicker, AdminTextFiled } from "@/app/admin/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import minMax from "dayjs/plugin/minMax";

import useSnackbarStore from "@/store/snackbarStore";

dayjs.extend(minMax);

export default function PaymentPage() {
  const theme = useTheme();
  const { showSnackbar } = useSnackbarStore.getState();
  const [fromYearMon, setFromYearMon] = useState(dayjs("2025-01"));
  const [toYearMon, setToYearMon] = useState(dayjs("2025-01"));
  const [union, setUnion] = useState("");

  const [rows, setRows] = useState([]);
  const [checkedRows, setCheckedRows] = useState([]);
  const [modifiedRows, setModifiedRows] = useState([]);

  const [rowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [sortString, setSortString] = useState(null);
  const [searchParams, setSearchParams] = useState(null);

  const paymentOptions = [
    { value: "필진", label: "필진" },
    { value: "DEMOTV", label: "데모캐스트TV" },
    { value: "ETC", label: "기타" }
  ];

  const handleParameterReset = () => {
    const now = dayjs();

    const to = now.startOf("month");
    const from = now.subtract(1, "month").startOf("month");

    setFromYearMon(from);
    setToYearMon(to);
    setUnion("");

    setCurrentPage(1);
    setSortString(null);
    setCheckedRows([]);

    setSearchParams({
      fromYearMon: from.format("YYYYMM"),
      toYearMon: to.format("YYYYMM"),
      union: ""
    });
  };

  const handlePageChange = (newPage, _size, _sort) => {
    setCurrentPage(newPage);
    setCheckedRows([]);
  };

  const fetchPaymentList = useCallback(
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
        const res = await adminApis.getSettlementList(searchParams, options);
        setRows(res.content);
        setTotalCount(res?.totalElements || 0);
        setModifiedRows(
          res.content.map(row => ({
            rowNum: row.rowNum,
            payoutRatio: row.payoutRatio ?? "",
            payoutAmount: row.payoutAmount ?? 0,
            payoutType: row.payoutType ?? "필진"
          }))
        );
      } catch (err) {
        console.error("지급 대행 목록 조회 실패:", err);
        setRows([]);
        setTotalCount(0);
      }
    },
    [rowsPerPage, searchParams]
  );

  useEffect(() => {
    const now = dayjs();

    const to = now.startOf("month");
    const from = now.subtract(1, "month").startOf("month");

    setFromYearMon(from);
    setToYearMon(to);

    setSearchParams({
      fromYearMon: from.format("YYYYMM"),
      toYearMon: to.format("YYYYMM"),
      union: ""
    });
  }, []);

  useEffect(() => {
    if (searchParams) {
      fetchPaymentList(currentPage, sortString);
    }
  }, [searchParams, currentPage, sortString]);

  //   검색 버튼
  const handleSearch = () => {
    setCurrentPage(1);
    setSortString(null);
    setCheckedRows([]);

    const currentSearchParams = {
      fromYearMon: fromYearMon.format("YYYYMM"),
      toYearMon: toYearMon.format("YYYYMM"),
      union: union
    };
    setSearchParams(currentSearchParams);
  };

  const calcPayoutAmount = (salesAmount, ratio) => {
    if (!salesAmount || !ratio) return 0;
    return Math.floor((salesAmount * ratio) / 100);
  };

  const handlePayoutRatioChange = (rowNum, value) => {
    const ratio = value.replace(/[^0-9]/g, "");
    const today = dayjs().format("YYYY.MM.DD");

    setModifiedRows(prev =>
      prev.map(row => {
        if (row.rowNum !== rowNum) return row;

        const origin = rows.find(r => r.rowNum === rowNum);
        const payoutAmount = calcPayoutAmount(origin?.payAmount, Number(ratio));

        return {
          ...row,
          payoutRatio: Number(ratio),
          payoutAmount,
          settlementDate: today
        };
      })
    );
  };

  const handlePayoutTypeChange = (rowNum, value) => {
    setModifiedRows(prev => prev.map(row => (row.rowNum === rowNum ? { ...row, payoutType: value } : row)));
  };

  const getModifiedRow = rowNum => modifiedRows.find(r => r.rowNum === rowNum);

  const handleSettlementPost = async () => {
    if (checkedRows.length === 0) {
      showSnackbar("데이터를 선택해주세요.", "warning");
      return;
    }

    const requestBody = checkedRows.map(row => {
      const modified = modifiedRows.find(m => m.rowNum === row.rowNum);

      return {
        yearMon: row.yearMon,
        userId: row.userId,
        channelId: row.channelId,
        salesAmount: row.salesAmount ?? 0,
        payoutRatio: modified?.payoutRatio,
        payoutType: modified?.payoutType,
        paymentFee: row.paymentFee ?? 0,
        platformFee: row.platformFee ?? 0,
        payoutAmount: modified?.payoutAmount
      };
    });

    try {
      const res = await adminApis.saveSettlement(requestBody);
      if (res.returnCode === 200) {
        showSnackbar("환불 금액이 저장되었습니다.", "success");
        setCheckedRows([]);
        fetchPaymentList(currentPage, sortString);
      }
    } catch (err) {
      console.error(err);
      showSnackbar("환불 금액 저장 실패하였습니다.", "error");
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
                      <AdminDatePicker
                        value={fromYearMon}
                        onChange={newValue => setFromYearMon(newValue)}
                        format="YYYY.MM"
                        mode="month"
                      />
                      <Typography sx={{ fontSize: "0.75rem", fontWeight: 400 }}>~</Typography>
                      <AdminDatePicker
                        value={toYearMon}
                        onChange={newValue => setToYearMon(newValue)}
                        format="YYYY.MM"
                        mode="month"
                      />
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
              <AdminButton width="90px" type="search" onClick={handleSettlementPost} text="지급 대행 저장" />
              <AdminButton
                width="110px"
                type="reset"
                text="목록 엑셀 다운로드"
                onClick={async () => {
                  await adminApis.getExcelSettlement({
                    fromYearMon: fromYearMon.format("YYYYMM"),
                    toYearMon: toYearMon.format("YYYYMM")
                  });
                }}
              />
            </Stack>
          </Stack>
          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack sx={{ flex: 1, overflow: "hidden" }}>
              <AdminDataTable
                rowKey="channelId"
                serverPagination={true}
                currentPage={currentPage}
                totalCount={totalCount}
                rowsPerPage={rowsPerPage}
                onPageChange={handlePageChange}
                columns={[
                  {
                    key: "checkbox",
                    label: <Checkbox />,
                    flex: 0.3,
                    type: "checkbox"
                  },
                  {
                    key: "displayName",
                    label: "필명",
                    flex: 1
                  },
                  {
                    key: "channelName",
                    label: "채널명",
                    flex: 1
                  },
                  {
                    key: "payAmount",
                    label: "매출",
                    flex: 1,
                    renderCell: row => {
                      return row.payAmount ? (
                        <Typography sx={theme => ({ ...theme.typography.adminGridRow, color: theme.palette.etc.text5 })}>
                          {`${row.payAmount.toLocaleString("ko-KR")}원`}
                        </Typography>
                      ) : (
                        <Typography sx={theme => ({ ...theme.typography.adminGridRow, color: theme.palette.etc.text5 })}>
                          0원
                        </Typography>
                      );
                    }
                  },
                  {
                    key: "payoutRatio",
                    label: "지급비율(%)(수기입력)",
                    flex: 1,
                    renderCell: row => {
                      const modified = getModifiedRow(row.rowNum);

                      return (
                        <AdminTextFiled
                          value={modified?.payoutRatio ?? ""}
                          onChange={e => handlePayoutRatioChange(row.rowNum, e.target.value)}
                          placeholder="0"
                          hideIcon
                        />
                      );
                    }
                  },
                  {
                    key: "payoutType",
                    label: "지급구분",
                    flex: 0.5,
                    renderCell: row => {
                      const modified = getModifiedRow(row.rowNum);

                      return (
                        <CustomSelectBox
                          value={modified?.payoutType ?? "필진"}
                          options={paymentOptions}
                          onChange={value => handlePayoutTypeChange(row.rowNum, value)}
                        />
                      );
                    }
                  },
                  {
                    key: "payoutAmount",
                    label: "지급금액",
                    flex: 1,
                    renderCell: row => {
                      const modified = getModifiedRow(row.rowNum);
                      const amount = modified?.payoutAmount ?? 0;

                      return (
                        <Typography sx={theme => theme.typography.adminGridRow}>{amount.toLocaleString("ko-KR")}원</Typography>
                      );
                    }
                  },
                  { key: "settlementDate", label: "정산일시", flex: 0.5 }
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
