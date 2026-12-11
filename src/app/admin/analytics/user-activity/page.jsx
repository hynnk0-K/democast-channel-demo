"use client";

import { useCallback, useEffect, useState } from "react";

import { Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminButton, AdminDatePicker, AdminSelect } from "@/app/admin/_components";
import { ActivityChart } from "@/app/admin/analytics/user-activity/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

export default function UserActivityPage() {
  const theme = useTheme();
  dayjs.locale("ko");

  // parameter 관리
  const [from, setFrom] = useState(dayjs().subtract(1, "month"));
  const [to, setTo] = useState(dayjs());

  const [selDate, setSelDate] = useState("일별");
  const [selType, setSelType] = useState("방문자");

  // data 관리
  const [chartData, setChartData] = useState([]);

  // 실제 검색에 사용되는 파라미터 (검색 버튼을 눌렀을 때만 업데이트)
  const [searchParams, setSearchParams] = useState(null);

  const dateOptions = [
    { value: "일별", label: "일별" },
    { value: "주별", label: "주별" },
    { value: "월별", label: "월별" }
  ];

  const typeOptions = [
    { value: "방문자", label: "방문자수 조회" },
    { value: "채널", label: "채널생성수 조회" },
    { value: "유료", label: "유료구독자수 조회" },
    { value: "게시글", label: "게시글수 조회" },
    { value: "댓글", label: "댓글수 조회" }
  ];

  const handleParameterReset = () => {
    setTo(dayjs());
    setFrom(dayjs().subtract(1, "month"));
  };

  const handleTypeChange = type => {
    setSelType(type);
    setSearchParams({
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      type
    });
  };
  const handleDateChange = day => {
    setSelDate(day);
  };

  useEffect(() => {
    const nowDate = dayjs().format("YYYY-MM-DD");
    const setDefaultDate = () => {
      setTo(dayjs(nowDate));
      setFrom(dayjs(nowDate).subtract(1, "month"));
    };
    setDefaultDate();

    // 초기 검색 조건 설정

    const initialSearchParams = {
      from: dayjs(nowDate).subtract(1, "month").format("YYYY-MM-DD"),
      to: nowDate,
      type: selType
    };
    setSearchParams(initialSearchParams);
  }, []);

  useEffect(() => {
    if (searchParams) {
      fetchUserActivity();
    }
  }, [searchParams]);

  const fetchUserActivity = useCallback(async () => {
    try {
      if (!searchParams) {
        return;
      }

      const res = await adminApis.getUserActivityChartData(searchParams);
      setChartData(res);
    } catch (err) {
      console.error("사용자 활동분석 조회 실패:", err);
      setChartData([]);
    }
  }, [searchParams]);

  //   검색 버튼
  const handleSearch = () => {
    const currentSearchParams = {
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      type: selType
    };
    setSearchParams(currentSearchParams);
  };

  return (
    <Stack sx={{ height: "100%", overflow: "hidden", flex: 1 }}>
      <Stack sx={{ px: "30px", pt: "25px", pb: "20px", height: "100%", overflow: "hidden" }}>
        <Stack
          sx={theme => ({
            bgcolor: theme.palette.background.default,
            width: "100%",
            height: "100%",
            py: "24px",
            px: "30px",
            overflow: "hidden",
            gap: "10px",
            boxShadow: "2px 4px 24px 0px #00000024",
            borderRadius: "8px"
          })}
        >
          <Stack spacing={0.5}>
            <Typography sx={{ ...theme.typography.variable.smRegular120, color: theme.palette.etc.text6 }}>기간</Typography>
            <Stack direction={"row"} spacing={"15px"} alignItems={"center"}>
              <Stack direction={"row"} spacing={"24px"} alignItems={"center"}>
                <Stack direction={"row"}>
                  <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={"ko"}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      sx={{
                        width: "100%",
                        minWidth: "160px",
                        height: "100%",
                        maxHeight: "32px",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px"
                      }}
                    >
                      <AdminDatePicker value={from} onChange={newValue => setFrom(newValue)} format="YYYY.MM.DD" />
                      <Typography sx={{ fontSize: "0.75rem", fontWeight: 400 }}>~</Typography>
                      <AdminDatePicker value={to} onChange={newValue => setTo(newValue)} format="YYYY.MM.DD" />
                    </Stack>
                  </LocalizationProvider>
                </Stack>

                <Stack direction={"row"} spacing={"12px"}>
                  <AdminSelect value={selType} onChange={e => handleTypeChange(e.target.value)} items={typeOptions} />
                  <AdminSelect value={selDate} onChange={e => handleDateChange(e.target.value)} items={dateOptions} />
                </Stack>
                <Stack direction={"row"} spacing={"12px"}>
                  <AdminButton width="80px" type="search" onClick={handleSearch} text="검색" />
                  <AdminButton type="reset" width="80px" onClick={handleParameterReset} text="초기화" />
                </Stack>
              </Stack>
            </Stack>
          </Stack>
          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack sx={{ flex: 1, overflow: "hidden" }}>
              <ActivityChart selType={selType} selDate={selDate} data={chartData} />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
