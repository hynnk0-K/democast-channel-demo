import { useEffect, useState } from "react";

import { Box, ListItem, MenuItem, Select, Typography, useTheme } from "@mui/material";

import BottomListSheet from "@/components/common/BottomListSheet";

import useIsMobile from "@/hooks/useIsMobile";
import dayjs from "dayjs";
import { ChevronDown } from "lucide-react";
import { useSession } from "next-auth/react";

import api from "@/utils/api";

const SelectIcon = props => <ChevronDown {...props} strokeWidth={1.5} />;

export default function WriteFilters({ watch, setValue, isEdit = false }) {
  const theme = useTheme();
  const { data: session } = useSession();
  const isMobile = useIsMobile();
  const today = dayjs().format("YYYY.MM.DD");
  const channelValue = watch("channelId");
  const categoryValue = watch("categoryId");
  const membershipValue = watch("membershipType");
  const openYn = watch("openYn");

  const [channelDrawerState, setChannelDrawerState] = useState(false);
  const [categoryDrawerState, setCategoryDrawerState] = useState(false);
  const [membershipDrawerState, setMembershipDrawerState] = useState(false);
  const [openYnDrawerState, setOpenYnDrawerState] = useState(false);

  const [categoryList, setCategoryList] = useState([]);

  const fetchCategories = async () => {
    try {
      const res = await api.get("/category");
      if (res?.data.returnCode === 200) {
        const list = res.data.data;
        setCategoryList(list);
        if (isEdit && watch("categoryName")) {
          const matchedCategory = list.find(v => v.categoryName === watch("categoryName"));
          if (matchedCategory) {
            setValue("categoryId", matchedCategory.categoryId);
          }
        }
      }
    } catch (err) {
      console.error("카테고리 불러오기 실패", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const membershipOptions =
    watch("gradeName") === "prime"
      ? [
          { code: "PAID_MEMBER", label: "유료회원" },
          { code: "FREE_MEMBER", label: "무료회원" },
          { code: "MEMBER", label: "회원" },
          { code: "NON_MEMBER", label: "비회원" }
        ]
      : [
          { code: "MEMBER", label: "회원" },
          { code: "NON_MEMBER", label: "비회원" }
        ];

  const openYnOptions = [
    { code: "Y", label: "공개" },
    { code: "N", label: "비공개" }
  ];

  return (
    <Box
      sx={{
        ...theme.layouts.flexContainerStart,
        gap: "16px",
        borderBottom: theme.presets.createBorder(),
        height: "28px",
        flexShrink: 0
      }}
    >
      {isMobile ? (
        <>
          <Box
            onClick={() => setChannelDrawerState(true)}
            sx={{
              width: "58px",
              ...theme.typography.variable.xsRegular140,
              ...theme.layouts.flexAlignCenter,
              gap: "4px"
            }}
          >
            <Box className="text-max-1line" sx={{ flex: 1, minWidth: 0 }}>
              {watch("channelName") || "채널"}
            </Box>

            <ChevronDown strokeWidth={2} size={20} style={{ flexShrink: 0 }} color={theme.palette.etc.text8} />
          </Box>
          <BottomListSheet open={channelDrawerState} onClose={() => setChannelDrawerState(false)}>
            <ListItem
              sx={{
                minHeight: "56px",
                height: "56px",
                ...theme.typography.variable.smRegular150,
                color: theme.palette.etc.text8,
                padding: "0 30px"
              }}
            >
              채널 선택
            </ListItem>
            {session?.user.channelList.map(v => (
              <MenuItem
                key={v.channelId}
                onClick={() => {
                  setValue("channelId", v.channelId);
                  setValue("channelName", v.name);
                  setValue("gradeName", v.gradeName);
                  setChannelDrawerState(false);
                }}
                sx={{ padding: "0 30px", ...theme.typography.variable.smRegular140 }}
              >
                {`${v.name}, ${session?.user.displayName}`}
              </MenuItem>
            ))}
          </BottomListSheet>
        </>
      ) : (
        <Select
          value={channelValue || ""}
          displayEmpty
          onChange={e => {
            const selectedId = e.target.value;
            const channel = session?.user.channelList.find(v => v.channelId === selectedId);

            setValue("channelId", selectedId, { shouldDirty: true });
            setValue("channelName", channel?.name || "");
            setValue("gradeName", channel?.gradeName || "");
          }}
          renderValue={selected => {
            const placeholder = isMobile ? "채널" : "채널선택";
            if (!selected) return placeholder;

            const channel = session?.user.channelList.find(v => v.channelId === selected);
            return channel?.name || placeholder;
          }}
          IconComponent={SelectIcon}
          sx={{
            width: "86px",
            ...theme.typography.variable.xsRegular140,
            ...theme.layouts.flexAlignCenter,
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            "& .MuiSelect-select": {
              padding: "0 20px 0 0 !important",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            },
            "& .MuiSelect-icon": { top: "-2px", right: 0, width: "20px", height: "20px" },
            color: !channelValue ? theme.palette.etc.text7 : theme.palette.etc.text5
          }}
          MenuProps={{
            PaperProps: { className: "select-menu-paper" },
            MenuListProps: { className: "select-menu-list" },
            anchorOrigin: { vertical: "bottom", horizontal: "left" },
            transformOrigin: { vertical: "top", horizontal: "left" }
          }}
        >
          <MenuItem disabled value="">
            채널선택
          </MenuItem>
          {session?.user.channelList.map(v => (
            <MenuItem key={v.channelId} value={v.channelId}>
              {v.name}
            </MenuItem>
          ))}
        </Select>
      )}

      {isMobile ? (
        <>
          <Box
            onClick={() => setCategoryDrawerState(true)}
            sx={{
              width: "82px",
              ...theme.typography.variable.xsRegular140,
              ...theme.layouts.flexAlignCenter,
              gap: "4px"
            }}
          >
            <Box className="text-max-1line" sx={{ flex: 1, minWidth: 0 }}>
              {watch("categoryName") || "카테고리"}
            </Box>

            <ChevronDown strokeWidth={2} size={20} style={{ flexShrink: 0 }} color={theme.palette.etc.text8} />
          </Box>
          <BottomListSheet open={categoryDrawerState} onClose={() => setCategoryDrawerState(false)}>
            <ListItem
              sx={{
                minHeight: "56px",
                height: "56px",
                ...theme.typography.variable.smRegular150,
                color: theme.palette.etc.text8,
                padding: "0 30px"
              }}
            >
              카테고리 분류
            </ListItem>
            {categoryList.map(v => (
              <MenuItem
                key={v.categoryId}
                value={v.categoryId}
                onClick={() => {
                  setValue("categoryId", v.categoryId);
                  setValue("categoryName", v.categoryName);
                  setCategoryDrawerState(false);
                }}
                sx={{ padding: "0 30px", ...theme.typography.variable.smRegular140 }}
              >
                {v.categoryName}
              </MenuItem>
            ))}
          </BottomListSheet>
        </>
      ) : (
        <Select
          value={categoryValue || ""}
          displayEmpty
          onChange={e => {
            setValue("categoryId", e.target.value, { shouldDirty: true });
          }}
          renderValue={selected => {
            const placeholder = "카테고리 분류";
            if (!selected) return placeholder;
            return categoryList.find(c => c.categoryId === selected)?.categoryName || placeholder;
          }}
          IconComponent={SelectIcon}
          sx={{
            width: "124px",
            ...theme.typography.variable.xsRegular140,
            ...theme.layouts.flexAlignCenter,
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            "& .MuiSelect-select": {
              padding: "0 20px 0 0 !important",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            },
            "& .MuiSelect-icon": { top: "-2px", right: 0, width: "20px", height: "20px" },
            color: !categoryValue ? theme.palette.etc.text7 : theme.palette.etc.text5
          }}
          MenuProps={{
            PaperProps: { className: "select-menu-paper" },
            MenuListProps: { className: "select-menu-list" }
          }}
        >
          <MenuItem disabled value="">
            카테고리 분류
          </MenuItem>
          {categoryList.map(v => (
            <MenuItem key={v.categoryId} value={v.categoryId}>
              {v.categoryName}
            </MenuItem>
          ))}
        </Select>
      )}

      {isMobile ? (
        <>
          <Box
            onClick={() => setMembershipDrawerState(true)}
            sx={{
              width: "82px",
              ...theme.typography.variable.xsRegular140,
              ...theme.layouts.flexAlignCenter,
              gap: "4px"
            }}
          >
            <Box className="text-max-1line" sx={{ flex: 1, minWidth: 0 }}>
              {membershipOptions.find(v => v.code === watch("membershipType"))?.label || "열람권한"}
            </Box>

            <ChevronDown strokeWidth={2} size={20} style={{ flexShrink: 0 }} color={theme.palette.etc.text8} />
          </Box>
          <BottomListSheet open={membershipDrawerState} onClose={() => setMembershipDrawerState(false)}>
            <ListItem
              sx={{
                minHeight: "56px",
                height: "56px",
                ...theme.typography.variable.smRegular150,
                color: theme.palette.etc.text8,
                padding: "0 30px"
              }}
            >
              열람 권한
            </ListItem>
            {membershipOptions.map(v => (
              <MenuItem
                key={v.code}
                value={v.code}
                onClick={() => {
                  setValue("membershipType", v.code);
                  setMembershipDrawerState(false);
                }}
                sx={{ padding: "0 30px", ...theme.typography.variable.smRegular140 }}
              >
                {v.label}
              </MenuItem>
            ))}
          </BottomListSheet>
        </>
      ) : (
        <Select
          value={membershipValue ?? ""}
          displayEmpty
          onChange={e => {
            console.log(e);
            setValue("membershipType", e.target.value, { shouldDirty: true });
          }}
          renderValue={selected => {
            if (!selected) return "열람권한";
            return membershipOptions.find(v => v.code === selected)?.label || "열람권한";
          }}
          IconComponent={SelectIcon}
          sx={{
            width: "90px",
            ...theme.typography.variable.xsRegular140,
            ...theme.layouts.flexAlignCenter,
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            "& .MuiSelect-select": {
              padding: "0 20px 0 0 !important",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            },
            "& .MuiSelect-icon": { top: "-2px", right: 0, width: "20px", height: "20px" },
            color: !membershipValue ? theme.palette.etc.text7 : theme.palette.etc.text5
          }}
          MenuProps={{
            PaperProps: { className: "select-menu-paper" },
            MenuListProps: { className: "select-menu-list" }
          }}
        >
          <MenuItem disabled value="">
            열람 권한
          </MenuItem>
          {membershipOptions.map(v => (
            <MenuItem key={v.code} value={v.code}>
              {v.label}
            </MenuItem>
          ))}
        </Select>
      )}

      {isMobile ? (
        <>
          <Box
            onClick={() => setOpenYnDrawerState(true)}
            sx={{
              width: "82px",
              ...theme.typography.variable.xsRegular140,
              ...theme.layouts.flexAlignCenter,
              gap: "4px"
            }}
          >
            <Box className="text-max-1line" sx={{ flex: 1, minWidth: 0 }}>
              {openYnOptions.find(v => v.code === openYn)?.label || "공개여부"}
            </Box>

            <ChevronDown strokeWidth={2} size={20} style={{ flexShrink: 0 }} color={theme.palette.etc.text8} />
          </Box>
          <BottomListSheet open={openYnDrawerState} onClose={() => setOpenYnDrawerState(false)}>
            <ListItem
              sx={{
                minHeight: "56px",
                height: "56px",
                padding: "0 30px",
                ...theme.typography.variable.smRegular150,
                color: theme.palette.etc.text8
              }}
            >
              공개여부
            </ListItem>
            {openYnOptions.map(v => (
              <MenuItem
                key={v.code}
                onClick={() => {
                  setValue("openYn", v.code);
                  setOpenYnDrawerState(false);
                }}
                sx={{ padding: "0 30px", ...theme.typography.variable.smRegular140 }}
              >
                {v.label}
              </MenuItem>
            ))}
          </BottomListSheet>
        </>
      ) : (
        <Select
          value={openYn || ""}
          displayEmpty
          onChange={e => {
            setValue("openYn", e.target.value, { shouldDirty: true });
          }}
          renderValue={selected => {
            if (!selected) return "공개여부";
            return selected === "Y" ? "공개" : "비공개";
          }}
          IconComponent={SelectIcon}
          sx={{
            width: "90px",
            ...theme.typography.variable.xsRegular140,
            ...theme.layouts.flexAlignCenter,
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            "& .MuiSelect-select": {
              padding: "0 20px 0 0 !important",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            },
            "& .MuiSelect-icon": { top: "-2px", right: 0, width: "20px", height: "20px" },
            color: !openYn ? theme.palette.etc.text7 : theme.palette.etc.text5
          }}
          MenuProps={{
            PaperProps: { className: "select-menu-paper" },
            MenuListProps: { className: "select-menu-list" }
          }}
        >
          <MenuItem disabled value="">
            공개여부
          </MenuItem>
          <MenuItem value="Y">공개</MenuItem>
          <MenuItem value="N">비공개</MenuItem>
        </Select>
      )}
      {!isMobile && (
        <Box sx={{ ...theme.layouts.flexContainerStart, gap: "8px", marginLeft: "auto" }}>
          <Typography sx={{ ...theme.typography.variable.xsRegular150, fontWeight: 500, color: theme.palette.etc.textBlack }}>
            등록일
          </Typography>
          <Typography sx={{ ...theme.typography.variable.xsRegular150, color: theme.palette.etc.textBlack }}>{today}</Typography>
        </Box>
      )}
    </Box>
  );
}
