"use client";

import { useEffect, useMemo, useState } from "react";

import { Box, Checkbox, Pagination, PaginationItem, Stack, useTheme } from "@mui/material";

import { AdminGridCell, AdminGridColumHeader } from "@/app/admin/_components";

export default function AdminDataTable({
  columns,
  rows = [], // 서버에서 받은 이미 정렬되고 페이징된 데이터
  rowsPerPage = 10,
  pagination = true,
  onSelectedRowsChange,
  currentPage = 1, // 외부에서 넘겨주는 현재 페이지 (1부터 시작)
  totalCount = 0, // 전체 아이템 수
  totalPages = 0, // 전체 페이지 수 (서버에서 받음, 없으면 계산)
  onPageChange, // 페이지 변경 시 콜백 (newPage는 1부터 시작)
  onSortChange, // 정렬 변경 시 콜백 (sortArray: ["key,DESC", ...] | null)
  initialSort = null // 초기 정렬 상태 (배열 또는 문자열: ["key,DESC", ...] | "key,DESC")
}) {
  const theme = useTheme();

  const [page, setPage] = useState(currentPage);
  const [selectedRows, setSelectedRows] = useState([]);
  // 다중 정렬을 배열로 관리: [{ key, direction }, ...]
  const [sortConfig, setSortConfig] = useState(() => {
    if (initialSort) {
      // initialSort가 배열이면 그대로 사용, 문자열이면 배열로 변환
      const sortArray = Array.isArray(initialSort) ? initialSort : [initialSort];
      return sortArray.map(sort => {
        const [key, direction] = sort.split(",");
        return { key, direction: direction?.toLowerCase() || "asc" };
      });
    }
    return [];
  });

  const totalFlex = useMemo(() => columns.reduce((sum, col) => sum + (col.flex || 1), 0), [columns]);
  // 외부 currentPage 및 정렬 상태 반영
  useEffect(() => {
    setPage(currentPage);
    // initialSort가 변경되면 정렬 상태 업데이트
    if (initialSort) {
      const sortArray = Array.isArray(initialSort) ? initialSort : [initialSort];
      setSortConfig(
        sortArray.map(sort => {
          const [key, direction] = sort.split(",");
          return { key, direction: direction?.toLowerCase() || "asc" };
        })
      );
    } else {
      setSortConfig([]);
    }
  }, [currentPage, initialSort]);

  const handleSort = key => {
    setSortConfig(prev => {
      // 기존 정렬에서 해당 키 찾기
      const existingIndex = prev.findIndex(sort => sort.key === key);
      const existingSort = existingIndex >= 0 ? prev[existingIndex] : null;

      let newSortConfig;

      if (existingSort) {
        // 같은 컬럼을 클릭한 경우: 방향 변경 또는 제거
        if (existingSort.direction === "asc") {
          newSortConfig = { key, direction: "desc" };
        } else if (existingSort.direction === "desc") {
          // desc -> 제거
          newSortConfig = null;
        }
      } else {
        // 새로운 컬럼 클릭: 첫 번째 정렬로 추가
        newSortConfig = { key, direction: "asc" };
      }

      // 정렬 배열 업데이트
      let updatedConfig;
      if (newSortConfig === null) {
        // 정렬 제거
        updatedConfig = prev.filter((_, index) => index !== existingIndex);
      } else if (existingIndex >= 0) {
        // 기존 정렬 업데이트
        updatedConfig = [...prev];
        updatedConfig[existingIndex] = newSortConfig;
      } else {
        // 새로운 정렬을 첫 번째로 추가 (기존 정렬은 뒤로 밀림)
        updatedConfig = [newSortConfig, ...prev];
      }

      // 정렬 변경 시 콜백 호출 (페이지는 유지)
      // 정렬 배열을 문자열 배열로 변환: ["createAt,DESC", "name,ASC"]
      const sortArray = updatedConfig.map(sort => `${sort.key},${sort.direction.toUpperCase()}`);

      if (onSortChange) {
        onSortChange(sortArray.length > 0 ? sortArray : null);
      }

      return updatedConfig;
    });
  };

  // 서버에서 이미 정렬되고 페이징된 데이터를 받으므로 그대로 사용
  const pagedRows = useMemo(() => {
    if (!Array.isArray(rows)) return [];
    return rows;
  }, [rows]);

  // 선택 상태
  const isAllChecked = pagedRows.length > 0 && pagedRows.every(row => selectedRows.includes(row));
  const isIndeterminate = pagedRows.some(row => selectedRows.includes(row)) && !isAllChecked;

  const toggleSelectAll = () => {
    if (isAllChecked) {
      setSelectedRows(prev => prev.filter(row => !pagedRows.includes(row)));
    } else {
      const newSelected = [...selectedRows];
      pagedRows.forEach(row => {
        if (!newSelected.includes(row)) newSelected.push(row);
      });
      setSelectedRows(newSelected);
    }
  };

  const toggleRow = row => {
    if (selectedRows.includes(row)) {
      setSelectedRows(prev => prev.filter(r => r !== row));
    } else {
      setSelectedRows(prev => [...prev, row]);
    }
  };

  useEffect(() => {
    if (onSelectedRowsChange) {
      onSelectedRowsChange(selectedRows);
    }
  }, [selectedRows, onSelectedRowsChange]);

  // 페이지 변경 핸들러
  const handlePageChange = (event, newPage) => {
    if (onPageChange) {
      // AdminDataTable의 page는 1부터 시작, API는 0부터 시작하므로 변환 필요
      // 정렬 배열을 문자열 배열로 변환
      const sortArray = sortConfig.map(sort => `${sort.key},${sort.direction.toUpperCase()}`);
      onPageChange(newPage, rowsPerPage, sortArray.length > 0 ? sortArray : null);
    }
  };

  // totalPages가 제공되면 사용하고, 없으면 계산
  const computedTotalPages = useMemo(() => {
    return totalPages > 0 ? totalPages : Math.ceil(totalCount / rowsPerPage);
  }, [totalPages, totalCount, rowsPerPage]);

  return (
    <Stack sx={{ width: "100%", flex: 1, overflow: "hidden" }}>
      <Stack
        sx={{
          width: "100%",
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          border: theme.presets.createBorder(),
          borderRadius: "8px"
        }}
      >
        {/* 헤더 - sticky로 고정, 같은 스크롤 컨테이너 안에 */}
        <Stack
          direction="row"
          sx={theme => ({
            position: "sticky",
            top: 0,
            zIndex: 10,
            flexShrink: 0,
            bgcolor: theme.palette.etc.text8
          })}
        >
          {columns.map(col => {
            const columnWidth = `${(col.flex / totalFlex) * 100}%`;
            return col.type === "checkbox" ? (
              <Box
                key={col.key}
                sx={theme => ({
                  width: columnWidth,
                  minWidth: columnWidth,
                  maxWidth: columnWidth,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  border: theme.presets.createBorder()
                })}
              >
                <Checkbox checked={isAllChecked} indeterminate={isIndeterminate} onChange={toggleSelectAll} />
              </Box>
            ) : (
              <AdminGridColumHeader
                key={col.key}
                label={col.label}
                flex={col.flex}
                totalFlex={totalFlex}
                onClick={() => handleSort(col.key)}
                sortable={col.sortable}
                active={sortConfig.some(sort => sort.key === col.key)}
                direction={sortConfig.find(sort => sort.key === col.key)?.direction || null}
              />
            );
          })}
        </Stack>

        {/* 데이터 행 - 같은 스크롤 컨테이너 안에 */}
        {pagedRows.map((row, index) => (
          <Stack key={row.id ? `${row.id}-${index}` : `row-${index}`} direction="row">
            {columns.map(col => {
              const columnWidth = `${(col.flex / totalFlex) * 100}%`;
              if (col.type === "checkbox") {
                return (
                  <Box
                    key={col.key}
                    sx={theme => ({
                      width: columnWidth,
                      minWidth: columnWidth,
                      maxWidth: columnWidth,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      border: theme.presets.createBorder()
                    })}
                  >
                    <Checkbox checked={selectedRows.includes(row)} onChange={() => toggleRow(row)} />
                  </Box>
                );
              }

              if (col.renderCell) {
                return (
                  <Box
                    key={col.key}
                    sx={theme => ({
                      display: "flex",
                      width: columnWidth,
                      minWidth: columnWidth,
                      maxWidth: columnWidth,
                      justifyContent: "center",
                      alignItems: "center",
                      border: theme.presets.createBorder()
                    })}
                  >
                    {col.renderCell(row, index)}
                  </Box>
                );
              }

              return (
                <AdminGridCell
                  key={col.key}
                  flex={col.flex}
                  columnWidth={columnWidth}
                  isLink={col.isLink}
                  justifyContent={col?.justifyContent}
                  onClick={() => col.onClick?.(row)}
                >
                  {row[col.key]}
                </AdminGridCell>
              );
            })}
          </Stack>
        ))}
      </Stack>

      {/* 페이지네이션 */}
      {pagination && (
        <Pagination
          count={computedTotalPages}
          page={page}
          onChange={handlePageChange}
          variant="outlined"
          shape="rounded"
          sx={{ alignSelf: "center", mt: 3 }}
          renderItem={item => (
            <PaginationItem
              {...item}
              sx={{
                border: "none",
                "&.Mui-selected": {
                  bgcolor: "hsla(20, 71%, 47%, 1)",
                  color: "#fff"
                }
              }}
            />
          )}
        />
      )}
    </Stack>
  );
}
