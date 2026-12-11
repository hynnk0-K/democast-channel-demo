"use client";

import { Stack, Switch, Typography, useTheme } from "@mui/material";

export default function CustomSwitchToggle({ checked = false, onChange }) {
  const theme = useTheme();
  const handleToggle = e => {
    const isChecked = e.target.checked;
    onChange?.(isChecked ? "Y" : "N");
  };

  return (
    <Stack
      direction="row"
      spacing={0.5}
      alignItems="center"
      justifyContent="center"
      sx={{
        width: "100%",
        height: "100%",
        overflow: "hidden"
      }}
    >
      <Switch
        checked={checked}
        onChange={handleToggle}
        size="small"
        sx={{
          p: 0,
          "& .MuiSwitch-track": {
            backgroundColor: theme.palette.gray.G50
          },
          "& .MuiSwitch-switchBase.Mui-checked": {
            color: "#00E38C"
          },
          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
            backgroundColor: "#00E38C"
          }
        }}
      />
      <Typography
        sx={{
          fontSize: "0.75rem",
          fontWeight: 500,
          color: checked ? "#00E38C" : "#888"
        }}
      >
        {checked ? "ON" : "OFF"}
      </Typography>
    </Stack>
  );
}
