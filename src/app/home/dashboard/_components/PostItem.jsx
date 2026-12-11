import { useMemo, useState } from "react";

import Image from "next/image";

import { Box, Button, Checkbox, Stack, Typography, useTheme } from "@mui/material";
import SvgIcon from "@mui/material/SvgIcon";

import { PostThumbnailBox } from "@/app/home/dashboard/_components";
import useIsMobile from "@/hooks/useIsMobile";

import useHomeStore from "@/store/homeStore";

function ThinBoxOutlineIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <rect x="5" y="5" width="14" height="14" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1" />
    </SvgIcon>
  );
}

function ThinBoxCheckedIcon({ theme, ...props }) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      {/* 박스: 바탕 + 테두리 */}
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2"
        ry="2"
        fill={theme.palette.brand.primary}
        stroke={theme.palette.brand.primary}
        strokeWidth="1"
      />

      {/* 체크 표시: 흰색 */}
      <path
        d="M7.5 12.5l3 3 6-6"
        fill="none"
        stroke={theme.palette.etc.textWhite}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

function ThinBoxIndeterminateIcon({ theme, ...props }) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2"
        ry="2"
        fill={theme.palette.brand.primary}
        stroke={theme.palette.brand.primary}
        strokeWidth="1"
      />
      <path d="M8 12h8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </SvgIcon>
  );
}

const GRID_TEMPLATE = "40px 370px 100px 70px 70px 100px 50px 50px 50px";
const GRID_TEMPLATE_NO_CB = "370px 100px 70px 70px 100px 50px 50px 50px";

const GRID_TEMPLATE_NO_MEMBERSHIP = "40px 370px 100px 70px 100px 50px 50px 50px";
const GRID_TEMPLATE_NO_CB_NO_MEMBERSHIP = "370px 100px 70px 100px 50px 50px 50px";

