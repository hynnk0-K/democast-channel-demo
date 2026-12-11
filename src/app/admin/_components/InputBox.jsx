"use client";

import { InputAdornment, TextField } from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

export default function InputBox({
  value,
  onChange,
  placeholder = "입력해 주세요",
  width = "181px",
  icon = true,
  iconPosition = "start",
  ...props
}) {
  return (
    <TextField
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      variant="outlined"
      size="small"
      sx={{
        width: "100%",
        maxWidth: width,
        height: "100%",
        maxHeight: "32px",
        bgcolor: "white",
        borderRadius: "4px",
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px"
        },
        "& .MuiInputBase-input": {
          fontSize: "0.875rem",
          fontWeight: 400,
          lineHeight: "120%",
          py: "6px"
        }
      }}
      InputProps={{
        ...(icon && {
          [iconPosition + "Adornment"]: (
            <InputAdornment position={iconPosition} sx={{ width: "24px" }}>
              <SearchIcon sx={{ fontSize: "20px", color: "hsla(0, 0%, 50%, 1)" }} />
            </InputAdornment>
          )
        })
      }}
      {...props}
    />
  );
}
