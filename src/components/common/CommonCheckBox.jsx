import { Checkbox } from "@mui/material";

export default function CommonCheckBox(props) {
  return (
    <Checkbox
      size="small"
      {...props}
      sx={{
        p: 0,
        minWidth: "18px",
        "& .MuiSvgIcon-root": {
          width: "100%",
          maxWidth: "18px",
          height: "100%",
          maxHeight: "18px"
        },
        ...(props.sx || {}),
      }}
    />
  );
}