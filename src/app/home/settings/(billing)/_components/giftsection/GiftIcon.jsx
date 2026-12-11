"use client";

import Image from "next/image";

import { Box, useTheme } from "@mui/material";
import { Gift } from "lucide-react";

const GiftIcon = ({ used = false, size = "medium" }) => {
  const theme = useTheme();

  const sizeMap = {
    xsmall: { box: "40px", icon: 24 },
    small: { box: "48px", icon: 24 },
    medium: { box: "60px", icon: 32 },
    large: { box: "72px", icon: 40 }
  };

  const { box, icon } = sizeMap[size] || sizeMap.medium;

  return (
    <Box
      sx={{
        width: box,
        height: box,
        borderRadius: "10px",
        backgroundColor: used ? theme.palette.gray.G18 : theme.palette.accent.color7,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
      }}
    >
      {used ? (
        <Image
          src="/icon-gift-nonColored.svg"
          alt="선물 아이콘"
          width={icon}
          height={icon}
        />
      ) : (
        <Image
          src="/icon-gift-colored.svg"
          alt="선물 아이콘"
          width={icon}
          height={icon}
        />
      )}
    </Box>
  );
};

export default GiftIcon;