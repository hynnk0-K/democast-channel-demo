"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Button,
  ListItem,
  MenuItem,
  Select as MuiSelect,
  Typography,
  useTheme,
} from "@mui/material";
import { ChevronDown } from "lucide-react";
import useIsMobile from "@/hooks/useIsMobile";
import BottomListSheet from "./BottomListSheet";

const SelectIcon = ({ ...props }) => (
  <ChevronDown {...props} strokeWidth={1.5} size={20} stroke="var(--text-G7)" />
);

export default function CustomSelect({
  label = "",
  items = [],

  defaultValue = "",
  value,
  onChange,
  doubleSelect = false, 

  placeholder,
  bordered = false,
  disabled = false,
  sx = {},
  textSx = {},
  width,
  maxWidth,

  menuProps = {},

  hasTitleItem = false,
  mobileTitle = "전체",
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  const [sheetOpen, setSheetOpen] = useState(false);

  const computedPlaceholder = placeholder ?? (defaultValue ? defaultValue : "");

  const titleItem = hasTitleItem ? items[0] : mobileTitle;
  const optionItems = hasTitleItem ? items.slice(1) : items;


  const handleChange = (val) => {
    if (value === undefined) setInternalValue(val);
    onChange?.(val);
  };

  const selectSx = (theme) => {
    const base = {
      minWidth: "52px",
      width: width || "auto",
      maxWidth: maxWidth || "none",
      height: "24px",
      ...theme.typography.variable.xsRegular140,
      "& .MuiOutlinedInput-notchedOutline": { border: "none" },
      "& .MuiSelect-select": {
        padding: "0 32px 0 0 !important",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      },
      "& .MuiSelect-icon": {
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        width: "24px",
      },
      ...sx,
    };

    if (!bordered) {
      return {
        ...base,
        "& .MuiOutlinedInput-notchedOutline": { border: "none" },
      };
    }

    return {
      ...base,
      height: 36,
      "& .MuiSelect-select": {
        padding: "0 32px 0 8px !important",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      },
      "& .MuiOutlinedInput-notchedOutline": {
        border: "1px solid #e5e5e5 !important",
        borderRadius: "8px",
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "#e5e5e5 !important",
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "#e5e5e5 !important",
        boxShadow: "none",
      },
      "& .MuiInputBase-root.Mui-focused": {
        boxShadow: "none",
      },
      "& .MuiOutlinedInput-root": {
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "#e5e5e5 !important",
        },
      },
    };
  };

  const defaultMenuProps = {
    PaperProps: bordered
      ? {
          className: "select-menu-paper",
          sx: {
            mt: 1,
            borderRadius: "8px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
            maxHeight: 222,
            overflowY: "auto",
          },
        }
      : { className: "select-menu-paper" },

    MenuListProps: { className: "select-menu-list" },

    anchorOrigin: { vertical: "bottom", horizontal: "left" },
    transformOrigin: { vertical: "top", horizontal: "left" },
  };

  const mergedMenuProps = {
    ...defaultMenuProps,
    ...menuProps,
    PaperProps: {
      ...defaultMenuProps.PaperProps,
      ...(menuProps?.PaperProps || {}),
    },
  };

  const displayText = useMemo(() => {
    if (!currentValue) return computedPlaceholder || "";
    return currentValue;
  }, [currentValue, computedPlaceholder]);

  return (
    <>
      <Box display="flex" alignItems="center" gap={label ? 1 : 0}>
        {label && (
          <Typography
            sx={{
              fontSize: "0.75rem",
              color: theme.palette.etc.text8,
              fontWeight: 500,
              ...textSx,
            }}
          >
            {label}
          </Typography>
        )}

        {isMobile ? (
          <Button
            type="button"
            onClick={() => !disabled && setSheetOpen(true)}
            disabled={disabled}
            sx={(theme) => ({
              ...selectSx(theme),
              justifyContent: "flex-start",
              textTransform: "none",
              padding: 0,
              minWidth: width || "auto",
              maxWidth: maxWidth || "none",
              color: theme.palette.etc.textBlack,
              "&:disabled": { opacity: 0.6 },
            })}
          >
            <Box
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: bordered ? "0.875rem" : "0.75rem",
                  color: currentValue ? theme.palette.etc.textBlack : "#bdbdbd",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  ...(textSx || {}),
                }}
              >
                {displayText}
              </Typography>
              <SelectIcon />
            </Box>
          </Button>
        ) : (
          <MuiSelect
            size="small"
            value={currentValue}
            onChange={(e) => handleChange(e.target.value)}
            displayEmpty
            disabled={disabled}
            IconComponent={SelectIcon}
            sx={selectSx}
            renderValue={(selected) => {
              if (!selected) {
                return computedPlaceholder ? (
                  <Typography
                    sx={{
                      color: "#bdbdbd",
                      fontSize: bordered ? "0.875rem" : "0.75rem",
                    }}
                  >
                    {computedPlaceholder}
                  </Typography>
                ) : (
                  ""
                );
              }
              return (
                <Typography
                  sx={{
                    fontSize: bordered ? "0.875rem" : "0.75rem",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {selected}
                </Typography>
              );
            }}
            MenuProps={mergedMenuProps}
          >
            {items.map((item) => (
              <MenuItem
                key={item}
                value={item}
                sx={{
                  maxWidth: maxWidth || "none",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "block",
                }}
              >
                {item}
              </MenuItem>
            ))}
          </MuiSelect>
        )}

        {!isMobile && doubleSelect && (
          <MuiSelect
            size="small"
            value={currentValue}
            onChange={(e) => handleChange(e.target.value)}
            displayEmpty
            disabled={disabled}
            IconComponent={SelectIcon}
            sx={(theme) => ({
              ...selectSx(theme),
              ...sx,
            })}
            MenuProps={mergedMenuProps}
            renderValue={(selected) => (!selected ? computedPlaceholder : selected)}
          >
            {items.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </MuiSelect>
        )}
      </Box>

      {isMobile && (
        <BottomListSheet open={sheetOpen} onClose={() => setSheetOpen(false)}>

          {hasTitleItem && titleItem && (
            <ListItem
              sx={{
                ...theme.layouts.flexAlignCenter,
                minHeight: "56px",
                height: "56px",
                ...theme.typography.variable.smRegular150,
                color: theme.palette.etc.text8,
                padding: "18px 30px",
                cursor: "pointer",
              }}
              onClick={() => {
                handleChange(titleItem); 
                setSheetOpen(false);
              }}
            >
              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {titleItem}
              </Box>
            </ListItem>
          )}

          {optionItems.map((item, idx) => (
            <ListItem
              key={`${item}-${idx}`}
              sx={{
                ...theme.layouts.flexAlignCenter,
                minHeight: "56px",
                height: "56px",
                ...theme.typography.variable.smMedium150,
                color: theme.palette.etc.text5,
                padding: "18px 30px",
                cursor: "pointer",
              }}
              onClick={() => {
                handleChange(item);
                setSheetOpen(false);
              }}
            >
              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {item}
              </Box>
            </ListItem>
          ))}
        </BottomListSheet>
      )}
    </>
  );
}
