import { useState } from "react";

import { Box, Checkbox, FormControlLabel, ListItem, Menu, MenuItem, Typography, useTheme } from "@mui/material";

import BottomListSheet from "@/components/common/BottomListSheet";

import useIsMobile from "@/hooks/useIsMobile";
import { Check, Settings } from "lucide-react";

export default function SettingMenu({ onChange }) {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [commentYn, setCommentYn] = useState(true);
  const open = Boolean(anchorEl);

  const isMobile = useIsMobile();

  const handleClick = event => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleSelect = value => {
    setCommentYn(value);
    onChange?.(value);
  };

  const mobileItems = [
    {
      key: "on",
      label: "켜짐",
      value: true
    },
    {
      key: "off",
      label: "꺼짐",
      value: false
    }
  ];

  return (
    <>
      <Box
        onClick={handleClick}
        sx={{
          backgroundColor: "#e4e4e4",
          padding: "4px 10px",
          position: "absolute",
          right: "20px",
          bottom: "20px",
          height: "32px",
          borderRadius: "8px",
          boxSizing: "border-box",
          ...theme.layouts.flexContainerCenter,
          gap: "6px",
          marginLeft: "auto",
          cursor: "pointer"
        }}
      >
        <Settings size={isMobile ? 16 : 20} color={isMobile ? theme.palette.etc.text8 : theme.palette.etc.textBlack} />
        <Typography
          sx={{
            ...theme.typography.variable.defaultMedium100,
            color: isMobile ? theme.palette.etc.text8 : theme.palette.etc.textBlack,
            ...(isMobile && { ...theme.typography.variable.smMedium100 })
          }}
        >
          {isMobile ? "댓글 설정" : "설정"}
        </Typography>
      </Box>

      {isMobile && (
        <BottomListSheet open={open} onClose={handleClose}>
          <ListItem
            sx={{
              minHeight: "56px",
              height: "56px",
              ...theme.typography.variable.smRegular150,
              color: theme.palette.etc.text8,
              padding: "0 30px"
            }}
          >
            댓글 설정
          </ListItem>
          {mobileItems.map(v => {
            const isSelected = commentYn === v.value;
            return (
              <MenuItem
                key={v.key}
                value={v.value}
                onClick={() => {
                  handleSelect(v.value);
                  handleClose(false);
                }}
                sx={{
                  padding: "0 30px",
                  ...theme.typography.variable.smRegular140,
                  ...theme.layouts.flexAlignCenter,
                  gap: "8px"
                }}
              >
                {isSelected ? (
                  <Check strokeWidth={1.5} color={theme.palette.etc.text2} />
                ) : (
                  <Box sx={{ width: 24, height: 24 }} />
                )}
                {v.label}
              </MenuItem>
            );
          })}
        </BottomListSheet>
      )}
      {!isMobile && (
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          transformOrigin={{ vertical: "bottom", horizontal: "right" }}
          PaperProps={{
            sx: {
              width: 124,
              borderRadius: "6px",
              boxSizing: "border-box",
              padding: "6px 0",
              border: theme.presets.createBorder("#DCDFE6"),
              textAlign: "center",
              "& .MuiTypography-root": { padding: 0 }
            }
          }}
        >
          <Typography
            sx={{
              ...theme.typography.variable.defaultBold140,
              color: theme.palette.etc.textBlack,
              padding: "9px",
              boxSizing: "border-box",
              height: "40px",
              ...theme.layouts.flexContainerCenter,
              borderBottom: theme.presets.createBorder()
            }}
          >
            댓글 허용
          </Typography>

          <MenuItem
            onClick={() => handleSelect(true)}
            sx={{
              height: "40px",
              padding: "9px",
              boxSizing: "border-box",
              ...theme.layouts.flexContainerCenter,
              borderBottom: theme.presets.createBorder()
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  icon={
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        border: theme.presets.createBorder("#C5C5C5"),
                        borderRadius: "50%"
                      }}
                    />
                  }
                  checkedIcon={
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        backgroundColor: theme.palette.brand.primary,
                        borderRadius: "50%",
                        position: "relative", // ✅ 가상 요소 위치 기준
                        "&::after": {
                          content: '""',
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: 8,
                          height: 8,
                          backgroundColor: "#fff",
                          borderRadius: "50%"
                        }
                      }}
                    />
                  }
                  checked={commentYn === true}
                />
              }
              label="켜짐"
              sx={{
                flexGrow: 1,
                margin: 0,
                ...theme.layouts.flexContainerCenter,
                gap: "10px",
                "& .MuiTypography-root": { ...theme.typography.variable.smMedium150, color: theme.palette.etc.text5 }
              }}
            />
          </MenuItem>
          <MenuItem
            onClick={() => handleSelect(false)}
            sx={{
              height: "40px",
              padding: "9px",
              boxSizing: "border-box",
              ...theme.layouts.flexContainerCenter
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  icon={
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        border: theme.presets.createBorder("#C5C5C5"),
                        borderRadius: "50%"
                      }}
                    />
                  }
                  checkedIcon={
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        backgroundColor: theme.palette.brand.primary,
                        borderRadius: "50%",
                        position: "relative", // ✅ 가상 요소 위치 기준
                        "&::after": {
                          content: '""',
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: 8,
                          height: 8,
                          backgroundColor: "#fff",
                          borderRadius: "50%"
                        }
                      }}
                    />
                  }
                  checked={commentYn === false}
                />
              }
              label="꺼짐"
              sx={{
                flexGrow: 1,
                margin: 0,
                ...theme.layouts.flexContainerCenter,
                gap: "10px",
                "& .MuiTypography-root": { ...theme.typography.variable.smMedium150, color: theme.palette.etc.text5 }
              }}
            />
          </MenuItem>
        </Menu>
      )}
    </>
  );
}
