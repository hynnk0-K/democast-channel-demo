"use client";

import { useMemo, useState } from "react";

import { Box, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, useTheme } from "@mui/material";
import { Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { CustomPagination } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";
import theme from "../../../../theme/theme";

// 커스텀 툴팁 컴포넌트 - 판매현황용
const SalesTooltip = ({ active, payload, label, theme }) => {
  if (active && payload && payload.length) {
    const data = payload[0]?.payload;
    return (
      <Box
        sx={{
          backgroundColor: theme.palette.etc.text5,
          padding: "6px 8px",
          borderRadius: "8px",
          color: "#fff",
          fontSize: "12px",
          lineHeight: 1.5,
          fontWeight: 400
        }}
      >
        <Typography sx={{ fontSize: "12px" }}>{data?.fullDate?.replaceAll("-", ".") || label}</Typography>
        <Typography sx={{ fontSize: "12px" }}>결제자 수 : {data?.userCount?.toLocaleString() || 0}</Typography>
        <Typography sx={{ fontSize: "12px" }}>결제 수 : {data?.orderCount?.toLocaleString() || 0}</Typography>
        <Typography sx={{ fontSize: "12px" }}>결제 금액 : {data?.orderAmt?.toLocaleString() || 0}</Typography>
      </Box>
    );
  }
  return null;
};

// 커스텀 툴팁 컴포넌트 - 환불현황용
const RefundTooltip = ({ active, payload, label, theme }) => {
  if (active && payload && payload.length) {
    const data = payload[0]?.payload;
    return (
      <Box
      sx={{
          backgroundColor: theme.palette.etc.text5,
          padding: "6px 8px",
          borderRadius: "8px",
          color: "#fff",
          fontSize: "12px",
          lineHeight: 1.5,
          fontWeight: 400
        }}
        >
        <Typography sx={{ fontSize: "12px" }}>{data?.fullDate?.replaceAll("-", ".") || label}</Typography>
        <Typography sx={{ fontSize: "12px" }}>해지 건수 : {data?.cancelCount?.toLocaleString() || 0}</Typography>
        <Typography sx={{ fontSize: "12px" }}>환불 건수 : {data?.refundCount?.toLocaleString() || 0}</Typography>
        <Typography sx={{ fontSize: "12px" }}>환불 금액 : {data?.refundAmt?.toLocaleString() || 0}</Typography>
      </Box>
    );
  }
  return null;
};

// 커스텀 범례 컴포넌트 - 판매현황용
const SalesLegend = ({ isMobile, theme }) => {
  const items = [
    { color: "#1814F3", label: "결제자 수" },
    { color: "#16DBCC", label: "결제 수" },
    { color: theme.palette.brand.primary, label: "결제금액", isLine: true }
  ];

  return (
    <Stack direction="row" justifyContent="center" alignItems="center" gap={isMobile ? "12px" : "12px"}>
      {items.map((item, index) => (
        <Stack key={index} direction="row" alignItems="center" gap={"8px"}>
          {item.isLine ? (
            <Box sx={{ display: "flex", alignItems: "center", position: "relative", width: "20px", height: "12px" }}>
              <Box sx={{ width: "20px", height: "4px", borderRadius: "10px", backgroundColor: item.color }} />
              <Box sx={{ 
                width: "10px", 
                height: "10px", 
                borderRadius: "50%", 
                backgroundColor: item.color,
                border: "1px solid #FFF",
                position: "absolute",
                right: 5,
                top: 1
              }} />
            </Box>
          ) : (
            <Box sx={{ width: "20px", height: "10px", borderRadius: "10px", backgroundColor: item.color }} />
          )}
          <Typography sx={{ fontSize: isMobile ? "11px" : "12px", color: theme.palette.etc.text10 }}>{item.label}</Typography>
        </Stack>
      ))}
    </Stack>
  );
};

// 커스텀 범례 컴포넌트 - 환불현황용
const RefundLegend = ({ isMobile, theme }) => {
  const items = [
    { color: "#FCAA0B", label: "해지 건수" },
    { color: "#005817", label: "환불 건수" },
    { color: "#FA00FF", label: "환불금액", isLine: true }
  ];

  return (
    <Stack direction="row" justifyContent="center" alignItems="center" gap={isMobile ? "12px" : "12px"}>
      {items.map((item, index) => (
        <Stack key={index} direction="row" alignItems="center" gap={"8px"}>
          {item.isLine ? (
            <Box sx={{ display: "flex", alignItems: "center", position: "relative", width: "20px", height: "12px" }}>
              <Box sx={{ width: "20px", height: "4px", borderRadius: "10px", backgroundColor: item.color }} />
              <Box sx={{ 
                width: "10px", 
                height: "10px", 
                borderRadius: "50%", 
                backgroundColor: item.color,
                border: "1px solid #FFF",
                position: "absolute",
                right: 5,
                top: 1
              }} />
            </Box>
          ) : (
            <Box sx={{ width: "20px", height: "10px", borderRadius: "10px", backgroundColor: item.color }} />
          )}
          <Typography sx={{ fontSize: isMobile ? "11px" : "12px", color: theme.palette.etc.text10 }}>{item.label}</Typography>
        </Stack>
      ))}
    </Stack>
  );
};

export default function PrimeAnalysis({ statistics }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  // 페이지네이션 상태
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // 차트 데이터 변환
  const chartData = useMemo(() => {
    if (!statistics || !Array.isArray(statistics)) return [];

    let data = statistics;
    
    // 모바일일 때는 최근 14일(2주)치만 표시
    if (isMobile) {
      // 날짜 오름차순 정렬 후 최근 14일만
      const sorted = [...statistics].sort((a, b) => new Date(a.orderDate) - new Date(b.orderDate));
      data = sorted.slice(-14);
    }

    return data.map(item => ({
      ...item,
      // X축에 표시할 짧은 날짜 (MM.DD)
      date: item.orderDate ? `${item.orderDate.slice(5, 7)}.${item.orderDate.slice(8, 10)}` : "",
      // 툴팁에 표시할 전체 날짜
      fullDate: item.orderDate || ""
    }));
  }, [statistics, isMobile]);

  // 판매현황 Y축 계산
  const { maxCount: salesMaxCount, maxAmt: salesMaxAmt, leftTicks: salesLeftTicks, rightTicks: salesRightTicks } = useMemo(() => {
    const tickCount = 5;
    
    if (!chartData.length) return { 
      maxCount: 20, 
      maxAmt: 360000, 
      leftTicks: [0, 5, 10, 15, 20],
      rightTicks: [0, 90000, 180000, 270000, 360000]
    };

    const maxOrderCount = Math.max(...chartData.map(d => d.orderCount || 0));
    const maxUserCount = Math.max(...chartData.map(d => d.userCount || 0));
    const maxOrderAmt = Math.max(...chartData.map(d => d.orderAmt || 0));

    const countMax = Math.max(maxOrderCount, maxUserCount);
    const adjustedAmtMax = maxOrderAmt > 0 ? Math.ceil(maxOrderAmt * 1.2 / 10000) * 10000 : 360000;

    let adjustedCountMax;
    let leftStep;
    
    if (countMax < 5) {
      adjustedCountMax = 4;
      leftStep = 1;
    } else {
      adjustedCountMax = Math.ceil(countMax * 1.2 / 5) * 5;
      while (adjustedCountMax % 4 !== 0) {
        adjustedCountMax += 5;
      }
      leftStep = adjustedCountMax / 4;
    }

    const leftTicksArray = [];
    for (let i = 0; i < tickCount; i++) {
      leftTicksArray.push(leftStep * i);
    }

    const rightTicksArray = [];
    const rightStep = adjustedAmtMax / (tickCount - 1);
    for (let i = 0; i < tickCount; i++) {
      rightTicksArray.push(Math.round(rightStep * i));
    }

    return { 
      maxCount: adjustedCountMax, 
      maxAmt: adjustedAmtMax, 
      leftTicks: leftTicksArray,
      rightTicks: rightTicksArray
    };
  }, [chartData]);

  // 환불현황 Y축 계산
  const { maxCount: refundMaxCount, maxAmt: refundMaxAmt, leftTicks: refundLeftTicks, rightTicks: refundRightTicks } = useMemo(() => {
    const tickCount = 5;
    
    if (!chartData.length) return { 
      maxCount: 20, 
      maxAmt: 360000, 
      leftTicks: [0, 5, 10, 15, 20],
      rightTicks: [0, 90000, 180000, 270000, 360000]
    };

    const maxRefundCount = Math.max(...chartData.map(d => d.refundCount || 0));
    const maxCancelCount = Math.max(...chartData.map(d => d.cancelCount || 0)); // 추가!
    const maxRefundAmt = Math.max(...chartData.map(d => d.refundAmt || 0));

    const countMax = Math.max(maxRefundCount, maxCancelCount); // 수정!
    const adjustedAmtMax = maxRefundAmt > 0 ? Math.ceil(maxRefundAmt * 1.2 / 10000) * 10000 : 360000;
    let adjustedCountMax;
    let leftStep;
    
    if (countMax < 5) {
      adjustedCountMax = 4;
      leftStep = 1;
    } else {
      adjustedCountMax = Math.ceil(countMax * 1.2 / 5) * 5;
      while (adjustedCountMax % 4 !== 0) {
        adjustedCountMax += 5;
      }
      leftStep = adjustedCountMax / 4;
    }

    const leftTicksArray = [];
    for (let i = 0; i < tickCount; i++) {
      leftTicksArray.push(leftStep * i);
    }

    const rightTicksArray = [];
    const rightStep = adjustedAmtMax / (tickCount - 1);
    for (let i = 0; i < tickCount; i++) {
      rightTicksArray.push(Math.round(rightStep * i));
    }

    return { 
      maxCount: adjustedCountMax, 
      maxAmt: adjustedAmtMax, 
      leftTicks: leftTicksArray,
      rightTicks: rightTicksArray
    };
  }, [chartData]);

  // 테이블 데이터
  const tableData = useMemo(() => {
    if (!statistics || !Array.isArray(statistics)) return [];

    const sorted = [...statistics].sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    const startIndex = (page - 1) * pageSize;
    return sorted.slice(startIndex, startIndex + pageSize);
  }, [statistics, page, pageSize]);

  const totalPages = useMemo(() => {
    if (!statistics || !Array.isArray(statistics)) return 1;
    return Math.ceil(statistics.length / pageSize); 
  }, [statistics, pageSize]);

  // 금액 포맷터
  const formatAmount = value => {
    return value.toLocaleString();
  };

  return (
    <Stack gap={"20px"} sx={{ width: "100%", mt: "20px" }}>
      {/* 헤더 */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography
          sx={theme => ({
            ...theme.typography.variable.xlBold140,
            fontSize: isMobile ? "1.125rem" : "1.25rem",
            color: theme.palette.etc.textBlack
          })}
        >
          매출 분석
        </Typography>
      </Stack>

      {/* Contents */}
      <Stack gap={"30px"}>
        {/* 판매현황 */}
        <Stack gap={"20px"} p={isMobile ? "20px 10px" : "20px"} sx={{ border: theme.presets.createBorder(), borderRadius: "10px" }}>
          <Stack>
            <Typography
              sx={theme => ({
                ...theme.typography.variable.xlBold140,
                fontSize: isMobile ? "1rem" : "1.125rem",
                color: theme.palette.etc.textBlack
              })}
            >
              판매현황
            </Typography>
          </Stack>

          {/* 차트 영역 */}
          <Stack sx={{ width: "100%", height: isMobile ? 280 : 277 }}>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart 
                  data={chartData} 
                  margin={{ top: isMobile ? 30 : 0, right: isMobile ? -20 : 60, left: isMobile ? -40 : 10, bottom: isMobile ? -10 : 0 }}
                  barGap={4}
                >
                  {/* 가로 그리드 선 */}
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.gray.G33} />
                  <XAxis
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: isMobile ? 10 : 11, fill: theme.palette.etc.text10 }}
                    interval={isMobile ? 2 : 1}
                  />
                  {/* 왼쪽 Y축 - 건수 */}
                  <YAxis
                    yAxisId="left"
                    orientation="left"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: isMobile ? 10 : 11, fill: theme.palette.etc.text10 }}
                    domain={[0, salesMaxCount]}
                    ticks={salesLeftTicks}
                  />
                  {/* 오른쪽 Y축 - 금액 */}
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: isMobile ? 10 : 11, fill: theme.palette.etc.text10 }}
                    domain={[0, salesMaxAmt]}
                    ticks={salesRightTicks}
                    tickFormatter={formatAmount}
                  />
                  <Tooltip content={<SalesTooltip theme={theme}/>}/>
                  {/* 결제자 수 - 파란색 바 */}
                  <Bar yAxisId="left" dataKey="userCount" fill="#1814F3" barSize={isMobile ? 8 : 9} radius={[2, 2, 2, 2]} />
                  {/* 결제 수 - 시안색 바 */}
                  <Bar yAxisId="left" dataKey="orderCount" fill="#16DBCC" barSize={isMobile ? 8 : 9} radius={[2, 2, 2, 2]} />
                  {/* 결제금액 - 주황색 라인 */}
                  <Line
                    yAxisId="right"
                    type="linear"
                    dataKey="orderAmt"
                    stroke= {theme.palette.brand.primary}
                    strokeWidth={2}
                    dot={{ r: isMobile ? 3 : 5, fill: theme.palette.brand.primary, strokeWidth: 1, stroke: "#FFF" }}
                    activeDot={{ r: isMobile ? 4 : 6, fill: theme.palette.brand.primary, strokeWidth: 1, stroke: "#FFF" }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            ) : (
              <Stack justifyContent="center" alignItems="center" sx={{ height: "100%" }}>
                <Typography sx={{ color: theme.palette.etc.text10, fontSize: "14px" }}>데이터가 없습니다</Typography>
              </Stack>
            )}
          </Stack>
          {/* 범례 */}
          <SalesLegend isMobile={isMobile} theme={theme} />
        </Stack>

        {/* 환불현황 */}
        <Stack gap={"20px"} p={isMobile ? "20px 10px" : "20px"} sx={{ border: theme.presets.createBorder(), borderRadius: "10px" }}>
          <Stack>
            <Typography
              sx={theme => ({
                ...theme.typography.variable.xlBold140,
                fontSize: isMobile ? "1rem" : "1.125rem",
                color: theme.palette.etc.textBlack
              })}
            >
              환불현황
            </Typography>
          </Stack>

          {/* 차트 영역 */}
          <Stack sx={{ width: "100%", height: isMobile ? 280 : 277 }}>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart 
                  data={chartData} 
                  margin={{ top: isMobile ? 30 : 0, right: isMobile ? -20 : 60, left: isMobile ? -40 : 10, bottom: isMobile ? -10 : 0 }}
                  barGap={4}
                >
                  {/* 가로 그리드 선 */}
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.gray.G33} />
                  <XAxis
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: isMobile ? 10 : 11, fill: theme.palette.etc.text10 }}
                    interval={isMobile ? 2 : 1}
                  />
                  {/* 왼쪽 Y축 - 건수 */}
                  <YAxis
                    yAxisId="left"
                    orientation="left"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: isMobile ? 10 : 11, fill: theme.palette.etc.text10 }}
                    domain={[0, refundMaxCount]}
                    ticks={refundLeftTicks}
                  />
                  {/* 오른쪽 Y축 - 금액 */}
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: isMobile ? 10 : 11, fill: theme.palette.etc.text10 }}
                    domain={[0, refundMaxAmt]}
                    ticks={refundRightTicks}
                    tickFormatter={formatAmount}
                  />
                  <Tooltip content={<RefundTooltip theme={theme}/>}/>
                  {/* 해지 건수 */}
                  <Bar yAxisId="left" dataKey="cancelCount" fill="#FCAA0B" barSize={isMobile ? 8 : 9} radius={[2, 2, 2, 2]} />
                  {/* 환불 건수 */}
                  <Bar yAxisId="left" dataKey="refundCount" fill="#005817" barSize={isMobile ? 8 : 9} radius={[2, 2, 2, 2]} />
                  {/* 환불 금액 */}
                  <Line
                    yAxisId="right"
                    type="linear"
                    dataKey="refundAmt"
                    stroke= "#FA00FF"
                    strokeWidth={2}
                    dot={{ r: isMobile ? 3 : 5, fill: "#FA00FF", strokeWidth: 1, stroke: "#FFF" }}
                    activeDot={{ r: isMobile ? 4 : 6, fill: "#FA00FF", strokeWidth: 1, stroke: "#FFF" }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            ) : (
              <Stack justifyContent="center" alignItems="center" sx={{ height: "100%" }}>
                <Typography sx={{ color: theme.palette.etc.text10, fontSize: "14px" }}>데이터가 없습니다</Typography>
              </Stack>
            )}
          </Stack>
          {/* 범례 */}
          <RefundLegend isMobile={isMobile} theme={theme} />
        </Stack>

        {/* 테이블 */}
        <Stack gap={"10px"} p={isMobile ? "30px" : "30px"} sx={{ border: theme.presets.createBorder(), borderRadius: "10px", overflowX: isMobile ? "scroll" : "hidden", "&::-webkit-scrollbar": {display: "none"}, msOverflowStyle: "none", scrollbarWidth: "none" }}>
            <TableContainer sx={{border: theme.presets.createBorder(), borderRadius: "4px", minWidth: 840 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: theme.palette.gray.G12, height: "32px", maxHeight: "32px" }}>
                    <TableCell align="center" sx={{ fontWeight: 500, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, borderBottom: theme.presets.createBorder(), py: 0, width: "120px", height: "32px", whiteSpace: "nowrap", }}>
                      날짜
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 500, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, borderBottom: theme.presets.createBorder(), py: 0, width: "120px", height: "32px", whiteSpace: "nowrap" }}>
                      결제 금액
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 500, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, borderBottom: theme.presets.createBorder(), py: 0, width: "120px", height: "32px", whiteSpace: "nowrap" }}>
                      결제자 수
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 500, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, borderBottom: theme.presets.createBorder(), py: 0, width: "120px", height: "32px", whiteSpace: "nowrap" }}>
                      결제 수
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 500, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, borderBottom: theme.presets.createBorder(), py: 0, width: "120px", height: "32px", whiteSpace: "nowrap" }}>
                      해지 건수
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 500, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, borderBottom: theme.presets.createBorder(), py: 0, width: "120px", height: "32px", whiteSpace: "nowrap" }}>
                      환불 건수
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 500, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, borderBottom: theme.presets.createBorder(), py: 0, width: "120px", height: "32px", whiteSpace: "nowrap" }}>
                      환불금액
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableData.length > 0 ? (
                    tableData.map((row, index) => (
                      <TableRow key={index} sx={{ "&:last-child td, &:last-child th": { border: 0 }, height: "28px" }}>
                        <TableCell align="center" sx={{ borderBottom: theme.presets.createBorder(), fontWeight: 400, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, py: 0, height: "28px" }}>
                          {`${row.orderDate.slice(0,4)}.${row.orderDate.slice(5, 7)}.${row.orderDate.slice(8, 10)}` ||  "-"}
                        </TableCell>
                        <TableCell align="center" sx={{ borderBottom: theme.presets.createBorder(), fontWeight: 400, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, py: 0, height: "28px" }}>
                          {row.orderAmt?.toLocaleString() || 0}
                        </TableCell>
                        <TableCell align="center" sx={{ borderBottom: theme.presets.createBorder(), fontWeight: 400, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, py: 0, height: "28px" }}>
                          {row.userCount?.toLocaleString() || 0}
                        </TableCell>
                        <TableCell align="center" sx={{ borderBottom: theme.presets.createBorder(), fontWeight: 400, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, py: 0, height: "28px" }}>
                          {row.orderCount?.toLocaleString() || 0}
                        </TableCell>
                        <TableCell align="center" sx={{ borderBottom: theme.presets.createBorder(), fontWeight: 400, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, py: 0, height: "28px" }}>
                          {row.cancelCount?.toLocaleString() || 0}
                        </TableCell>
                        <TableCell align="center" sx={{ borderBottom: theme.presets.createBorder(), fontWeight: 400, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, py: 0, height: "28px" }}>
                          {row.refundCount?.toLocaleString() || 0}
                        </TableCell>
                        <TableCell align="center" sx={{ borderBottom: theme.presets.createBorder(), fontWeight: 400, fontSize: isMobile ? "12px" : "0.75rem", color: theme.palette.etc.text12, py: 0, height: "28px" }}>
                          {row.refundAmt?.toLocaleString() || 0}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} align="center" sx={{ py: "40px", color: theme.palette.etc.text10 }}>
                        데이터가 없습니다
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

          {!isMobile && tableData.length > 0 && (
            <Stack alignItems="center" sx={{ mt: "10px" }}>
              <CustomPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </Stack>
          )}
        </Stack>

        {isMobile && tableData.length > 0 && (
          <Stack alignItems="center">
            <CustomPagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </Stack>
        )}
      </Stack>
    </Stack>
  );
}