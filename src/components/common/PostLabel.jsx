"use client";

import Image from "next/image";

import { Box } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

export default function PostLabel({ membershipType = "FREE_MEMBER" }) {
  const isMobile = useIsMobile();

  if (!membershipType) return;

  const labelMap = {
    PAID_MEMBER: { label: "유료", url: isMobile ? "/icon-PAID_MEMBER-sm.svg" : "/icon-PAID_MEMBER.svg" },
    FREE_MEMBER: { label: "무료", url: isMobile ? "/icon-FREE_MEMBER-sm.svg" : "/icon-FREE_MEMBER.svg" },
    MEMBER: { label: "회원", url: isMobile ? "/icon-MEMBER-sm.svg" : "/icon-MEMBER.svg" }
  };

  const meta = labelMap[membershipType];

  const { label, url } = meta;

  return (
    <Box sx={{ paddingTop: "10px" }}>
      <Image src={url} alt={label} width={isMobile ? 42 : 60} height={isMobile ? 23 : 26} />
    </Box>
  );
}
