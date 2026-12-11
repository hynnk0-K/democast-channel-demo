"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

import { Box, useTheme } from "@mui/material";

import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import Youtube from "@tiptap/extension-youtube";
import { Placeholder } from "@tiptap/extensions";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Plugin } from "prosemirror-state";

import WriteToolbar from "./WriteToolbar";

const WriteEditor = forwardRef(function WriteEditor({ initialTitle, initialContent, onChange }, ref) {
  const theme = useTheme();
  const titleRef = useRef(null);
  const [title, setTitle] = useState(initialTitle || "");
  const [content, setContent] = useState("");

  const ImagePastePlugin = editor =>
    new Plugin({
      props: {
        handlePaste(_view, event) {
          const items = event.clipboardData?.items;
          if (!items) return false;

          for (const item of items) {
            if (item.type.includes("image")) {
              const file = item.getAsFile();
              if (!file) return false;

              const reader = new FileReader();

              reader.onload = () => {
                const base64 = reader.result;

                const { schema } = editor.state;
                const node = schema.nodes.image.create({ src: base64 });

                const transaction = editor.state.tr.replaceSelectionWith(node);
                editor.view.dispatch(transaction);
              };

              reader.readAsDataURL(file);

              return true;
            }
          }

          return false;
        }
      }
    });

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      TaskList,
      TaskItem.configure({
        nested: true,
        itemTypeName: "taskItem"
      }),
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({
        types: ["heading", "paragraph"]
      }),
      Link.configure({
        openOnClick: false,
        autolink: true
      }),
      Image.configure({
        inline: false,
        allowBase64: true
      }).extend({
        addProseMirrorPlugins() {
          return [ImagePastePlugin(this.editor)];
        }
      }),
      Youtube.configure({
        width: 558,
        height: 330,
        controls: true
      }),
      Placeholder.configure({
        placeholder: "일반 채널은 최대 280자까지 작성 가능하며, Prime 채널은 글자 수 제한 없이 자유롭게 작성하실 수 있습니다"
      })
    ],
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      setContent(html);
      onChange?.({ title, content: html });
    },
    immediatelyRender: false
  });

  // // 수정 모드
  useEffect(() => {
    if (!editor) return;
    if (initialContent) {
      editor.commands.setContent(initialContent, false);
      setContent(initialContent);
    } else {
      editor.commands.clearContent(false);
      setContent("");
    }
  }, [editor, initialContent]);

  useEffect(() => {
    // setTitle(initialTitle || "");
    if (titleRef.current) {
      titleRef.current.textContent = initialTitle || "";
    }
  }, [initialTitle]);

  useImperativeHandle(ref, () => ({
    getTitle: () => title || "",
    getContent: () => editor?.getHTML() || "",
    setTitle: value => {
      setTitle(value);
      if (titleRef.current) {
        titleRef.current.textContent = value;
      }
    },
    setContent: html => {
      if (!editor) return;
      editor.commands.setContent(html, false);
    },
    reset: () => {
      setTitle("");
      setContent("");
      if (titleRef.current) {
        titleRef.current.textContent = "";
      }
      editor?.commands.clearContent(false);
    }
  }));

  return (
    <Box
      sx={{
        flex: 1,
        backgroundColor: theme.palette.background.default,
        height: "100%",
        maxHeight: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        paddingBottom: "10px",
        gap: "30px",
        "& .tiptap": {
          height: "100%",
          overflowY: "auto",
          outline: "none",
          flex: 1
        }
      }}
      className="root-tiptap"
    >
      <WriteToolbar editor={editor} />
      <Box
        ref={titleRef}
        contentEditable
        suppressContentEditableWarning
        data-placeholder="제목"
        onInput={e => {
          const newTitle = e.currentTarget.textContent || "";
          setTitle(newTitle);
          onChange?.({ title: newTitle, content });
        }}
        sx={{
          width: "100%",
          minWidth: "110px",
          border: "none",
          outline: "none",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          position: "relative",
          "&[data-placeholder]:empty::before": {
            content: "attr(data-placeholder)",
            color: "#B5B5B5",
            pointerEvents: "none",
            position: "absolute",
            top: 0,
            left: 0
          },
          ...theme.typography.variable.xxxxlBold150
        }}
      >
        {initialTitle}
      </Box>
      <EditorContent editor={editor} className="tiptap" />
    </Box>
  );
});

export default WriteEditor;
