"use client";

import { useState } from "react";

import { Box, Button, MenuItem, Select, useTheme } from "@mui/material";

import BottomListSheet from "@/components/common/BottomListSheet";

import useIsMobile from "@/hooks/useIsMobile";
import { ChevronDown } from "lucide-react";

const sortOptions = [
  { label: "최신순", value: "DESC" },
  { label: "오래된순", value: "ASC" }
];

const sizeOptions = [
  { label: "10개 보기", value: 10 },
  { label: "50개 보기", value: 50 },
  { label: "100개 보기", value: 100 }
];

const SelectIcon = props => <ChevronDown {...props} strokeWidth={1.5} size={20} />;

export default function InboxFilters({
  selChannelAuthor,
  setSelChannelAuthor,
  paramsSort,
  setParamsSort,
  paramsSize,
  setParamsSize,
  channelAuthorList,
  setPage
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [isChannelBottomListSheetOpen, setIsChannelBottomListSheetOpen] = useState(false);
  const [isSortBottomListSheetOpen, setIsSortBottomListSheetOpen] = useState(false);
  const [isSizeBottomListSheetOpen, setIsSizeBottomListSheetOpen] = useState(false);

  const handleChannelChange = value => {
    setSelChannelAuthor(value === "" ? {} : value);
    setPage(0);
    scrollToTop();
  };

  const handleSortChange = value => {
    setParamsSort(value);
    setPage(0);
    scrollToTop();
  };

  const handleSizeChange = value => {
    setParamsSize(value);
    setPage(0);
    scrollToTop();
  };

  const scrollToTop = () => {
    const el = document.getElementById(isMobile ? "inbox-scroll-body" : "home-scroll-root");
    if (el) {
      el.scrollTo({ top: 0 });
    }
  };

  return (
    <Box
      sx={{
        ...theme.layouts.flexAlignCenter,
        gap: "16px",
        width: "100%",
        height: isMobile ? "24px" : "32px",
        margin: isMobile ? "8px 0" : undefined,
        flexShrink: 0,
        marginTop: "30px",
        ...(isMobile && { marginTop: 0 })
      }}
    >
      {isMobile ? (
        <>
          <Button
            variant="text"
            onClick={() => setIsChannelBottomListSheetOpen(true)}
            sx={{
              minWidth: "auto",
              width: "60px",
              height: "24px",
              padding: 0,
              ...theme.typography.variable.fix13Regular150,
              color: theme.palette.etc.text1,
              ...theme.layouts.flexContainerBetween,
              gap: "4px",
              "&:hover": {
                backgroundColor: "transparent"
              }
            }}
          >
            <span className="text-max-1line">
              {!selChannelAuthor?.channelName ? "전체" : `${selChannelAuthor.channelName}, ${selChannelAuthor.displayName}`}
            </span>
            <ChevronDown strokeWidth={1.5} size={20} style={{ flexShrink: 0 }} />
          </Button>
          <BottomListSheet
            open={isChannelBottomListSheetOpen}
            onClose={() => setIsChannelBottomListSheetOpen(false)}
            items={[
              { label: "전체", value: "" },
              ...channelAuthorList.map(item => ({
                label: `${item.channelName}, ${item.displayName}`,
                value: item,
                key: item.channelId
              }))
            ]}
            onItemClick={handleChannelChange}
          />

          <Button
            className="text-max-1line"
            onClick={() => setIsSortBottomListSheetOpen(true)}
            sx={{
              minWidth: "auto",
              width: "82px",
              height: "24px",
              padding: 0,
              ...theme.typography.variable.fix13Regular150,
              color: theme.palette.etc.text1,
              ...theme.layouts.flexContainerBetween,
              gap: "4px",
              "&:hover": {
                backgroundColor: "transparent"
              }
            }}
          >
            <span className="text-max-1line">{sortOptions.find(opt => opt.value === paramsSort)?.label ?? "최신순"}</span>
            <ChevronDown strokeWidth={1.5} size={20} style={{ marginLeft: "8px" }} />
          </Button>
          <BottomListSheet
            open={isSortBottomListSheetOpen}
            onClose={() => setIsSortBottomListSheetOpen(false)}
            items={sortOptions.map(opt => ({
              label: opt.label,
              value: opt.value
            }))}
            onItemClick={handleSortChange}
          />
        </>
      ) : (
        <Select
          displayEmpty
          value={selChannelAuthor}
          onChange={e => handleChannelChange(e.target.value)}
          renderValue={selected => {
            if (!selected.channelName) return "전체";
            if (typeof selected === "string") return selected;

            return `${selected.channelName}, ${selected.displayName}`;
          }}
          IconComponent={SelectIcon}
          sx={{
            minWidth: "52px",
            height: "24px",
            ...theme.typography.variable.xsRegular140,
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            "& .MuiSelect-select": {
              padding: "0 32px 0 0 !important",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            },
            "& .MuiSelect-icon": {
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: "24px"
            }
          }}
          MenuProps={{
            PaperProps: { className: "select-menu-paper" },
            MenuListProps: { className: "select-menu-list" },
            anchorOrigin: {
              vertical: "bottom",
              horizontal: "left"
            },
            transformOrigin: {
              vertical: "top",
              horizontal: "left"
            }
          }}
        >
          <MenuItem value="">전체</MenuItem>
          {channelAuthorList.map(item => (
            <MenuItem key={item.channelId} value={item}>
              {`${item.channelName}, ${item.displayName}`}
            </MenuItem>
          ))}
        </Select>
      )}

      {!isMobile && (
        <Select
          displayEmpty
          value={paramsSort}
          onChange={e => handleSortChange(e.target.value)}
          renderValue={selected => sortOptions.find(opt => opt.value === selected)?.label ?? "최신순"}
          IconComponent={SelectIcon}
          sx={{
            width: "80px",
            height: "24px",
            ...theme.typography.variable.xsRegular140,
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            "& .MuiSelect-select": {
              padding: "0 32px 0 0 !important"
            },
            "& .MuiSelect-icon": {
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: "24px"
            }
          }}
          MenuProps={{
            PaperProps: { className: "select-menu-paper" },
            MenuListProps: { className: "select-menu-list" },
            anchorOrigin: {
              vertical: "bottom",
              horizontal: "left"
            },
            transformOrigin: {
              vertical: "top",
              horizontal: "left"
            }
          }}
        >
          {sortOptions.map(opt => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      )}

      {isMobile ? (
        <>
          <Button
            className="text-max-1line"
            onClick={() => setIsSizeBottomListSheetOpen(true)}
            sx={{
              marginLeft: "auto",
              minWidth: "52px",
              height: "24px",
              padding: 0,
              ...theme.typography.variable.fix13Regular150,
              color: theme.palette.etc.text1,
              ...theme.layouts.flexContainerBetween,
              gap: "4px",
              "&:hover": {
                backgroundColor: "transparent"
              }
            }}
          >
            {sizeOptions.find(opt => opt.value === paramsSize)?.label ?? "선택"}
            <ChevronDown strokeWidth={1.5} size={20} style={{ marginLeft: "8px" }} />
          </Button>
          <BottomListSheet
            open={isSizeBottomListSheetOpen}
            onClose={() => setIsSizeBottomListSheetOpen(false)}
            items={sizeOptions.map(opt => ({
              label: opt.label,
              value: opt.value,
              key: opt.value
            }))}
            onItemClick={value => {
              handleSizeChange(value);
              setIsSizeBottomListSheetOpen(false);
            }}
          />
        </>
      ) : (
        <Select
          displayEmpty
          value={paramsSize}
          onChange={e => handleSizeChange(e.target.value)}
          renderValue={selected => (selected === "" ? "선택" : `${selected}개 보기`)}
          IconComponent={SelectIcon}
          sx={{
            marginLeft: "auto",
            minWidth: "52px",
            height: "24px",
            ...theme.typography.variable.xsRegular140,
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            "& .MuiSelect-select": { padding: "0 32px 0 0 !important" },
            "& .MuiSelect-icon": {
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: "24px"
            }
          }}
          MenuProps={{
            PaperProps: { className: "select-menu-paper" },
            MenuListProps: { className: "select-menu-list" },
            anchorOrigin: {
              vertical: "bottom",
              horizontal: "right"
            },
            transformOrigin: {
              vertical: "top",
              horizontal: "right"
            }
          }}
        >
          {sizeOptions.map(opt => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      )}
    </Box>
  );
}
