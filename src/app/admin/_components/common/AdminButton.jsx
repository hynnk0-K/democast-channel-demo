"use client";

import { Button, Typography, useTheme } from "@mui/material";

export default function AdminButton({ type = "search", width, height = "32px", onClick, text, children }) {
  const theme = useTheme();
  // width가 있으면 width 사용, 없으면 flex 사용
  const layoutStyle = width ? { width } : { display: "flex", alignItems: "center", justifyContent: "center" };
  const buttonType = {
    search: {
      button: {
        bgcolor: "hsla(0, 0%, 40%, 1)",
        border: "1px solid hsla(0, 0%, 40%, 1)"
      },
      text: {
        color: "hsla(0, 0%, 100%, 1)"
      }
    },
    reset: {
      button: {
        bgcolor: "transparent",
        border: "1px solid hsla(0, 0%, 40%, 1)"
      },
      text: {
        color: "hsla(0, 0%, 40%, 1)"
      }
    }
  };

  const buttonStyle = buttonType[type];

  return (
    <Button
      onClick={onClick}
      sx={{
        height: height,
        borderRadius: "4px",
        ...buttonStyle.button,
        ...layoutStyle
      }}
    >
      <Typography
        sx={{
          ...theme.typography.variable.xsMedium150,
          ...buttonStyle.text
        }}
      >
        {text}
      </Typography>
      {children}
    </Button>
  );
}
