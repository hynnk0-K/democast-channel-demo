import { Box, Switch, Typography, styled } from "@mui/material";

const CustomSwitch = styled(Switch)(() => ({
  width: 42,
  height: 24,
  padding: 0,
  display: "flex",
  alignItems: "center",
  "& .MuiSwitch-switchBase": {
    padding: 2,
    top: "50%",
    transform: "translateY(-50%)",
    "&.Mui-checked": {
      transform: "translateX(25px) translateY(-50%)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: "transparent"
      }
    }
  },
  "& .MuiSwitch-thumb": {
    width: 16,
    height: 16,
    boxShadow: "none"
  },
  "& .MuiSwitch-track": {
    borderRadius: 16,
    backgroundColor: "transparent",
    display: "flex",
    alignItems: "center"
  }
}));

export default function LabeledSwitch({ checked, onChange, onLabel = "공개", offLabel = "비공개" }) {
  return (
    <Box
      sx={theme => ({
        display: "flex",
        alignItems: "center",
        backgroundColor: checked ? theme.palette.brand.primary : theme.palette.gray.G35,
        color: checked ? theme.palette.background.default : theme.palette.etc.text12,
        borderRadius: "20px",
        padding: "5px 10px",
        width: "68px",
        minWidth: "68px",
        justifyContent: "space-between",
        cursor: "pointer",
        transition: "all 0.3s ease-in-out",
        position: "relative",
        maxHeight: "24px",
        height: "100%"
      })}
      onClick={() => onChange({ target: { checked: !checked } })}
    >
      <Typography
        sx={{
          fontSize: "12px",
          fontWeight: 500,
          lineHeight: "150%",
          transition: "opacity 0.3s ease-in-out",
          marginLeft: checked ? "0px" : "14px",
          width: "100%"
        }}
      >
        {checked ? onLabel : offLabel}
      </Typography>
      <Box
        sx={{
          position: "absolute",
          left: checked ? "auto" : "6px",
          right: checked ? "6px" : "auto",
          top: "50%",
          transform: "translateY(-50%)",
          transition: "left 0.3s ease-in-out, right 0.3s ease-in-out"
        }}
      >
        <CustomSwitch checked={checked} onChange={onChange} />
      </Box>
    </Box>
  );
}
