// components/GridCell.jsx
import { Box, Typography, useTheme } from "@mui/material";

export default function AdminGridCell({ children, isLink = false, onClick, columnWidth, justifyContent = "center" }) {
  // const { openSellerModal } = useAdminStore();
  const theme = useTheme();
  return (
    <Box
      onClick={isLink ? onClick : undefined}
      sx={theme => ({
        border: theme.presets.createBorder(),
        display: "flex",
        width: columnWidth,
        minWidth: columnWidth,
        maxWidth: columnWidth,
        overflowX: "auto",
        alignItems: "center",
        justifyContent: justifyContent,
        cursor: isLink ? "pointer" : "default",
        minHeight: "47px",
        px: 1
      })}
    >
      <Typography
        sx={theme => ({
          ...theme.typography.adminGridRow,
          color: theme.palette.etc.text5,
          textDecoration: isLink ? "underline" : "none"
        })}
      >
        {children}
      </Typography>
    </Box>
  );
}
