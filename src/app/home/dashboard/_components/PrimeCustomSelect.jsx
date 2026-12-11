import { useState } from "react";

import { Box, MenuItem, Select, Typography } from "@mui/material";

import { ChevronDown } from "lucide-react";

const SelectIcon = ({ ...props }) => (
  <ChevronDown 
    {...props} 
    strokeWidth={1.5} 
    size={20} 
    stroke="var(--text-G7)"
  />
);

export default function PrimeCustomSelect({
  label = "성별",
  items = [],
  width = 120, 
  height = 32,
  defaultValue = "",
  onChange,
  doubleSelect = false
}) {
  const [value, setValue] = useState(defaultValue);

  const handleChange = e => {
    setValue(e.target.value);
    onChange?.(e.target.value);
  };

  return (
    <Box display="flex" alignItems="center" gap={"10px"}>
      <Typography sx={{ fontSize: "0.75rem", color: "hsla(220, 3%, 39%, 1)", fontWeight: 500 }}>{label}</Typography>
      <Select
        size="small"
        defaultValue="전체"
        value={value}
        onChange={handleChange}
        displayEmpty
        IconComponent={SelectIcon}
        sx={theme => ({
          minWidth: "52px",
          width,
          height: height,
          ...theme.typography.variable.xsRegular140,
          "& .MuiOutlinedInput-notchedOutline": { border: "none" },
          "& .MuiSelect-select": {
            padding: "0 32px 0 0 !important",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          },
          "& .MuiSelect-icon": {
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            width: "24px"
          }
        })}
        MenuProps={{
            PaperProps: { className: "select-menu-paper" },
            MenuListProps: { className: "select-menu-list" },
            anchorOrigin: {
              vertical: "bottom",
              horizontal: "left"
            },
            transformOrigin: {
              vertical: "top",
              horizontal: "left"
            }
        }}
      >
        {items.map(item => (
          <MenuItem key={item} value={item}>
            {item}
          </MenuItem>
        ))}
      </Select>
      {doubleSelect && (
        <Select
          size="small"
          // defaultValue="전체"
          value={value}
          onChange={handleChange}
          displayEmpty
          sx={{
            minWidth: 80,
            width: width,
            height: height,
            borderRadius: "8px",
            fontSize: "0.75rem",
            color: "hsla(220, 3%, 39%, 1)",
            fontWeight: 500,
            backgroundColor: "white",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#DADCE0"
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#999"
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#666"
            }
          }}
          MenuProps={{
            PaperProps: { className: "select-menu-paper" },
            MenuListProps: { className: "select-menu-list" }
          }}
        >
          {items.map(item => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </Select>
      )}
    </Box>
  );
}
