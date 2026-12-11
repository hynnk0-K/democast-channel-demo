import { Box, Popover, useTheme } from "@mui/material";

const HIGHLIGHT_PRESETS = [
  "rgba(0,0,0,0.1)",
  "rgba(255, 0, 0, 0.15)",
  "rgba(255, 127, 0, 0.15)",
  "rgba(255, 220, 0, 0.2)",
  "rgba(0, 255, 200, 0.15)",
  "rgba(0, 200, 0, 0.15)",
  "rgba(0, 200, 255, 0.15)",
  "rgba(0, 130, 255, 0.15)",
  "rgba(75, 0, 130, 0.15)",
  "rgba(180, 120, 255, 0.15)",
  "rgba(160, 0, 255, 0.15)",
  "rgba(255, 0, 150, 0.15)"
];

export default function TextHighlightColorPopover({ open, highlightAnchorEl, setHighlightAnchorEl, editor }) {
  const theme = useTheme();
  return (
    <Popover
      open={open}
      anchorEl={highlightAnchorEl}
      onClose={() => setHighlightAnchorEl(null)}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      sx={{
        marginTop: "-4px",
        marginLeft: "-2px"
      }}
    >
      <Box sx={{ ...theme.layouts.flexColumn, alignItems: "center", gap: "6px", width: "30px", padding: "6px" }}>
        {HIGHLIGHT_PRESETS.map((color, i) => (
          <button
            key={i}
            onClick={() => {
              editor.chain().focus().setHighlight({ color }).run();
              setHighlightAnchorEl(null);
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
