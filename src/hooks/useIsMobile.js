import { useMediaQuery } from "@mui/material";

import { useTheme } from "@emotion/react";
import { useSession } from "next-auth/react";

/**
 * 모바일 화면인지 확인하는 커스텀 훅
 * @param {string} breakpoint - MUI breakpoint 값 ("xs" | "sm" | "md" | "lg" | "xl"). 기본값: "sm"
 * @returns {boolean} 모바일 화면 여부
 */
export default function useIsMobile(breakpoint = "md") {
  const theme = useTheme();
  const { data: session } = useSession();

  const isMobileByMedia = useMediaQuery(theme.breakpoints.down(breakpoint), { noSsr: true }); // DOM 구조 분기 때문에 hydration mismatch 방지용

  return session?.user.isApp ? session?.user.isApp : isMobileByMedia;
}
