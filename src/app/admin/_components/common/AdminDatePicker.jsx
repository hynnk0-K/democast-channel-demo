"use client";

import Image from "next/image";

import { useTheme } from "@mui/material";

import { DatePicker } from "@mui/x-date-pickers";

export default function AdminDatePicker({ value, onChange, format, defaultValue, mode = "day" }) {
  const theme = useTheme();
  const isMonthMode = mode === "month";

  return (
    <DatePicker
    value={value}
    onChange={onChange}
    format={format}
    defaultValue={defaultValue}
    views={isMonthMode ? ["year", "month"] : ["year", "month", "day"]}
    openTo={isMonthMode ? "month" : "day"}
    slots={{ openPickerIcon: () => <Image src="/icon-calander-gray.svg" width={24} height={24} alt="calendar" /> }}
    slotProps={{
      textField: {
        sx: {
          "& .MuiOutlinedInput-root": {
            height: "32px",
            width: "160px",
            borderRadius: "6px",
            "& .MuiOutlinedInput-notchedOutline": {
              border: theme.presets.createBorder()
            },
          },
          "& .MuiOutlinedInput-input": {
            maxHeight: "100%",
            py: "0px !important",
            ...theme.typography.variable.smRegular120,
            color: "hsla(0, 0%, 60%, 1)"
          }
        }
      },
      popper: {
        sx: {
          zIndex: 1300
        }
      },
      desktopPaper: {
        sx: {
          borderRadius: "8px",
          border: theme.presets.createBorder(),
          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)",
          bgcolor: theme.palette.background.paper,
          // 헤더 스타일
          "& .MuiPickersCalendarHeader-root": {
            paddingLeft: "16px",
            paddingRight: "8px"
          },
          // 월/년 텍스트
          "& .MuiPickersCalendarHeader-label": {
            fontSize: "14px",
            fontWeight: 700
          },
          "& .MuiPickersCalendarHeader-switchViewButton": {
            color: theme.palette.etc.text5
          },
          // 드롭다운 화살표 아이콘
          "& .MuiPickersCalendarHeader-switchViewIcon": {
            color: theme.palette.etc.text5  
          },
          // 네비게이션 화살표
          "& .MuiPickersArrowSwitcher-button": {
            color: theme.palette.etc.text5  
          },
          // 요일 헤더
          "& .MuiDayCalendar-weekDayLabel": {
            fontSize: "12px",
            fontWeight: 600,
            color: theme.palette.brand.primary
          },
          // 날짜 버튼
          "& .MuiPickersDay-root": {
            fontSize: "12px",
            borderRadius: "50%",
            "&:hover": {
              backgroundColor: "rgba(0, 0, 0, 0.08)"
            }
          },
          // 선택된 날짜
          "& .MuiPickersDay-root.Mui-selected": {
            backgroundColor: theme.palette.brand.primary,
            color: "#fff",
            "&:hover": {
              backgroundColor: theme.palette.brand.primary
            }
          },
          // 오늘 날짜
          "& .MuiPickersDay-today": {
            border: `1px solid ${theme.palette.brand.primary}`
          }
        }
      }
    }}
    sx={{
      height: "32px",
      width: "160px"
    }}
  />
  );
}
