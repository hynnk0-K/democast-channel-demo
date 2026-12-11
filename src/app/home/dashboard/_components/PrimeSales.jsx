"use client";

import { useEffect, useMemo, useState } from "react";

import { Box, Button, FormControl, MenuItem, Pagination, Select, Stack, Typography } from "@mui/material";

import { CustomPagination, CustomSelect } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";

const STATUS_LABELS = ["판매중", "판매중지"];

const VIEW_TABS = [
  { label: "판매중 상품 보기", value: "SELLING_ONLY" },
  { label: " | ", value: "" },
  { label: "전체상품 보기", value: "ALL" }
];

const PAGE_OPTIONS = ["선택", "10개 보기", "50개 보기", "100개 보기"];

export default function PrimeSales({
  items = [],
  pageMeta = { page: 0, size: 10, totalPages: 1 },
  onPageChange = () => {},
  onPageSizeChange = () => {},
  onChangeStatus = () => {},
  onOpenRegister = () => {},
  onDeleteSelected = () => {},
  onClickRow = () => {},
  onChangeViewFilter = () => {}
}) {
  const isMobile = useIsMobile();

  const [rowsPerPage, setRowsPerPage] = useState(pageMeta.size || 10);
  const [currentPage, setCurrentPage] = useState((pageMeta.page || 0) + 1);
  const [pageSizeLabel, setPageSizeLabel] = useState("선택");
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [viewFilter, setViewFilter] = useState("SELLING_ONLY");

  useEffect(() => {
    setCurrentPage((pageMeta.page || 0) + 1);
    setRowsPerPage(pageMeta.size || 10);
    setSelectedIds(new Set());
  }, [pageMeta.page, pageMeta.size]);

  useEffect(() => {
    setRowsPerPage(10);
    setCurrentPage(1);
    onPageSizeChange(10);
    onPageChange(1, 10);
  }, [viewFilter]);

  const handlePageSizeChange = val => {
    const n = parseInt(val, 10);
    const nextSize = Number.isNaN(n) ? 10 : n;
    setRowsPerPage(nextSize);
    setCurrentPage(1);
    setSelectedIds(new Set());
    onPageSizeChange(nextSize);
    onPageChange(1, nextSize);
  };

  const filteredItems = useMemo(() => {
    if (viewFilter === "SELLING_ONLY") {
      return items.filter(it => it.saleYn === "Y");
    }
    return items;
  }, [items, viewFilter]);

  const totalPages = pageMeta.totalPages || 1;

  return (
    <Stack sx={{ width: "100%", mt: "20px" }}>
      {/* 헤더 */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography
          sx={theme => ({
            ...theme.typography.variable.xlBold140,
            fontSize: isMobile ? "1.125rem" : "1.25rem",
            color: theme.palette.etc.textBlack
          })}
        >
          판매관리
        </Typography>
      </Stack>

      {/* 안내 문구 박스 */}
      <Box
        sx={theme => ({
          mt: "20px",
          p: "10px 20px",
          bgcolor: theme.palette.gray?.G12 || "#F9F9F9",
          borderRadius: "10px"
        })}
      >
        <Stack>
          <Typography
            sx={theme => ({
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc?.text12 || "#666"
            })}
          >
            • 상품을 신규로 발행하고, 관리합니다.
          </Typography>
          <Typography
            sx={theme => ({
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc?.text12 || "#666"
            })}
          >
            • 주의 사항 : 선물 발행 시 플랫폼 수수료가 발생하며, 이는 판매회원이 자비로 부담하는 금액입니다. 해당 수수료는 정산 시
            '미지급금' 항목에 포함되어 수익에서 차감됩니다.
          </Typography>
          <Typography
            sx={theme => ({
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc?.text12 || "#666",
              pl: "8px"
            })}
          >
            만약 당월 판매로 거둔 수익보다 미지급금(수수료)이 더 크면, 마이너스 정산으로 이월 상계되니 주의를 부탁드립니다.
          </Typography>
        </Stack>
      </Box>

      {/* 상단 필터 라인 */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: isMobile ? "20px" : 2, mb: 1 }}>
        <Stack direction="row" spacing={1} height={32} alignItems={"center"}>
          {VIEW_TABS.map(t => {
            const active = viewFilter === t.value;
            return (
              <Typography
                key={t.value}
                onClick={() => {
                  setViewFilter(t.value);
                  setSelectedIds(new Set());
                  onChangeViewFilter(t.value);
                }}
                sx={theme => ({
                  fontSize: "0.875rem",
                  fontWeight: active ? 700 : 500,
                  color: active ? theme.palette.etc.textBlack : theme.palette.etc.text7,
                  cursor: "pointer",
                  position: "relative",
                  pb: "4px"
                })}
              >
                {t.label}
              </Typography>
            );
          })}
        </Stack>

        <Stack direction="row" spacing="10px" alignItems="center">
          {!isMobile && (
            <CustomSelect
              label=""
              items={PAGE_OPTIONS}
              value={pageSizeLabel}
              // value={`${rowsPerPage}개 보기`}
              defaultValue="선택"
              onChange={val => {
                if (val === "선택") return;

                setPageSizeLabel(val);

                const n = parseInt(val, 10);
                handlePageSizeChange(n);
              }}
              // onChange={handlePageSizeChange}
              width={88}
            />
          )}
          {(viewFilter !== "ALL" || isMobile) && (
            <Button
              variant="contained"
              onClick={onOpenRegister}
              sx={theme => ({
                bgcolor: theme.palette.brand.primary,
                borderRadius: "8px",
                width: isMobile ? "72px" : "100%",
                height: isMobile ? 34 : 32,
                px: isMobile ? 0 : 2,
                ...theme.typography.variable.smMedium100
                // "&:hover": { bgcolor: "#ff7a1a" },
              })}
            >
              상품등록
            </Button>
          )}
        </Stack>
      </Stack>
      {filteredItems.length === 0 ? (
        <Box
          sx={theme => ({
            p: "20px 0",
            textAlign: "center",
            ...theme.typography.variable.defaultRegular160,
            ...(isMobile && { fontSize: "14px" })
          })}
        >
          {viewFilter === "SELLING_ONLY" ? "판매중인 상품이 없습니다." : "등록된 상품이 없습니다."}
        </Box>
      ) : (
        <Box
          sx={{
            width: "100%",
            overflowX: isMobile ? "auto" : "visible",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              display: "none"
            }
          }}
        >
          <Box sx={{ minWidth: isMobile ? "900px" : "auto" }}>
            <Stack
              sx={theme => ({
                border: `1px solid ${theme.palette.border.line3}`,
                borderRadius: "4px"
              })}
            >
              {/* 테이블 헤더 */}
              <Box
                sx={theme => ({
                  bgcolor: theme.palette.gray.G12,
                  borderBottom: theme.palette.border.line3,
                  height: 32
                })}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={theme => ({
                    ...theme.typography.variable.xsRegular120,
                    textAlign: "center",
                    whiteSpace: "nowrap"
                  })}
                >
                  <HeaderCell width={100}>판매기간</HeaderCell>
                  <HeaderCell width={100}>상품 구분</HeaderCell>
                  <HeaderCell width={90}>구독 형태</HeaderCell>
                  <HeaderCell width={120}>{"기본가격/\n할인금액(원)"}</HeaderCell>
                  <HeaderCell width={80}>판매가격(원)</HeaderCell>
                  <HeaderCell width={80}>판매수량</HeaderCell>
                  <HeaderCell width={120}>상품 판매 여부</HeaderCell>
                  <HeaderCell width={191} flex align="center">
                    상품 설명
                  </HeaderCell>
                </Stack>
              </Box>

              {/* 테이블 바디 */}
              {filteredItems.map(it => (
                <SaleRow
                  key={it.productId}
                  data={it}
                  checked={selectedIds.has(it.productId)}
                  onChangeStatus={onChangeStatus}
                  onClickRow={onClickRow}
                />
              ))}
            </Stack>
          </Box>
        </Box>
      )}
      <Box display="flex" justifyContent="center" mt={2}>
        <CustomPagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={p => {
            setCurrentPage(p);
            setSelectedIds(new Set());
            onPageChange(p, rowsPerPage);
          }}
          isMobile={isMobile}
        />
      </Box>
    </Stack>
  );
}

