import { useState } from "react";

import Image from "next/image";

import { Box, Typography, useTheme } from "@mui/material";

import { WriteModal } from "@/app/home/dashboard/_components";

import useThemeStore from "@/store/useThemeStore";

export default function PostThumbnailBox({ thumbnail, postId, isVideo = false, onEditClick }) {
  // const [isHovered, setIsHovered] = useState(false);

  const isHovered = false;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isDarkMode = typeof window !== "undefined" && document.documentElement.getAttribute("data-theme") === "DARK";
  const typeIcon = isVideo
    ? isDarkMode
      ? "/icon-dashboard-video-white.svg"
      : "/icon-dashboard-video-black.svg"
    : isDarkMode
      ? "/icon-dashboard-text-white.svg"
      : "/icon-dashboard-text-black.svg";

  const theme = useTheme();

  return (
    <>
      <Box
        className="post-thumbnail-container"
        sx={theme => ({
          width: "100%",
          maxWidth: "120px",
          aspectRatio: "5 / 3",
          backgroundColor: thumbnail ? "transparent" : theme.palette.gray.G12,
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          cursor: "pointer"
        })}
        // onMouseEnter={() => setIsHovered(true)}
        // onMouseLeave={() => setIsHovered(false)}
      >
        {thumbnail ? (
          <Image src={thumbnail} alt="thumbnail" width={120} height={72} style={{ objectFit: "cover" }} />
        ) : (
          <Image src={typeIcon} alt="icon-dashboard-type" width={24} height={24} style={{ objectFit: "contain" }} />
        )}

        {/* 오른쪽 하단 수정 버튼 */}
        <Box
          className="post-edit-button"
          onClick={e => {
            e.stopPropagation();
            onEditClick?.(postId);
          }}
          sx={theme => ({
            position: "absolute",
            bottom: 6,
            right: 6,
            display: "flex",
            alignItems: "center",
            bgcolor: theme.palette.etc.text5,
            color: theme.palette.etc.textWhite,
            borderRadius: "4px",
            px: isHovered ? "6px" : "0",
            height: "20px",
            width: "20px",
            transition: "all 0.3s ease",
            cursor: "pointer"
          })}
        >
          <Image src="/DashBoardPostEditIcon.png" alt="edit" width={20} height={20} />
          {isHovered && (
            <Typography
              sx={{
                fontSize: "0.75rem",
                fontWeight: 400,
                ml: "4px",
                animation: "fadeIn 0.2s ease-in-out"
              }}
            >
              게시물
            </Typography>
          )}
        </Box>
      </Box>

      {/* <WriteModal
        open={isModalOpen}
        postId={postId}
        onClose={() => setIsModalOpen(false)}
        onSaved={onEditCallback}
      /> */}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(-4px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}