export default function PostItem({
  thumbnail,
  title,
  date,
  content,
  type = "텍스트",
  status = "공개",
  view = 0,
  comment = 0,
  membershipType = "-",
  like,
  border = false,
  postId,
  selectable = true,
  selected = false,
  onSelectToggle,
  clickable = true,
  onEditClick,
  showMembershipType = true,
  context = "dashboard"
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const isDarkMode = typeof window !== "undefined" && document.documentElement.getAttribute("data-theme") === "DARK";

  const isVideo = type === "동영상";
  const typeIcon = isVideo
    ? isDarkMode
      ? "/icon-dashboard-video-white.svg"
      : "/icon-dashboard-video-black.svg"
    : isDarkMode
      ? "/icon-dashboard-text-white.svg"
      : "/icon-dashboard-text-black.svg";

  const extractImageSrcFromHtml = html => {
    if (!html) return null;
    const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
    return match?.[1] || null;
  };

  const openPostModal = () => {
    useHomeStore.getState().openPostModal(`/post/${postId}`, {});
  };

  const gridTemplate = useMemo(() => {
    if (!showMembershipType) {
      return selectable ? GRID_TEMPLATE_NO_MEMBERSHIP : GRID_TEMPLATE_NO_CB_NO_MEMBERSHIP;
    }
    return selectable ? GRID_TEMPLATE : GRID_TEMPLATE_NO_CB;
  }, [selectable, showMembershipType]);

  return (
    <Stack
      direction={"row"}
      alignItems={{ sm: "center" }}
      spacing={{ xs: 2, sm: 0 }}
      onClick={e => {
        if (e.target.closest(".post-edit-button")) return;
        if (e.target.closest(".post-thumbnail-container")) return;
        if (e.target.closest(".post-select-checkbox")) return;
        if (!clickable) return;
        openPostModal();
      }}
      sx={theme => ({
        display: "grid",
        gridTemplateColumns: gridTemplate,
        cursor: "pointer",
        width: "100%",
        py: "6px",
        "&:last-of-type": { borderBottom: "none" },
        border: border ? `1px solid ${theme.palette.border.line3}` : "none",
        "&:hover": { bgcolor: theme.palette.gray.G20 }
      })}
    >
      {/* 체크박스 */}
      {selectable && (
        <Box
          className="post-select-checkbox"
          sx={{ display: "flex", alignItems: "center", px: "10px" }}
          onClick={e => e.stopPropagation()}
        >
          <Checkbox
            checked={selected}
            onChange={e => onSelectToggle?.(postId, e.target.checked)}
            tabIndex={-1}
            icon={<ThinBoxOutlineIcon />}
            checkedIcon={<ThinBoxCheckedIcon theme={theme} />}
            indeterminateIcon={<ThinBoxIndeterminateIcon theme={theme} />}
            sx={{
              p: 0,
              color: theme.palette.gray.G40
            }}
          />
        </Box>
      )}

      {/* 제목/썸네일 */}
      <Stack direction={"row"} spacing={"20px"} sx={{ width: "100%", maxWidth: "400px", py: "9px", px: "15px" }}>
        <PostThumbnailBox
          className="post-default-image"
          thumbnail={extractImageSrcFromHtml(content)}
          postId={postId}
          isVideo={isVideo}
          // onEditClick={() => onEditClick(postId)}
          onEditClick={id => onEditClick?.(id)}
          onClick={e => {
            e.stopPropagation();
            onEditClick?.(postId);
          }}
        />
        <Box sx={{ flex: 1, maxWidth: "230px" }}>
          <Typography
            sx={theme => ({
              fontSize: "0.8125rem",
              fontWeight: 400,
              lineHeight: "145%",
              color: theme.palette.etc.text6
            })}
          >
            {title}
          </Typography>
        </Box>
      </Stack>

      {/* 유형 */}
      <Stack direction={"row"} spacing={"12px"} px={"10px"} alignItems={"center"}>
        <Image
          src={typeIcon}
          alt="icon-dashboard-type"
          width={isMobile ? 18 : 24}
          height={isMobile ? 18 : 24}
          style={{ objectFit: "contain" }}
        />
        <Typography
          sx={theme => ({
            color: theme.palette.etc.text6,
            fontSize: isMobile ? "0.75rem" : "0.8125rem",
            fontWeight: 400,
            lineHeight: "120%"
          })}
        >
          {type}
        </Typography>
      </Stack>

      {/* 공개/비공개 */}
      <Box flex={1} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography
          sx={theme => ({
            color: theme.palette.etc.text6,
            fontSize: isMobile ? "0.75rem" : "0.8125rem",
            fontWeight: 400,
            lineHeight: "120%"
          })}
        >
          {status}
        </Typography>
      </Box>

      {showMembershipType && (
        <Box flex={1} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Typography
            sx={theme => ({
              color: theme.palette.etc.text6,
              fontSize: isMobile ? "0.75rem" : "0.8125rem",
              fontWeight: 400,
              lineHeight: "120%"
            })}
          >
            {membershipType}
          </Typography>
        </Box>
      )}

      {/* 날짜 */}
      <Box flex={1} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography
          sx={theme => ({
            color: theme.palette.etc.text6,
            fontSize: isMobile ? "0.75rem" : "0.8125rem",
            fontWeight: 400,
            lineHeight: "120%"
          })}
        >
          {date}
        </Typography>
      </Box>

      {/* 조회/댓글/좋아요 */}
      <Box flex={1} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography
          sx={theme => ({
            color: theme.palette.etc.text6,
            fontSize: isMobile ? "0.75rem" : "0.8125rem",
            fontWeight: 400,
            lineHeight: "120%"
          })}
        >
          {view}
        </Typography>
      </Box>
      <Box flex={1} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography
          sx={theme => ({
            color: theme.palette.etc.text6,
            fontSize: isMobile ? "0.75rem" : "0.8125rem",
            fontWeight: 400,
            lineHeight: "120%"
          })}
        >
          {comment}
        </Typography>
      </Box>
      <Box flex={1} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography
          sx={theme => ({
            color: theme.palette.etc.text6,
            fontSize: isMobile ? "0.75rem" : "0.8125rem",
            fontWeight: 400,
            lineHeight: "120%"
          })}
        >
          {like ?? 0}
        </Typography>
      </Box>
    </Stack>
  );
}
