import { useState } from "react";
import { Box, MenuItem, Select as MuiSelect, Typography } from "@mui/material";
import { ChevronDown } from "lucide-react";
import useIsMobile from "@/hooks/useIsMobile";
import theme from "../../theme/theme";

const SelectIcon = ({ ...props }) => (
  <ChevronDown 
    {...props} 
    strokeWidth={1.5} 
    size={20} 
    stroke="var(--text-G7)"
  />
);

const MobileSelectIcon = ({ ...props }) => (
  <ChevronDown 
    {...props} 
    strokeWidth={1.5} 
    size={16} 
    stroke="var(--text-G7)"
  />
);

export default function CustomSelect({
  label = "",
  items = [],
  width = 120,
  height, // 높이 prop 추가

  defaultValue = "",
  value,
  onChange,
  doubleSelect = false,

  placeholder,
  bordered = false,
  disabled = false,
  sx = {},
  textSx = {},
}) {
  const isMobile = useIsMobile();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  const getHeight = (forBordered = false) => {
    if (height) {
      return typeof height === "string" ? parseInt(height, 10) : height;
    }
    if (forBordered) {
      return isMobile ? 34 : 36;
    }
    return isMobile ? 34 : 24;
  };

  const handleChange = (e) => {
    const val = e.target.value;
    if (value === undefined) setInternalValue(val);
    onChange?.(val);
  };

  const selectSx = (theme) => {
    const actualHeight = getHeight();
    
    const base = {
      minWidth: isMobile ? "48px" : "52px",
      width,
      maxWidth: width,
      height: `${actualHeight}px`,
      ...theme.typography.variable.xsRegular140,
      fontSize: isMobile ? "12px" : "0.75rem",
      color: theme.palette.etc.text7,
      "& .MuiOutlinedInput-notchedOutline": { border: "none" },
      "& .MuiSelect-select": {
        padding: isMobile ? "0 24px 0 0 !important" : "0 32px 0 0 !important",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        fontSize: isMobile ? "12px" : "0.75rem",
      },
      "& .MuiSelect-icon": {
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        width: isMobile ? "20px" : "24px",
      },
    };

    if (!bordered) {
      return {
        ...base,
        "& .MuiOutlinedInput-notchedOutline": { border: "none" },
      };
    }

    const borderedHeight = getHeight(true);
    
    return {
      ...base,
      height: `${borderedHeight}px`,
      "& .MuiSelect-select": {
        padding: isMobile ? "0 24px 0 8px !important" : "0 32px 0 8px !important",
        fontSize: isMobile ? "12px" : "0.75rem",
      },
      "& .MuiOutlinedInput-notchedOutline": {
        border: "1px solid #e5e5e5 !important",
        borderRadius: isMobile ? "6px" : "8px",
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

  const computedPlaceholder = placeholder ?? (defaultValue ? defaultValue : "");

  return (
    <Box 
      display="flex" 
      alignItems="center" 
      gap={label ? 1 : 0}
      sx={{ width: width === "100%" ? "100%" : "auto" }}
    >
      {label && (
        <Typography
          sx={(theme) => ({
            fontSize: isMobile ? "12px" : "0.75rem",
            fontWeight: 500,
            color: theme.palette.etc.text12,
            ...textSx,
          })}
        >
          {label}
        </Typography>
      )}

      <MuiSelect
        size="small"
        value={currentValue}
        onChange={handleChange}
        displayEmpty
        disabled={disabled}
        IconComponent={isMobile ? MobileSelectIcon : SelectIcon}
        sx={selectSx}
        renderValue={(selected) => {
          if (!selected) {
            return computedPlaceholder ? (
              <Typography
                sx={(theme) => ({
                  color: theme.palette.etc.text12,
                  fontSize: isMobile ? "12px" : (bordered ? "0.75rem" : "0.75rem"),
                })}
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
                fontSize: isMobile ? "12px" : (bordered ? "0.75rem" : "0.75rem"),
                color: "inherit",
              }}
            >
              {selected}
            </Typography>
          );
        }}
        MenuProps={{
          disablePortal: false,
          autoWidth: false,
          disableScrollLock: true,
          PaperProps: {
            className: "select-menu-paper",
            sx: {
              borderRadius: isMobile ? "6px" : "8px",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
              maxHeight: isMobile ? 200 : 222,
              overflowY: "auto",
              overflowX: "hidden",
              width: isMobile ? "auto" : width,
              minWidth: isMobile ? "unset" : "139px",
              "& .MuiMenuItem-root": {
                minWidth: isMobile ? "unset" : "139px",
                fontSize: isMobile ? "0.75rem !important" : "0.875rem",
                letterSpacing: isMobile ? "-0.5px" : 0,
                minHeight: "30px",
                height: "30px",
                padding: "0 12px",
                minWidth: "139px",
                display: "flex",
                alignItems: "center",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                color: theme.palette.etc.text5,
              },
            },
          },
          MenuListProps: { 
            className: "select-menu-list",
            sx: {
              padding: "4px 0",
              maxHeight: "inherit",
              overflowY: "auto",
              overflowX: "hidden"
            },
          },
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "left",
          },
          transformOrigin: {
            vertical: "top",
            horizontal: "left",
          },
          disablePortal: false,
        }}
      >
        {items.map((item) => (
          <MenuItem key={item} value={item}>
            {item}
          </MenuItem>
        ))}
      </MuiSelect>
    </Box>
  );
}