function SaleRow({ data, onChangeStatus, onClickRow }) {
  const {
    productId,
    periodStart,
    periodEnd,
    productTypeName,
    subscribeTypeName,
    basePrice,
    salePrice,
    soldCount,
    saleYn,
    descriptionList = []
  } = data;

  const periodStr = periodStart && periodEnd ? `${periodStart} ~ ${periodEnd}` : "-";

  const finalPrice =
    typeof basePrice === "number" || typeof salePrice === "number" ? Math.max((basePrice ?? 0) - (salePrice ?? 0), 0) : null;

  const priceStr =
    basePrice || salePrice ? `${(basePrice ?? 0).toLocaleString()}원/\n${(finalPrice ?? 0).toLocaleString()}원` : "-";

  return (
    <Stack
      direction="row"
      alignItems="stretch"
      sx={theme => ({
        width: "100%",
        minHeight: 86,
        borderBottom: `1px solid ${theme.palette.border.line3}`,
        "&:hover": { bgcolor: theme.palette.gray.G20 }
      })}
      onClick={() => onClickRow?.(productId)}
    >
      <BodyCell width={100}>{periodStr}</BodyCell>
      <BodyCell width={100}>{productTypeName || "-"}</BodyCell>
      <BodyCell width={90}>{subscribeTypeName || "-"}</BodyCell>

      <BodyCell width={120} sx={{ whiteSpace: "pre-line" }}>
        {priceStr}
      </BodyCell>

      <BodyCell width={80}>{(salePrice ?? 0).toLocaleString()}원</BodyCell>

      <BodyCell width={80}>{soldCount ?? "-"}</BodyCell>
      <BodyCell
        onClick={e => e.stopPropagation()}
        disableTypography
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
        width={120}
      >
        <CustomSelect
          label=""
          items={STATUS_LABELS}
          value={saleYn === "Y" ? "판매중" : "판매중지"}
          defaultValue="판매중"
          onChange={val => {
            const nextSaleYn = val === "판매중" ? "Y" : "N";
            onChangeStatus?.(productId, nextSaleYn);
          }}
          width={86}
          bordered
          textSx={{ fontSize: "0.75rem" }}
          sx={{
            cursor: "pointer"
          }}
        />
      </BodyCell>

      <BodyCell width={191} flex align="left" disableTypography sx={{ pr: 1, py: 1, alignItems: "flex-start" }}>
        <Typography
          sx={theme => ({
            ...theme.typography.variable.xsRegular120,
            color: theme.palette.etc.text8,
            whiteSpace: "pre-line",
            minWidth: 0
          })}
        >
          {descriptionList.length > 0 ? descriptionList.map(d => `• ${d}`).join("\n") : "-"}
        </Typography>
      </BodyCell>
    </Stack>
  );
}

function HeaderCell({ children, width, flex, align = "center" }) {
  return (
    <Box
      sx={{
        width,
        flex,
        flexShrink: 0,
        px: 1,
        height: 32,
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
        whiteSpace: "pre-line"
      }}
    >
      <Typography
        sx={theme => ({
          ...theme.typography.variable.xsMedium120,
          color: theme.palette.etc.text12,
          textAlign: align,
          width: "100%"
        })}
      >
        {children}
      </Typography>
    </Box>
  );
}

function BodyCell({ children, width, flex, sx, align = "center", disableTypography = false, ...rest }) {
  return (
    <Box
      sx={{
        width,
        flex,
        flexShrink: 0,
        px: 1,
        minHeight: 86,
        display: "flex",
        alignItems: "center",
        boxSizing: "border-box",
        ...sx
      }}
      {...rest}
    >
      {disableTypography ? (
        children
      ) : (
        <Typography
          sx={theme => ({
            width: "100%",
            ...theme.typography.variable.xsRegular120,
            color: theme.palette.etc.text12,
            lineHeight: 1.4,
            wordBreak: "keep-all",
            textAlign: align
          })}
        >
          {children}
        </Typography>
      )}
    </Box>
  );
}
