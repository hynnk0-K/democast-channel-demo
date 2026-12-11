import { Box, useTheme } from "@mui/material";
import useIsMobile from "@/hooks/useIsMobile";

export default function CancelLabel() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  return (
    <Box
      sx={{
        ...theme.typography.variable.xsRegular100,
        fontSize : isMobile ? "0.625rem" : "0.75rem",
        backgroundColor: theme.palette.etc.textBlack,
        color: theme.palette.etc.textWhite,
        padding: "3px 6px",
        borderRadius: "4px"
      }}
    >
      해지예정
    </Box>
  );
}
