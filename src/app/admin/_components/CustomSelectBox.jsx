"use client";

import { MenuItem, Select } from "@mui/material";
import { useTheme } from "@mui/material";
import { ChevronDown } from "lucide-react";

const SelectIcon = ({ ...props }) => (
  <ChevronDown {...props} strokeWidth={1.5} size={20} stroke="var(--text-G7)" />
);

export default function CustomSelectBox({ value = "0", options = [], onChange, disabled = false, sx = {}, selectSx = {} }) {
  const theme = useTheme();
  
  const selectValue = String(value) === "0" ? "" : String(value);

  return (
    <Select
      value={selectValue}
      onChange={e => {
        const newValue = e.target.value === "" ? "0" : e.target.value;
        onChange?.(newValue);
      }}
      disabled={disabled}
      IconComponent={SelectIcon}
      sx={{
        width: "100%",
        maxWidth: "150px",
        fontSize: "0.75rem",
        fontWeight: 400,
        lineHeight: "150%",
        borderRadius: "6px",
        "& .MuiOutlinedInput-notchedOutline": {
          border: theme.presets.createBorder()
        },
        "& .MuiSelect-icon": {
          right: 8,
          top: "50%",
          transform: "translateY(-50%)"
        },
        "& .MuiSelect-select": {
          px: "12px",
          py: "10px"
        },
        ...sx
      }}
      MenuProps={{
        PaperProps: { className: "select-menu-paper" }
      }}
    >
      {options.map(opt => (
        <MenuItem
          key={opt.value}
          value={opt.value === 0 ? "" : String(opt.value)}
          sx={{
            fontSize: "0.875rem",
            fontWeight: 400,
            lineHeight: "150%",
            textAlign: "center",
            ...selectSx
          }}
        >
          {opt.label}
        </MenuItem>
      ))}
    </Select>
  );
}