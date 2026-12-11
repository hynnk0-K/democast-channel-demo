"use client";

import { useCallback, useEffect, useState } from "react";

import { Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminButton, AdminDataTable, AdminDatePicker, AdminTextFiled } from "@/app/admin/_components";
import { SalesDetailModal } from "@/app/admin/sales/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import minMax from "dayjs/plugin/minMax";

dayjs.extend(minMax);

export default function SalesPage() {
  const theme = useTheme();

  const [from, setFrom] = useState(dayjs("2025-01-01"));
  const [to, setTo] = useState(dayjs("2025-01-01"));
  const [union, setUnion] = useState("");

  const [rows, setRows] = useState([]);

  const [rowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchParams, setSearchParams] = useState(null);

  const [selProductCategory, setSelProductCategory] = useState(null);
  const [selectedData, setSelectedData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [statistics, setStatistics] = useState({
    totalSalesAmount: 0, // 총 매출
    thisMonthSalesAmount: 0, // 월 매출
    todaySalesAmount: 0 // 일 매출
  });

  const handleParameterReset = () => {
    const today = dayjs();
    const startOfMonth = today.startOf("month");

    setFrom(startOfMonth);
    setTo(today);

    setSearchParams({
      from: startOfMonth.format("YYYY-MM-DD"),
      to: today.format("YYYY-MM-DD"),
      union: ""
    });
  };

  const handleSearch = () => {
    setCurrentPage(1);

    const currentSearchParams = {
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      union: union
    };
    setSearchParams(currentSearchParams);
  };

  // 페이지 변경 핸들러
  const handlePageChange = (newPage, _size, _sort) => {
    setCurrentPage(newPage);
  };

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
        const res = await adminApis.getSalesList(searchParams, options);
        const resStatistics = await adminApis.getSaleStatistics();

        setStatistics(resStatistics[0]);
        setRows(res.content);
        setTotalCount(res?.totalElements || 0);
      } catch (err) {
        console.error("환불 목록 조회 실패:", err);
        setRows([]);
        setTotalCount(0);
      }
    },
    [rowsPerPage, searchParams]
  );

  useEffect(() => {
    const nowDate = dayjs().format("YYYY-MM-DD");
    const setDefaultDate = () => {
      setTo(dayjs(nowDate));
      setFrom(dayjs(nowDate).startOf("month"));
    };
    setDefaultDate();

    const initialSearchParams = {
      from: dayjs(nowDate).startOf("month").format("YYYY-MM-DD"),
      to: nowDate,
      union: ""
    };
    setSearchParams(initialSearchParams);
  }, []);

  useEffect(() => {
    if (searchParams) {
      fetchRefundList(currentPage);
    }
  }, [searchParams, currentPage]);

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

                  <Stack direction={"row"} spacing={"12px"}>
                    <AdminButton width="80px" type="search" onClick={handleSearch} text="검색" />
                    <AdminButton type="reset" width="80px" onClick={handleParameterReset} text="초기화" />
                  </Stack>
                </Stack>
              </Stack>
            </Stack>

            <Stack spacing={1}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
                <Typography sx={{ ...theme.typography.variable.smMedium130, color: theme.palette.etc.text7 }}>
                  데모캐스트 총 매출 : {statistics?.totalSalesAmount.toLocaleString("ko-KR")}원
                </Typography>

                <AdminButton
                  width="110px"
                  type="reset"
                  text="목록 엑셀 다운로드"
                  onClick={async () => {
                    await adminApis.getExcelSales();
                  }}
                />
              </Stack>
            </Stack>

            <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
              <Stack sx={{ flex: 1, overflow: "hidden" }}>
                <AdminDataTable
                  currentPage={currentPage}
                  totalCount={totalCount}
                  rowsPerPage={rowsPerPage}
                  onPageChange={handlePageChange}
                  columns={[
                    {
                      key: "id",
                      label: "No",
                      flex: 0.3,
                      renderCell: (row, index) => {
                        const isTotalRow = row.productTypeName === null;
                        if (isTotalRow) {
                          return (
                            <Typography sx={theme => ({ ...theme.typography.adminGridRow, color: theme.palette.etc.text5 })}>
                              합계
                            </Typography>
                          );
                        }
                        return (
                          <Typography sx={theme => ({ ...theme.typography.adminGridRow, color: theme.palette.etc.text5 })}>
                            {(currentPage - 1) * rowsPerPage + index + 1}
                          </Typography>
                        );
                      }
                    },
                    {
                      key: "productTypeName",
                      label: "상품유형",
                      flex: 1,
                      isLink: true,
                      onClick: row => {
                        if (row.productTypeName !== null) {
                          setSelProductCategory(row.productCategory);
                          setSelectedData(row);
                          setIsModalOpen(true);
                        }
                      }
                    },
                    {
                      key: "orderCount",
                      label: "건수",
                      flex: 1,
                      renderCell: row => {
                        return row.orderCount ? (
                          <Typography sx={theme => ({ ...theme.typography.adminGridRow, color: theme.palette.etc.text5 })}>
                            {`${row.orderCount.toLocaleString("ko-KR")}건`}
                          </Typography>
                        ) : (
                          0
                        );
                      }
                    },
                    {
                      key: "매출합계",
                      label: "매출합계",
                      flex: 1,
                      renderCell: row => {
                        return row.totalOrderAmt ? (
                          <Typography sx={theme => ({ ...theme.typography.adminGridRow, color: theme.palette.etc.text5 })}>
                            {`${row.totalOrderAmt.toLocaleString("ko-KR")}원`}
                          </Typography>
                        ) : (
                          0
                        );
                      }
                    },
                    {
                      key: "lastPaymentAt",
                      label: "마지막결제일시",
                      flex: 2,
                      renderCell: row =>
                        row.userId ? null : (
                          <Typography sx={theme => ({ ...theme.typography.adminGridRow, color: theme.palette.etc.text5 })}>
                            {row.lastPaymentAt}
                          </Typography>
                        )
                    },
                    {
                      key: "totalSalesAmount",
                      label: "총매출",
                      flex: 0.8,
                      renderCell: row => {
                        if (row.productTypeName !== null) return null;

                        return (
                          <Typography
                            sx={theme => ({
                              ...theme.typography.adminGridRow,
                              fontWeight: 700
                            })}
                          >
                            {statistics?.totalSalesAmount.toLocaleString("ko-KR")}원
                          </Typography>
                        );
                      }
                    }
                  ]}
                  rows={rows || []}
                  pagination={false}
                />
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
      <SalesDetailModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productCategory={selProductCategory}
        data={selectedData}
        from={from.format("YYYY-MM-DD")}
        to={to.format("YYYY-MM-DD")}
      />
    </>
  );
}
