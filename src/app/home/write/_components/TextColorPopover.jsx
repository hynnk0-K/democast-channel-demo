import { Box, Popover, useTheme } from "@mui/material";

const COLOR_PRESETS = [
  "#000000",
  "#E03131",
  "#ff5500",
  "#F59F00",
  "#8CE99A",
  "#37B24D",
  "#74C0FC",
  "#228BE6",
  "#3B5BDB",
  "#B197FC",
  "#845EF7",
  "#D6336C"
];

export default function TextColorPopover({ open, setColorAnchorEl, colorAnchorEl, editor }) {
  const theme = useTheme();
  return (
    <Popover
      open={open}
      anchorEl={colorAnchorEl}
      onClose={() => setColorAnchorEl(null)}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      sx={{
        marginTop: "-4px",
        marginLeft: "-2px"
      }}
    >
      <Box sx={{ ...theme.layouts.flexColumn, alignItems: "center", gap: "6px", width: "30px", padding: "6px" }}>
        {COLOR_PRESETS.map((color, i) => (
          <button
            key={i}
            onClick={() => {
              editor.chain().focus().setColor(color).run();
              setColorAnchorEl(null);
            }}
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              backgroundColor: color,
              cursor: "pointer",
              border: "none"
            }}
          />
        ))}
      </Box>
    </Popover>
  );
}
