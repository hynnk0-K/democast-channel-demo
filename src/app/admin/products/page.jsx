"use client";

import { useCallback, useEffect, useState } from "react";

import { Stack, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminButton, AdminDataTable, AdminTextFiled, CustomSwitchToggle } from "@/app/admin/_components";

import useSnackbarStore from "@/store/snackbarStore";

export default function ProductsPage() {
  const theme = useTheme();

  const { showSnackbar } = useSnackbarStore.getState();

  // data 관리
  const [rows, setRows] = useState([]);

  // 서버 페이지네이션 상태
  useEffect(() => {
    fetchProductList();
  }, []);

  const fetchProductList = useCallback(async () => {
    try {
      const res = await adminApis.getProducts();
      if (res?.content && Array.isArray(res.content)) {
        setRows(res.content);
      }
    } catch (err) {
      console.error("프라임엣지 상품 조회 실패:", err);
      setRows([]);
    }
  }, []);

  const formatNumberWithComma = value => {
    if (value === "" || value === null || value === undefined) return "";
    return Number(value).toLocaleString("ko-KR");
  };

  const handlePriceChange = (productId, value) => {
    const numericValue = value.replace(/,/g, "").replace(/[^0-9]/g, "");

    setRows(prev => prev.map(row => (row.productId === productId ? { ...row, discountPrice: numericValue } : row)));
  };

  const handleSaleYnChange = (productId, checked) => {
    setRows(prev => prev.map(row => (row.productId === productId ? { ...row, saleYn: checked } : row)));
  };

  const handleProductSave = async row => {
    const body = {
      productId: row.productId,
      discountPrice: Number(row.discountPrice),
      saleYn: row.saleYn
    };

    try {
      const res = await adminApis.saveProducts(body);
      if (res.returnCode === 200) {
        showSnackbar(`${row.productName} 상품이 수정되었습니다.`, "success", true);
        fetchProductList();
      }
    } catch (err) {
      console.error(err);
      showSnackbar(`${row.productName} 상품이 수정 실패하였습니다.`, "error");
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
          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack sx={{ flex: 1, overflow: "hidden" }}>
              <AdminDataTable
                columns={[
                  {
                    key: "productName",
                    label: "상품명",
                    flex: 1
                  },
                  {
                    key: "discountPrice",
                    label: "판매금액",
                    flex: 1,
                    renderCell: row => {
                      return (
                        <AdminTextFiled
                          value={formatNumberWithComma(row.discountPrice)}
                          onChange={e => handlePriceChange(row.productId, e.target.value)}
                          placeholder="0"
                          hideIcon
                        />
                      );
                    }
                  },
                  {
                    key: "saleYn",
                    label: "판매여부",
                    flex: 1,
                    flex: 0.5,
                    renderCell: row => (
                      <CustomSwitchToggle
                        checked={row.saleYn === "Y"}
                        onChange={checked => handleSaleYnChange(row.productId, checked)}
                      />
                    )
                  },
                  { key: "description", label: "상품설명", flex: 1 },
                  {
                    key: "save",
                    label: "저장",
                    flex: 0.5,
                    renderCell: row => {
                      return <AdminButton width="80px" type="search" onClick={() => handleProductSave(row)} text="저장" />;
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
  );
}
