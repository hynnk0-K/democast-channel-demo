"use client";

import { Stack, Typography } from "@mui/material";

import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

export default function Calender({ from, to, onChangeStart, onChangeEnd, minDate, maxDate }) {
  return (
    <Stack direction={"row"} spacing={3}>
      {/* 달력 및 기간 표기 */}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Stack
          direction="row"
          spacing={0.5}
          alignItems="center"
          sx={{ width: "100%", minWidth: "160px", height: "100%", maxHeight: "32px" }}
        >
          <DatePicker
            value={from}
            onChange={onChangeStart}
            minDate={minDate}
            //maxDate={maxDate}
            format="YYYY. MM.DD"
            slotProps={{
              textField: {
                size: "small",
                sx: {
                  "& .MuiOutlinedInput-input": {
                    py: "7.5px",
                    fontSize: "0.875rem",
                    fontWeight: 400,
                    lineHeight: "120%"
                  }
                }
              }
            }}
          />
          <Typography sx={{ fontSize: "0.75rem", fontWeight: 400 }}>~</Typography>
          <DatePicker
            value={to}
            onChange={onChangeEnd}
            minDate={minDate}
            //maxDate={maxDate}
            format="YYYY. MM.DD"
            slotProps={{
              textField: {
                sx: {
                  "& .MuiOutlinedInput-input": {
                    py: "7.5px",
                    fontSize: "0.875rem",
                    fontWeight: 400,
                    lineHeight: "120%"
                  }
                }
              }
            }}
          />
        </Stack>
      </LocalizationProvider>
    </Stack>
  );
}
