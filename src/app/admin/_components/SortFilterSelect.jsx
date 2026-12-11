"use client";

import { MenuItem, Select } from "@mui/material";

/**
 * 고정된 필터 옵션 ("최신순", "조회순", "좋아요순") 전용 Select 컴포넌트
 *
 * @param {string} value - 현재 선택된 값
 * @param {(e) => void} onChange - 변경 이벤트 핸들러
 * @param {object} sx - 추가 스타일 커스터마이징 (선택)
 */
export default function SortFilterSelect({ value, onChange, sx = {} }) {
  const options = [
    { value: "최신순", label: "최신순" },
    { value: "조회순", label: "조회순" },
    { value: "좋아요순", label: "좋아요순" }
  ];

  return (
    <Select
      value={value}
      onChange={onChange}
      sx={{
        height: "100%",
        maxHeight: "32px",
        minWidth: "160px",
        height: "40px",
        borderRadius: "4px",
        bgcolor: "white",
        border: "1px solid hsla(0, 0%, 0%, 0.1)",
        "& .MuiSelect-select": {
          px: "12px",
          py: "8px",
          fontSize: "0.875rem",
          fontWeight: 400,
          lineHeight: "120%",
          color: "hsla(0, 0%, 60%, 1)",
          alignItems: "center"
        },
        ...sx
      }}
    >
      {options.map(opt => (
        <MenuItem
          key={opt.value}
          value={opt.value}
          sx={{
            py: "4px",
            fontSize: "0.875rem",
            fontWeight: 400,
            lineHeight: "150%",
            color: "hsla(220, 3%, 39%, 1)",
            justifyContent: "center"
          }}
        >
          {opt.label}
        </MenuItem>
      ))}
    </Select>
  );
}
