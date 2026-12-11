"use client";

import { TextField, useTheme } from "@mui/material";
import { InputAdornment } from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

export default function AdminTextFiled({
  value,
  onChange,
  placeholder = "검색어를 입력해 주세요",
  hideIcon = false,
  disabled = false
}) {
  const theme = useTheme();
  return (
    <TextField
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
      variant="outlined"
      sx={{
        minWidth: "132px",
        borderRadius: "4px",
        bgcolor: theme.palette.background.default,
        "& .MuiOutlinedInput-root": {
          height: "32px",
          borderRadius: "6px",
          "& .MuiOutlinedInput-notchedOutline": {
            border: theme.presets.createBorder()
          },
          "&.Mui-disabled": {
            bgcolor: theme.palette.gray.G8,
            "& .MuiOutlinedInput-notchedOutline": {
              border: theme.presets.createBorder()
            },
            "& .MuiInputBase-input": {
              color: theme.palette.etc.text8,
              WebkitTextFillColor: theme.palette.etc.text8
            }
          }
        },
        "& .MuiInputBase-input": {
          ...theme.typography.variable.smRegular120,
          py: "0px !important",
          px: hideIcon ? "12px !important" : "0px !important",
          color: theme.palette.etc.text8
        }
      }}
      slotProps={{
        input: {
          startAdornment: hideIcon ? undefined : (
            <InputAdornment position="start" sx={{ width: "24px" }}>
              <SearchIcon sx={{ fontSize: "20px", color: "hsla(0, 0%, 50%, 1)" }} />
            </InputAdornment>
          )
        }
      }}
    />
  );
}
