import { Box, IconButton, Typography } from "@mui/material";

import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import useIsMobile from "@/hooks/useIsMobile";
import { CustomTooltip } from "@/app/home/dashboard/_components";
import theme from "../../../../theme/theme";

export default function SubscriberCard({ label, value, tooltipText }) {
  const isMobile = useIsMobile();
  return (
    <Box
      sx={theme => ({
        border: `1px solid ${theme.palette.border.line3}`,
        borderRadius: "10px",
        padding: "20px",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        flex: 1
      })}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start"
        }}
      >
        <Typography
          sx={theme => ({
            fontSize: isMobile ? "1rem" : "0.875rem",
            fontWeight: 500,
            color: theme.palette.etc.text5
          })}
        >
          {label}
        </Typography>
        <CustomTooltip
          title={
            <>
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 400, color: theme.palette.etc.textWhite }}>{label}</Typography>
              {/* <Typography sx={{ fontSize: "0.75rem", fontWeight: 400, color: "hsla(0, 0%, 100%, 1)" }}>{label}</Typography> */}
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 400, color: "hsla(0, 0%, 76%, 1)" }}>{tooltipText}</Typography>
            </>
          }
        >
          <IconButton size="small" sx={theme => ({ p: 0.5, color: theme.palette.etc.text5 })}>
            <InfoOutlinedIcon fontSize="small" />
          </IconButton>
        </CustomTooltip>
      </Box>

      <Typography
        sx={theme => ({
          mt: 1,
          fontSize: isMobile ? "1.25rem" : "1.875rem",
          fontWeight: 700,
          color: theme.palette.etc.textBlack
        })}
      >
        {value}
      </Typography>
    </Box>
  );
}
