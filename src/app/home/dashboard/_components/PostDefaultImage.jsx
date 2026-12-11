import { useState } from "react";

import Image from "next/image";

import { Box, Typography } from "@mui/material";

import { WriteModal } from "@/app/home/dashboard/_components";

export default function PostDefaultImage({ postId }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Box
        className="post-default-image"
        sx={{
          width: "100%",
          maxWidth: "120px",
          aspectRatio: "5 / 3",
          backgroundColor: "#f5f5f5",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          cursor: "pointer"
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          src="/DashBoardDefaultPostImage.png"
          alt="DashBoardDefaultPostImage"
          width={24}
          height={24}
          style={{ objectFit: "contain" }}
        />

        <Box
          onClick={e => {
            e.stopPropagation();
            e.preventDefault();
            e.nativeEvent.stopImmediatePropagation();
            setIsModalOpen(true);
          }}
          sx={{
            position: "absolute",
            bottom: 6,
            right: 6,
            display: "flex",
            alignItems: "center",
            bgcolor: "#333",
            color: "#fff",
            borderRadius: "4px",
            transition: "all 0.3s ease"
          }}
        >
          <Image src="/DashBoardPostEditIcon.png" alt="edit" width={20} height={20} />
          {isHovered && (
            <Typography
              sx={{
                fontSize: "0.75rem",
                fontWeight: 400,
                mr: "3px",
                animation: "fadeIn 0.2s ease-in-out"
              }}
            >
              게시물
            </Typography>
          )}
        </Box>
      </Box>

      <WriteModal open={isModalOpen} postId={postId} onClose={() => setIsModalOpen(false)} />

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
