"use client";

import { useRef, useState } from "react";

import Image from "next/image";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import { CardMenuPopper } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";

import useHomeStore from "@/store/homeStore";
import useThemeStore from "@/store/useThemeStore";

import { timeAgo } from "@/utils/date";

export default function Card({ cardData, id, index, fetchData }) {
  const theme = useTheme();
  const openPostModal = useHomeStore(state => state.openPostModal);
  const [menuOpen, setMenuOpen] = useState(false);
  const anchorRef = useRef(null);
  const isMobile = useIsMobile();
  const mode = useThemeStore(state => state.mode);

  const handleMenuToggle = e => {
    e.stopPropagation();
    setMenuOpen(prev => !prev);
  };

  const handleMenuClose = () => {
    setMenuOpen(false);
  };

  const gradientColors = [
    "#52524D",
    "#554E4E",
    "#47403C",
    "#422E26",
    "#392A2C",
    "#35353C",
    "#3C482E",
    "#2B4B43",
    "#303C3A",
    "#315864",
    "#2C3842",
    "#28303E",
    "#424547",
    "#2D2D2A",
    "#232525",
    "#EEEEEE",
    "#CD5C23",
    "#4B1901"
  ];

  const hexToRgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const color = gradientColors[index % gradientColors.length];

  const gradient = `
  linear-gradient(
    180deg,
    ${hexToRgba(color, 0)} 0%,      
    ${color} 45.52%                  
  )
`;

  const defaultGradient = `
  linear-gradient(
    179.52deg,
    ${hexToRgba(color, 0.8)} 6.83%,      
    ${color} 44.77%                  
  )
`;

  return (
    <>
      <Stack
        onClick={() =>
          openPostModal(`/main/live/${id}`, {
            params: { type: cardData.type }
          })
        }
        sx={{
          width: "100%",
          height: "100%",
          position: "relative",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0px 2px 10px rgba(14, 10, 10, 0.1)",
          cursor: "pointer",
          background: !(cardData.liveImagePath || cardData.path) ? defaultGradient : "transparent",
          boxSizing: "border-box"
        }}
      >
        {cardData.liveImagePath || cardData.path ? (
          <Image
            src={cardData.liveImagePath ?? cardData.path}
            alt="background"
            fill
            style={{ objectFit: "cover", objectPosition: "top" }}
            priority
          />
        ) : (
          <Image
            src="/icon-card-default.svg"
            alt="default card"
            width={100}
            height={105}
            style={{ position: "absolute", top: "30px", left: "50%", transform: "translateX(-50%)" }}
          />
        )}
        <Box
          sx={{
            display: cardData.liveImagePath || cardData.path ? "block" : "none",
            position: "absolute",
            top: "55px",
            left: 0,
            right: 0,
            bottom: 0,
            background: gradient
          }}
        />
        <Stack
          sx={{
            position: "relative",
            zIndex: 1,
            marginTop: "auto",
            padding: "14px",
            gap: isMobile ? "14px" : "26px"
          }}
        >
          <Stack
            sx={{
              gap: "6px",
              height: "70px",
              justifyContent: "flex-start"
            }}
          >
            <Typography
              className="text-max-1line"
              sx={{
                ...theme.typography.variable.smMedium100,
                color: theme.palette.gray.G50,
                flexShrink: 0,
                lineHeight: 1.2,
                ...(isMobile && {
                  ...theme.typography.variable.xsRegular100
                })
              }}
            >
              {cardData.source}
            </Typography>
            <Typography
              className="text-max-2line"
              sx={{
                ...theme.typography.variable.defaultBold160,
                color: "#fff",
                overflow: "hidden",
                ...(isMobile && {
                  ...theme.typography.variable.fix15Regular160
                })
              }}
            >
              {cardData.title}
            </Typography>
          </Stack>

          <Box sx={{ ...theme.layouts.flexContainerBetween, gap: "10px" }}>
            <Typography sx={{ ...theme.typography.variable.xsRegular100, color: "#939494" }}>
              {timeAgo(cardData.uploadDate)}
            </Typography>
            <Button
              variant="text"
              ref={anchorRef}
              onClick={handleMenuToggle}
              sx={{ width: "18px", height: "18px", cursor: "pointer" }}
            >
              <Image
                src={`${mode === "DARK" ? "/icon-arrow-down-white.svg" : "/icon-arrow-down-gray.svg"}`}
                alt="default card"
                width={18}
                height={18}
              />
            </Button>
          </Box>
        </Stack>
      </Stack>

      <CardMenuPopper
        anchorEl={anchorRef.current}
        open={menuOpen}
        onClose={handleMenuClose}
        cardData={cardData}
        refetch={fetchData}
        isFetch={true}
        offset={[14, 14]}
      />
    </>
  );
}
