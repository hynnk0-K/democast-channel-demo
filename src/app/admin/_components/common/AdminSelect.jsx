"use client";

import { MenuItem, Select } from "@mui/material";
import { useTheme } from "@mui/material";
import { ChevronDown } from "lucide-react";

const SelectIcon = ({ ...props }) => (
  <ChevronDown {...props} strokeWidth={1.5} size={20} stroke="var(--text-G7)" />
);

export default function AdminSelect({ value, onChange, items }) {
  const theme = useTheme();

  return (
      <Select
        value={value}
        onChange={onChange}
        IconComponent={SelectIcon}
        sx={{
          height: "32px",
          minWidth: "160px",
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
            ...theme.typography.variable.smRegular120,
            py: "0px !important",
            color: "hsla(0, 0%, 60%, 1)"
          }
        }}
        MenuProps={{
          PaperProps: { className: "select-menu-paper" },
          MenuListProps: { className: "select-menu-list" },
        }}
      >
      {items.map(item => (
        <MenuItem
          key={item.value}
          value={item.value}
          sx={{
            py: "4px",
            fontSize: "0.875rem",
            fontWeight: 400,
            lineHeight: "150%",
            color: "hsla(220, 3%, 39%, 1)",
            justifyContent: "center"
          }}
        >
          {item.label}
        </MenuItem>
      ))}
    </Select>
  );
}