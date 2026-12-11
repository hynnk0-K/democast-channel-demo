import { Tooltip, tooltipClasses } from "@mui/material";
import { styled } from "@mui/material/styles";

const CustomTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} arrow placement="top" classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#333",
    color: "#fff",
    fontSize: "0.75rem",
    fontWeight: 400,
    lineHeight: "140%",
    borderRadius: "6px",
    padding: "10px 12px",
    maxWidth: 260,
    whiteSpace: "pre-line",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.2)"
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: "#333"
  }
}));

export default CustomTooltip;
