import { Box, Typography, useTheme } from "@mui/material";

import dayjs from "dayjs";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function ActivityChart({ selType, selDate, data = [] }) {
  const theme = useTheme();
  dayjs.locale("ko");
  const chartData = (() => {
    if (!Array.isArray(data) || !data.length) return [];

    //  일별
    if (selDate === "일별") {
      return data.map(item => ({
        createAt: dayjs(item.createAt).format("MM.DD"),
        count: item.count
      }));
    }

    //  주별
    if (selDate === "주별") {
      const grouped = {};

      data.forEach(item => {
        const weekStart = dayjs(item.createAt).startOf("isoWeek").format("YYYY-MM-DD");

        grouped[weekStart] = (grouped[weekStart] || 0) + item.count;
      });

      return Object.entries(grouped).map(([date, count]) => ({
        createAt: `${dayjs(date).format("MM.DD")}~`,
        count
      }));
    }

    //  월별
    if (selDate === "월별") {
      const grouped = {};

      data.forEach(item => {
        const month = dayjs(item.createAt).format("YYYY.MM");
        grouped[month] = (grouped[month] || 0) + item.count;
      });

      return Object.entries(grouped).map(([createAt, count]) => ({
        createAt,
        count
      }));
    }

    return [];
  })();

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "12px"
      }}
    >
      <Typography sx={{ ...theme.typography.variable.xlBold100 }}>{`${selType} ${selDate} 조회`}</Typography>
      <ResponsiveContainer width="100%">
        <BarChart data={chartData} margin={{ top: 30, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="createAt" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#FF9900" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
}
