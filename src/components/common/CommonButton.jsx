"use client";

import { useState } from "react";

import { Button, Stack, Typography, useTheme } from "@mui/material";

import { CommonCheckBox } from "@/components/common";

export default function CommonButton({
  maxWidth,
  maxHeight,
  text,
  onClick,
  sx = {},
  textSx = {},
  showCheck = false,
  checked: controlledChecked, 
  className,
  textClassName,
  component = "button",
  children
}) {
  const theme = useTheme();
  const [Checked, setChecked] = useState(false);
  const [internalChecked, setInternalChecked] = useState(false);
  const isControlled = typeof controlledChecked === "boolean";
  const checked = isControlled ? controlledChecked : internalChecked;
  const resolvedSx = typeof sx === "function" ? sx(theme) : sx;
  const resolvedTextSx = typeof textSx === "function" ? textSx(theme) : textSx;


  const handleClick = e => {
    if (component === "label") {
      // 라벨이면 버튼 클릭은 내비두고, onClick만 막음
      return;
    }
    if (showCheck) {
      const newChecked = !checked;
      if (!isControlled) {
        setInternalChecked(newChecked);
      }
      onClick?.(newChecked);
    } else {
      onClick?.();
    }
  };

  const handleCheckboxChange = e => {
    const newChecked = e.target.checked;

    if (!isControlled) {
      setInternalChecked(newChecked);
    }

    onClick?.(newChecked);
  };

  return (
    <Button
      component={component}
      className={className}
      onClick={handleClick}
      sx={{
        width: "100%",
        maxWidth: maxWidth,
        height: "auto",
        maxHeight: maxHeight,
        bgcolor: theme.palette.etc.text7,
        ...resolvedSx,
      }}
    >
      {showCheck ? (
        <Stack direction="row" alignItems="center" spacing="10px">
          <CommonCheckBox checked={checked} onChange={handleCheckboxChange}/>
          {text && (
            <Typography className={textClassName} sx={resolvedTextSx}>
              {text}
            </Typography>
          )}
        </Stack>
      ) : (
        <>
          {text && (
            <Typography className={textClassName} sx={resolvedTextSx}>
              {text}
            </Typography>
          )}
          {children}
        </>
      )}
    </Button>
  );
}
