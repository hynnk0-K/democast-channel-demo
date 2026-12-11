"use client";

import { Typography } from "@mui/material";

export default function CardStatusText({ active = false, activeText = "ON", inactiveText = "OFF" }) {
  return (
    <Typography
      sx={{
        fontSize: "0.75rem",
        fontWeight: 500,
        color: active ? "#00E38C" : "#888",
        textAlign: "center"
      }}
    >
      {active ? activeText : inactiveText}
    </Typography>
  );
}
