import { useMemo, useState } from "react";
import { Box, Button, ListItem, MenuItem, Select as MuiSelect, Typography, useTheme } from "@mui/material";
import { ChevronDown } from "lucide-react";
import useIsMobile from "@/hooks/useIsMobile";
import BottomListSheet from "@/components/common/BottomListSheet";


const SelectIcon = ({ ...props }) => (
  <ChevronDown 
    {...props} 
    strokeWidth={1.5} 
    size={20} 
    stroke="var(--text-G7)"
  />
);

export default function CustomSelect({
  label = "",
  items = [],
  width = 120,

  defaultValue = "",
  value,
  onChange,
  doubleSelect = false,

  placeholder,
  bordered = false,
  disabled = false,
  sx = {},
  textSx = {},
  maxWidth,
  hasTitleItem = false,
  mobileTitle = "",
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  const [sheetOpen, setSheetOpen] = useState(false);

  const handleChange = (e) => {
    const val = e.target.value;
    if (value === undefined) setInternalValue(val);
    onChange?.(val);
  };

  const selectSx = (theme) => {
    const base = {
      minWidth: "52px",
      width,
      height: "24px",
      ...theme.typography.variable.xsRegular140,
      color: theme.palette.etc.text7,
      "& .MuiOutlinedInput-notchedOutline": { border: "none" },
      "& .MuiSelect-select": {
        padding: "0 32px 0 0 !important",
        whiteSpace: "nowrap",
        overflow: "hidden",
        // textOverflow: "ellipsis"
      },
      "& .MuiSelect-icon": {
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        width: "24px"
      }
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
        }
      }
    };
  };

  const computedPlaceholder =
    placeholder ?? (defaultValue ? defaultValue : "");

  const displayText = useMemo(() => {
    if (!currentValue) return computedPlaceholder || "";
    return currentValue;
  }, [currentValue, computedPlaceholder]);

  return (
    <Box display="flex" alignItems="center" gap={label ? 1 : 0}>
      {label && (
        <Typography
          sx={(theme) => ({
            fontSize: "0.75rem",
            fontWeight: 500,
            color: theme.palette.etc.text7,
            ...textSx,
          })}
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
      ) :
      (
      <MuiSelect
        size="small"
        value={currentValue}
        onChange={handleChange}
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
          return selected;
        }}
        MenuProps={{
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
        }}
      >
        {items.map((item) => (
          <MenuItem key={item} value={item}>
            {item}
          </MenuItem>
        ))}
      </MuiSelect>
      )}
    {/*  모바일: BottomListSheet */}
    {isMobile && (
      <BottomListSheet open={sheetOpen} onClose={() => setSheetOpen(false)}>
        {/* 타이틀 아이템 사용 여부 */}
        {hasTitleItem ? (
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
              const titleItem = items[0];
              if (titleItem !== undefined) {
                if (value === undefined) setInternalValue(titleItem);
                onChange?.(titleItem);
              }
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
              {items[0]}
            </Box>
          </ListItem>
        ) : null}

        {/* 옵션 목록: hasTitleItem이면 items[1...]만 */}
        {(hasTitleItem ? items.slice(1) : items).map((item, idx) => (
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
              if (value === undefined) setInternalValue(item);
              onChange?.(item);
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

    </Box>
  );
}

// {doubleSelect && (
//   <MuiSelect
//     size="small"
//     value={currentValue}
//     onChange={handleChange}
//     displayEmpty
//     disabled={disabled}
//     IconComponent={ExpandMoreIcon}
//     sx={(theme) => ({
//       ...selectSx(theme),
//       ...sx,
//     })}
//     renderValue={(selected) =>
//       !selected ? computedPlaceholder : selected
//     }
//   >
//     {items.map((item) => (
//       <MenuItem key={item} value={item}>
//         {item}
//       </MenuItem>
//     ))}
//   </MuiSelect>
// )}