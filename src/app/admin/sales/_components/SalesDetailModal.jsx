"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { Box, Modal, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminButton, AdminDataTable } from "@/app/admin/_components";
import { X } from "lucide-react";

export default function ProductDetailModal({ open, onClose, productCategory, data, from, to }) {
  const theme = useTheme();
  const [rows, setRows] = useState([]);

  const [rowsPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const fetchRefundList = useCallback(
    async (params, page) => {
      try {
        const options = {
          size: rowsPerPage,
          page: page - 1,
          sort: "lastPaymentAt,DESC"
        };
        const res = await adminApis.getSalesDetailList(params, options);

        setRows(res.content);
        setTotalCount(res?.totalElements || 0);
      } catch (err) {
        console.error("매출 관리 상세 조회 실패:", err);
        setRows([]);
      }
    },
    [productCategory]
  );
  useEffect(() => {
    if (open) {
      setCurrentPage(1);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (productCategory) {
      fetchRefundList(
        {
          from,
          to,
          productCategory,
          productType: data.productType,
          subscriptionType: data.subscriptionType
        },
        currentPage
      );
    }
  }, [open, productCategory, currentPage]);

  const handlePageChange = (newPage, _size, _sort) => {
    setCurrentPage(newPage);
  };

  const detailTotalSalesAmount = useMemo(() => {
    return rows.reduce((sum, row) => {
      return sum + (Number(row.totalOrderAmt) || 0);
    }, 0);
  }, [rows]);

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={theme => ({
          width: "90%",
          height: "90%",
          bgcolor: theme.palette.background.default,
          mx: "auto",
          my: "5vh",
          px: "30px",
          pt: "25px",
          pb: "20px",
          display: "flex",
          flexDirection: "column",
          borderRadius: 2
        })}
      >
        <Stack spacing={"12px"} sx={{ height: "100%" }}>
          <Stack direction={"row"} justifyContent={"space-between"} alignItems="center" sx={{ minHeight: 0, flexShrink: 0 }}>
            <Typography fontSize="1rem" fontWeight={500}>
              {`상품 ${data?.productTypeName}`}
            </Typography>
            <Box
              onClick={onClose}
              sx={{
                width: 32,
                height: 32,
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": {
                  bgcolor: theme.palette.gray?.G12 || "#f7f7f7"
                }
              }}
            >
              <X size={20} stroke={theme.palette.etc?.text7 || "#666"} />
            </Box>
          </Stack>
          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Box sx={{ marginLeft: "auto" }}>
              <AdminButton
                width="110px"
                type="reset"
                text="목록 엑셀 다운로드"
                onClick={async () => {
                  await adminApis.getExcelSalesDetail({
                    productCategory: data.productCategory,
                    productType: data.productType,
                    subscriptionType: data.subscriptionType
                  });
                }}
              />
            </Box>

            <Stack
              sx={{
                flex: 1,
                overflow: "hidden"
              }}
            >
              <AdminDataTable
                serverPagination={true}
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
                      const isTotalRow = row.userId === null;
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
                  { key: "userName", label: "회원 ID", flex: 1 },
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
                    key: "totalOrderAmt",
                    label: "총 결제금액",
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
                  { key: "lastPaymentAt", label: "마지막 결제일시", flex: 1 },
                  {
                    key: "detailTotalSales",
                    label: "총금액",
                    flex: 1,
                    renderCell: row => {
                      if (row.userId !== null) return null;

                      return (
                        <Typography
                          sx={theme => ({
                            ...theme.typography.adminGridRow,
                            fontWeight: 700
                          })}
                        >
                          {detailTotalSalesAmount.toLocaleString("ko-KR")}원
                        </Typography>
                      );
                    }
                  }
                ]}
                rows={rows || []}
              />
            </Stack>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
}
