"use dom";

import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Mention from "@tiptap/extension-mention";
import { Table } from "@tiptap/extension-table";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableRow } from "@tiptap/extension-table-row";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import { Editor, EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Compressor from "compressorjs";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Markdown } from "tiptap-markdown";
import { EDITOR_STYLES } from "./styles";
import suggestions from "./suggestions";
import { Toolbar } from "./Toolbar";
import { TipTapEditorProps } from "./types";

let markdownContent = `# TipTap Editor Guide 🚀

Welcome to your new **Rich Text Editor**! This editor supports Markdown input and renders it as rich HTML.


`;
const TipTapEditor: React.FC<TipTapEditorProps> = ({
  name,
  initialContent = markdownContent,
  initialContentFormat = "markdown",
  theme = "light",
  onSave,
  onChange,
  onEdit,
  onExport,
  readOnly = false,
  initialEditMode = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isEditable, setIsEditable] = useState(initialEditMode && !readOnly);

  useLayoutEffect(() => {
    if (!document.getElementById("tiptap-editor-styles")) {
      const styleSheet = document.createElement("style");
      styleSheet.id = "tiptap-editor-styles";
      styleSheet.textContent = EDITOR_STYLES;
      document.head.appendChild(styleSheet);
    }
    // Set initial theme
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const processAndInsertImage = (file: File, view: any, insertPos?: number) => {
    if (!file) return;
    const doInsert = (blob: Blob | File) => {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const node = view.state.schema.nodes.image.create({
          src: e.target.result,
        });
        const tr =
          insertPos !== undefined
            ? view.state.tr.insert(insertPos, node)
            : view.state.tr.replaceSelectionWith(node);
        view.dispatch(tr);
      };
      reader.readAsDataURL(blob);
    };

    new Compressor(file, {
      quality: 0.6,
      maxWidth: 800,
      maxHeight: 800,
      mimeType: "image/jpeg",
      success(result) {
        doInsert(result);
      },
      error(err) {
        console.error(err);
        doInsert(file);
      },
    });
  };

  const triggerImagePicker = useCallback((editor: Editor) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      processAndInsertImage(file, editor.view);
    };
    input.click();
  }, []);

  // Keyboard accessory: track visualViewport to keep toolbar above keyboard
  useLayoutEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const repositionToolbar = () => {
      const toolbar = document.querySelector<HTMLElement>(".toolbar");
      if (!toolbar) return;

      if (!isEditable) {
        toolbar.style.display = "none";
        return;
      }

      // More robust keyboard detection:
      // 1. Difference between window height and visual viewport height
      // 2. Account for offsetTop which changes during scroll/pan
      const keyboardHeight = Math.max(0, window.innerHeight - vv.height);
      const isKeyboardOpen = keyboardHeight > 60; // Slightly higher threshold

      // Force toolbar visibility if keyboard is likely open
      toolbar.style.display = isKeyboardOpen ? "flex" : "none";

      // Calculate position relative to the BOTTOM of the visual viewport
      // If we use fixed positioning, and bottom: keyboardHeight, it should stay pinned.
      // However, the visual viewport itself might have shifted.
      toolbar.style.bottom = `${window.innerHeight - vv.height - vv.offsetTop}px`;

      // Adjust editor-main padding to prevent content from being hidden
      const editorMain = document.querySelector<HTMLElement>(".editor-main");
      if (editorMain) {
        const toolbarHeight = isKeyboardOpen ? 48 : 0;
        editorMain.style.paddingBottom = `${toolbarHeight + 20}px`;
      }
    };

    vv.addEventListener("resize", repositionToolbar);
    vv.addEventListener("scroll", repositionToolbar);
    repositionToolbar();

    return () => {
      vv.removeEventListener("resize", repositionToolbar);
      vv.removeEventListener("scroll", repositionToolbar);
    };
  }, [isEditable]);

  const isMounted = useRef(true);
  const [, setUpdateCount] = useState<number>(0);

  useLayoutEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const handleUpdate = useCallback(() => {
    if (isMounted.current) {
      setUpdateCount((c: number) => c + 1);
    }
  }, []);

  const editor = useEditor({
    editable: isEditable,
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Highlight,
      Mention.configure({
        HTMLAttributes: {
          class: "mention",
        },
        suggestion: suggestions,
      }),
      Table.configure({
        resizable: true,
      }),
      Image.configure({ inline: true, allowBase64: true }),
      TableRow,
      TableHeader,
      TableCell,
      Markdown.configure({
        html: true,
        transformPastedText: true,
        transformCopiedText: true,
      }),
    ],
    content: initialContent,
    onUpdate: ({ editor }) => {
      handleUpdate();
      onChange?.(editor.getHTML());
    },
    onSelectionUpdate: handleUpdate,
    onTransaction: handleUpdate,
    editorProps: {
      attributes: { class: "tiptap" },
      handlePaste: (view, event) => {
        const items = Array.from(event.clipboardData?.items || []);
        const imageItem = items.find((item) => item.type.startsWith("image"));
        if (imageItem) {
          event.preventDefault();
          const file = imageItem.getAsFile();
          if (file) processAndInsertImage(file, view);
          return true;
        }
        return false;
      },
      handleDrop: (view, event, slice, moved) => {
        const files = Array.from(event.dataTransfer?.files || []);
        const imageFile = files.find((f) => f.type.startsWith("image"));
        if (imageFile && !moved) {
          event.preventDefault();
          const coordinates = view.posAtCoords({
            left: event.clientX,
            top: event.clientY,
          });
          if (coordinates)
            processAndInsertImage(imageFile, view, coordinates.pos);
          return true;
        }
        return false;
      },
    },
  });

  // Sync content when initialContent prop changes
  useLayoutEffect(() => {
    if (
      editor &&
      initialContent !== undefined &&
      editor.getHTML() !== initialContent
    ) {
      editor.commands.setContent(initialContent);
    }
  }, [initialContent, editor]);

  const handleSave = () => {
    if (editor) {
      const content = editor.getHTML();
      onSave?.(content);
      setIsEditable(false);
      editor.setOptions({ editable: false });
    }
  };

  const handleExport = () => {
    if (editor) {
      // @ts-ignore - storage.markdown exists due to tiptap-markdown extension
      const markdown = editor.storage.markdown.getMarkdown();

      if (onExport) {
        onExport(markdown);
        return;
      }
    }
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".md,.txt";
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event: any) => {
          const content = event.target.result;
          editor?.commands.setContent(content);
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit();
    } else {
      setIsEditable(true);
      editor?.setOptions({ editable: true });
    }
  };

  return (
    <div className="tiptap-ui-container" ref={containerRef}>
      <div className={`editor-card ${isEditable ? "edit-mode" : "view-mode"}`}>
        <header
          style={{
            padding: "10px 20px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "10px",
            background: "var(--bg-toolbar)",
          }}
        >
          <span
            style={{
              marginRight: "auto",
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--text)",
            }}
          >
            {name}'s Editor
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            {!onExport && (
              <button
                className="btn"
                onClick={handleImport}
                style={{
                  padding: "6px 12px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  cursor: "pointer",
                  color: "var(--text)",
                }}
              >
                Import
              </button>
            )}
            {onExport && (
              <button
                className="btn"
                onClick={handleExport}
                style={{
                  padding: "6px 12px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  cursor: "pointer",
                  color: "var(--text)",
                }}
              >
                Export
              </button>
            )}
          </div>

          {!readOnly && (
            <>
              {isEditable ? (
                <button
                  className="btn is-active"
                  onClick={handleSave}
                  style={{
                    padding: "6px 16px",
                    borderRadius: "8px",
                    fontSize: "13px",
                    fontWeight: 600,
                    background: "var(--accent)",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Save
                </button>
              ) : (
                <button
                  className="btn"
                  onClick={handleEdit}
                  style={{
                    padding: "6px 16px",
                    borderRadius: "8px",
                    fontSize: "13px",
                    fontWeight: 600,
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
              )}
            </>
          )}
        </header>
        <main className="editor-main">
          <EditorContent editor={editor} />
        </main>
      </div>
      {/* Toolbar is position:fixed so it always sits above the keyboard */}
      {isEditable && (
        <Toolbar
          editor={editor}
          onImageClick={() => editor && triggerImagePicker(editor)}
        />
      )}
    </div>
  );
};

export default TipTapEditor;
