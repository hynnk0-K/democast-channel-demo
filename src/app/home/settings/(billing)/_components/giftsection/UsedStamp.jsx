"use client";

import Image from "next/image";

import { Box, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

const UsedStamp = () => {
  const theme = useTheme();
  const isMobile = useIsMobile();

  return (
    <Box
      sx={{
        position: "absolute",
        top: "15px",
        right: "48px",
        width: "60px",
        height: "60px",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        [theme.breakpoints.down("md")]: {
          top: "8px",
          right: "15px",
          width: "61px",
          height: "40px",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }
      }}
    >
      <Image src={"/icon-gift-used.svg"} alt={"사용완료"} width={isMobile ? 61 : 103} height={isMobile ? 40 : 68} />
    </Box>
  );
};

export default UsedStamp;
