"use client";

import { useRef, useState } from "react";

import { Button, MenuItem, Select, useTheme } from "@mui/material";

import {
  Bold,
  ChevronsUpDown,
  Highlighter,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListChecks,
  ListIndentDecrease,
  ListIndentIncrease,
  ListOrdered,
  Quote,
  RemoveFormatting,
  SpellCheck2,
  SquareCode,
  Strikethrough,
  TextAlignCenter,
  TextAlignEnd,
  TextAlignJustify,
  TextAlignStart,
  Underline,
  Youtube as YoutubeIcon
} from "lucide-react";

import TextColorPopover from "./TextColorPopover";
import TextHighlightColorPopover from "./TextHighlightColorPopover";

const SelectIcon = props => <ChevronsUpDown {...props} strokeWidth={1.5} size={16} />;

export default function WriteToolbar({ editor }) {
  const theme = useTheme();
  const [colorAnchorEl, setColorAnchorEl] = useState(null);
  const [highlightAnchorEl, setHighlightAnchorEl] = useState(null);
  const openColor = Boolean(colorAnchorEl);
  const openHighlight = Boolean(highlightAnchorEl);
  const fileInputRef = useRef(null);

  if (!editor) return null;
  const iconBase = Icon => <Icon size={16} color={theme.palette.etc.textBlack} strokeWidth={2.5} />;

  const getHeadingValue = () => {
    if (editor.isActive("heading", { level: 1 })) return "h1";
    if (editor.isActive("heading", { level: 2 })) return "h2";
    if (editor.isActive("heading", { level: 3 })) return "h3";
    return "paragraph";
  };

  const getHeadingLabel = () => {
    if (editor.isActive("heading", { level: 1 })) return "H1";
    if (editor.isActive("heading", { level: 2 })) return "H2";
    if (editor.isActive("heading", { level: 3 })) return "H3";
    return "본문";
  };

  const handleHeadingChange = e => {
    const value = e.target.value;

    if (value === "paragraph") {
      editor.chain().focus().setParagraph().run();
    } else if (value === "h1") {
      editor.chain().focus().toggleHeading({ level: 1 }).run();
    } else if (value === "h2") {
      editor.chain().focus().toggleHeading({ level: 2 }).run();
    } else if (value === "h3") {
      editor.chain().focus().toggleHeading({ level: 3 }).run();
    }
  };

  const handleFileChange = e => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      const base64 = event.target.result;

      editor.chain().focus().setImage({ src: base64 }).run();
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const TOOLBAR_BUTTONS = [
    { icon: iconBase(Bold), action: () => editor.chain().focus().toggleBold().run() ?? false },
    { icon: iconBase(Italic), action: () => editor.chain().focus().toggleItalic().run() ?? false },
    { icon: iconBase(Underline), action: () => editor.chain().focus().toggleUnderline().run() ?? false },
    { icon: iconBase(Strikethrough), action: () => editor.chain().focus().toggleStrike().run() ?? false },

    // ALIGN
    { icon: iconBase(TextAlignStart), action: () => editor.chain().focus().setTextAlign("left").run() ?? false },
    { icon: iconBase(TextAlignCenter), action: () => editor.chain().focus().setTextAlign("center").run() ?? false },
    { icon: iconBase(TextAlignEnd), action: () => editor.chain().focus().setTextAlign("right").run() ?? false },
    { icon: iconBase(TextAlignJustify), action: () => editor.chain().focus().setTextAlign("justify").run() ?? false },

    // Blockquote
    { icon: iconBase(Quote), action: () => editor.chain().focus().toggleBlockquote().run() ?? false },

    // Code block
    { icon: iconBase(SquareCode), action: () => editor.chain().focus().toggleCodeBlock().run() ?? false },

    // Lists
    { icon: iconBase(ListOrdered), action: () => editor.chain().focus().toggleOrderedList().run() },
    { icon: iconBase(List), action: () => editor.chain().focus().toggleBulletList().run() },
    { icon: iconBase(ListChecks), action: () => editor.chain().focus().toggleTaskList().run() },

    // Color & Highlight
    { icon: iconBase(SpellCheck2), action: e => setColorAnchorEl(e.currentTarget) },
    { icon: iconBase(Highlighter), action: e => setHighlightAnchorEl(e.currentTarget) },

    // Indent
    {
      icon: iconBase(ListIndentIncrease),
      action: () => editor.chain().focus().sinkListItem("listItem").run(),
      disabled: !editor.can().sinkListItem("listItem")
    },
    {
      icon: iconBase(ListIndentDecrease),
      action: () => editor.chain().focus().liftListItem("listItem").run(),
      disabled: !editor.can().liftListItem("listItem")
    },

    // Links
    {
      icon: iconBase(Link2),
      action: () => {
        const url = prompt("링크 주소 입력");
        if (!url) return;

        const normalizedUrl = /^https?:\/\//i.test(url) ? url : `https://${url}`;

        editor.chain().focus().setLink({ href: normalizedUrl }).run();
      }
    },

    // Image
    {
      icon: iconBase(ImageIcon),
      action: () => fileInputRef.current?.click()
    },

    // Youtube
    {
      icon: iconBase(YoutubeIcon),
      action: () => {
        const url = prompt("유튜브 URL 입력");
        if (url) editor.commands.setYoutubeVideo({ src: url });
      }
    },

    // Reset formatting
    {
      icon: iconBase(RemoveFormatting),
      action: () => editor.chain().focus().clearNodes().unsetAllMarks().run()
    }
  ];

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
      <Select
        value={getHeadingValue()}
        onChange={handleHeadingChange}
        IconComponent={SelectIcon}
        renderValue={() => getHeadingLabel()}
        sx={{
          flex: "none",
          width: "70px",
          ...theme.typography.variable.xsRegular140,
          "& .MuiOutlinedInput-notchedOutline": { border: "none" },
          "& .MuiSelect-select": {
            padding: "0 !important",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          },
          "& .MuiSelect-icon": {
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            width: "24px"
          }
        }}
        MenuProps={{
          PaperProps: { className: "select-menu-paper" },
          MenuListProps: { className: "select-menu-list" },
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "left"
          },
          transformOrigin: {
            vertical: "top",
            horizontal: "left"
          }
        }}
      >
        <MenuItem value="paragraph">본문</MenuItem>
        <MenuItem value="h1">Heading 1</MenuItem>
        <MenuItem value="h2">Heading 2</MenuItem>
        <MenuItem value="h3">Heading 3</MenuItem>
      </Select>

      {TOOLBAR_BUTTONS.map((v, i) => (
        <Button
          variant="text"
          key={i}
          disabled={v.disabled}
          type="button"
          onClick={v.action}
          style={{
            minWidth: "auto",
            cursor: v.disabled ? "not-allowed" : "pointer",
            opacity: v.disabled ? 0.3 : 1,
            padding: "2.4px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          {v.icon}
        </Button>
      ))}

      <input ref={fileInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFileChange} />

      <TextColorPopover editor={editor} open={openColor} colorAnchorEl={colorAnchorEl} setColorAnchorEl={setColorAnchorEl} />
      <TextHighlightColorPopover
        editor={editor}
        open={openHighlight}
        highlightAnchorEl={highlightAnchorEl}
        setHighlightAnchorEl={setHighlightAnchorEl}
      />
    </div>
  );
}
