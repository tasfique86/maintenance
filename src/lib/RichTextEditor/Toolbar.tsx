import { Editor } from "@tiptap/react";
import { useEffect, useState } from "react";

interface ToolbarProps {
  editor: Editor | null;
  onImageClick: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({ editor, onImageClick }) => {
  const [toolbarState, setToolbarState] = useState({
    isTableActive: false,
    canInsertTable: true,
    isBoldActive: false,
    isItalicActive: false,
    isUnderlineActive: false,
    isStrikeActive: false,
    isHighlightActive: false,
    isCodeActive: false,
    isBlockquoteActive: false,
    isCodeBlockActive: false,
    isLinkActive: false,
    isBulletListActive: false,
    isOrderedListActive: false,
    isTaskListActive: false,
  });

  useEffect(() => {
    if (!editor) return;

    const updateState = () => {
      setToolbarState({
        isTableActive: editor.isActive("table"),
        canInsertTable: editor.can().insertTable({ rows: 3, cols: 3 }),
        isBoldActive: editor.isActive("bold"),
        isItalicActive: editor.isActive("italic"),
        isUnderlineActive: editor.isActive("underline"),
        isStrikeActive: editor.isActive("strike"),
        isHighlightActive: editor.isActive("highlight"),
        isCodeActive: editor.isActive("code"),
        isBlockquoteActive: editor.isActive("blockquote"),
        isCodeBlockActive: editor.isActive("codeBlock"),
        isLinkActive: editor.isActive("link"),
        isBulletListActive: editor.isActive("bulletList"),
        isOrderedListActive: editor.isActive("orderedList"),
        isTaskListActive: editor.isActive("taskList"),
      });
    };

    // Initial state sync
    updateState();

    editor.on("transaction", updateState);
    return () => {
      editor.off("transaction", updateState);
    };
  }, [editor]);

  if (!editor || !editor.isEditable) return null;

  const isActive = (name: string, opts?: any) => editor.isActive(name, opts);
  const toggleBold = () => editor.chain().focus().toggleBold().run();
  const toggleItalic = () => editor.chain().focus().toggleItalic().run();
  const toggleUnderline = () => editor.chain().focus().toggleUnderline().run();
  const toggleStrike = () => editor.chain().focus().toggleStrike().run();
  const toggleHighlight = () => editor.chain().focus().toggleHighlight().run();

  const toggleBulletList = () =>
    editor.chain().focus().toggleBulletList().run();
  const toggleOrderedList = () =>
    editor.chain().focus().toggleOrderedList().run();
  const toggleTaskList = () => editor.chain().focus().toggleTaskList().run();

  const toggleCode = () => editor.chain().focus().toggleCode().run();
  const toggleBlockquote = () =>
    editor.chain().focus().toggleBlockquote().run();
  const toggleCodeBlock = () => editor.chain().focus().toggleCodeBlock().run();

  const setLink = () => {
    if (toolbarState.isLinkActive) {
      editor.chain().focus().unsetLink().run();
    } else {
      const url = prompt("Link URL", "https://");
      if (url)
        editor
          .chain()
          .focus()
          .extendMarkRange("link")
          .setLink({ href: url })
          .run();
    }
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.getAttribute("data-theme") === "dark";
    root.setAttribute("data-theme", isDark ? "light" : "dark");
  };

  const addTable = () =>
    editor
      .chain()
      .focus()
      .insertTable({ rows: 3, cols: 3, withHeaderRow: false })
      .run();
  const addRowAbove = () => editor.chain().focus().addRowBefore().run();
  const addRowBelow = () => editor.chain().focus().addRowAfter().run();
  const deleteRow = () => editor.chain().focus().deleteRow().run();
  const addColumnBefore = () => editor.chain().focus().addColumnBefore().run();
  const addColumnAfter = () => editor.chain().focus().addColumnAfter().run();
  const deleteColumn = () => editor.chain().focus().deleteColumn().run();
  const deleteTable = () => editor.chain().focus().deleteTable().run();

  // const toggleHeaderColumn = () =>
  //   editor.chain().focus().toggleHeaderColumn().run();
  // const toggleHeaderRow = () => editor.chain().focus().toggleHeaderRow().run();
  // const toggleHeaderCell = () =>
  //   editor.chain().focus().toggleHeaderCell().run();

  return (
    <header className="toolbar">
      <div className="toolbar-inner">
        <div className="toolbar-left">
          <div className="toolbar-controls">
            {/* Undo Redo */}
            <div className="group">
              <button
                className={`btn icon-only ${isActive("undo") ? "" : ""}`}
                onClick={() => editor.chain().focus().undo().run()}
                title="Undo"
              >
                <span className="btn-icon">↺</span>
              </button>
              <button
                className={`btn icon-only ${isActive("redo") ? "" : ""}`}
                onClick={() => editor.chain().focus().redo().run()}
                title="Redo"
              >
                <span className="btn-icon">↻</span>
              </button>
            </div>

            <div className="group">
              {/* Headings could be a proper dropdown component, simplifying to buttons for now to match logic */}
              <button
                className={`btn icon-only ${isActive("heading", { level: 1 }) ? "is-active" : ""}`}
                onClick={() =>
                  editor.chain().focus().toggleHeading({ level: 1 }).run()
                }
              >
                H1
              </button>
              <button
                className={`btn icon-only ${isActive("heading", { level: 2 }) ? "is-active" : ""}`}
                onClick={() =>
                  editor.chain().focus().toggleHeading({ level: 2 }).run()
                }
              >
                H2
              </button>
              <button
                className={`btn icon-only ${isActive("heading", { level: 3 }) ? "is-active" : ""}`}
                onClick={() =>
                  editor.chain().focus().toggleHeading({ level: 3 }).run()
                }
              >
                H3
              </button>
              <button
                className={`btn icon-only ${isActive("paragraph") ? "is-active" : ""}`}
                onClick={() => editor.chain().focus().setParagraph().run()}
              >
                P
              </button>
            </div>

            <div className="group">
              <button
                className={`btn icon-only ${toolbarState.isBulletListActive ? "is-active" : ""}`}
                onClick={() => toggleBulletList()}
                title="Bullet List"
              >
                <span className="btn-icon">•</span>
              </button>
              <button
                className={`btn icon-only ${toolbarState.isOrderedListActive ? "is-active" : ""}`}
                onClick={() => toggleOrderedList()}
                title="Ordered List"
              >
                <span className="btn-icon">1.</span>
              </button>
              <button
                className={`btn icon-only ${toolbarState.isTaskListActive ? "is-active" : ""}`}
                onClick={() => toggleTaskList()}
                title="Task List"
              >
                <span className="btn-icon">☑</span>
              </button>
            </div>

            <div className="group">
              <button
                className={`btn icon-only ${toolbarState.isBoldActive ? "is-active" : ""}`}
                onClick={() => toggleBold()}
                title="Bold"
              >
                <span className="btn-icon">B</span>
              </button>
              <button
                className={`btn icon-only ${toolbarState.isItalicActive ? "is-active" : ""}`}
                onClick={() => toggleItalic()}
                title="Italic"
              >
                <span className="btn-icon">
                  <i>I</i>
                </span>
              </button>
              <button
                className={`btn icon-only ${toolbarState.isUnderlineActive ? "is-active" : ""}`}
                onClick={() => toggleUnderline()}
                title="Underline"
              >
                <span className="btn-icon">
                  <u>U</u>
                </span>
              </button>
              <button
                className={`btn icon-only ${toolbarState.isStrikeActive ? "is-active" : ""}`}
                onClick={() => toggleStrike()}
                title="Strikethrough"
              >
                <span className="btn-icon">
                  <s>S</s>
                </span>
              </button>
              <button
                className={`btn icon-only ${toolbarState.isHighlightActive ? "is-active" : ""}`}
                onClick={() => toggleHighlight()}
                title="Highlight"
              >
                <span className="btn-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="currentColor"
                  >
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" />
                    <path d="M20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
                  </svg>
                </span>
              </button>
            </div>

            <div className="group">
              <button
                className={`btn icon-only ${toolbarState.isCodeActive ? "is-active" : ""}`}
                onClick={() => toggleCode()}
                title="Inline code"
              >
                <span className="btn-icon">
                  <svg
                    viewBox="0 0 24 24"
                    width="1em"
                    height="1em"
                    fill="currentColor"
                  >
                    <path d="M8.7 16.3 4.4 12l4.3-4.3L7.3 6.3 1.6 12l5.7 5.7zM15.3 16.3l1.4 1.4L22.4 12l-5.7-5.7-1.4 1.4L19.6 12z" />
                  </svg>
                </span>
              </button>
              <button
                className={`btn ${toolbarState.isBlockquoteActive ? "is-active" : ""}`}
                onClick={() => toggleBlockquote()}
                title="Blockquote"
              >
                <span className="btn-icon">
                  <svg
                    viewBox="0 0 24 24"
                    width="1em"
                    height="1em"
                    fill="currentColor"
                  >
                    <path d="M6.5 11H4v7h7v-7H8.5c0-2.5 1.5-4 3-5l-1.5-2C7 6 6.5 8.5 6.5 11zm9 0H13v7h7v-7h-2.5c0-2.5 1.5-4 3-5l-1.5-2c-3 2-3.5 4.5-3.5 7z" />
                  </svg>
                </span>
              </button>
              <button
                className={`btn icon-only ${toolbarState.isCodeBlockActive ? "is-active" : ""}`}
                onClick={() => toggleCodeBlock()}
                title="Code block"
              >
                <span className="btn-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="1em"
                    viewBox="0 -960 960 960"
                    width="1em"
                    fill="#999999"
                  >
                    <path d="m384-373.85 37.15-36.77L351.77-480l69-69-37.15-36.77L277.85-480 384-373.85Zm192 0L682.15-480 576-586.15l-37.15 36.77L608.23-480l-69.38 69.38L576-373.85ZM228.31-164q-27.01 0-45.66-18.65Q164-201.3 164-228.31v-503.38q0-27.01 18.65-45.66Q201.3-796 228.31-796h503.38q27.01 0 45.66 18.65Q796-758.7 796-731.69v503.38q0 27.01-18.65 45.66Q758.7-164 731.69-164H228.31Zm0-52h503.38q4.62 0 8.46-3.85 3.85-3.84 3.85-8.46v-503.38q0-4.62-3.85-8.46-3.84-3.85-8.46-3.85H228.31q-4.62 0-8.46 3.85-3.85 3.84-3.85 8.46v503.38q0 4.62 3.85 8.46 3.84 3.85 8.46 3.85ZM216-744v528-528Z" />
                  </svg>
                </span>
              </button>
              <button
                className={`btn icon-only ${toolbarState.isLinkActive ? "is-active" : ""}`}
                onClick={() => setLink()}
                title="Insert link"
              >
                <span className="btn-icon">
                  <svg
                    viewBox="0 0 24 24"
                    width="1em"
                    height="1em"
                    fill="currentColor"
                  >
                    <path d="M3.9 12a5 5 0 0 1 5-5h3v2h-3a3 3 0 1 0 0 6h3v2h-3a5 5 0 0 1-5-5zm6.1 1h4v-2h-4v2zm5-6h-3v2h3a3 3 0 1 1 0 6h-3v2h3a5 5 0 0 0 0-10z" />
                  </svg>
                </span>
              </button>
              <button
                className="btn icon-only"
                onClick={() => onImageClick()}
                title="Insert image"
              >
                <span className="btn-icon">
                  <svg
                    viewBox="0 0 24 24"
                    width="1em"
                    height="1em"
                    fill="currentColor"
                  >
                    <path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5 11 16l3.5-4.5L19 18H5l3.5-4.5z" />
                  </svg>
                </span>
              </button>
            </div>

            <div className="group">
              <button
                className={`btn ${toolbarState.isTableActive ? "is-active" : ""}`}
                onClick={() => addTable()}
                // Use explicit state and command check to prevent nesting
                disabled={
                  toolbarState.isTableActive || !toolbarState.canInsertTable
                }
              >
                <span className="btn-icon">▦</span>
                <span className="btn-label">Table</span>
              </button>
            </div>

            {toolbarState.isTableActive && (
              <div
                className={`table-controls-group ${toolbarState.isTableActive ? "active-context" : ""}`}
              >
                <button
                  className="btn"
                  onClick={() => deleteTable()}
                  disabled={
                    !toolbarState.isTableActive || !editor.can().deleteTable()
                  }
                  title="Delete Table"
                >
                  <span className="btn-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </span>
                  <span className="btn-label">Table</span>
                </button>
                <button
                  className="btn"
                  onClick={() => addRowBelow()}
                  disabled={
                    !toolbarState.isTableActive || !editor.can().addRowAfter()
                  }
                >
                  +Row(↓)
                </button>
                <button
                  className="btn"
                  onClick={() => deleteRow()}
                  disabled={
                    !toolbarState.isTableActive || !editor.can().deleteRow()
                  }
                >
                  -Row
                </button>
                <button
                  className="btn"
                  onClick={() => addRowAbove()}
                  disabled={
                    !toolbarState.isTableActive || !editor.can().addRowBefore()
                  }
                >
                  +Row(↑)
                </button>
                <button
                  className="btn"
                  onClick={() => addColumnBefore()}
                  disabled={
                    !toolbarState.isTableActive ||
                    !editor.can().addColumnBefore()
                  }
                >
                  +Col(←)
                </button>
                <button
                  className="btn"
                  onClick={() => deleteColumn()}
                  disabled={
                    !toolbarState.isTableActive || !editor.can().deleteColumn()
                  }
                >
                  -Col
                </button>
                <button
                  className="btn"
                  onClick={() => addColumnAfter()}
                  disabled={
                    !toolbarState.isTableActive ||
                    !editor.can().addColumnAfter()
                  }
                >
                  +Col(→)
                </button>

                {/* <button
                  className="btn"
                  onClick={() => mergeCells()}
                  disabled={
                    !toolbarState.isTableActive || !editor.can().mergeCells()
                  }
                >
                  Merge
                </button>
                <button
                  className="btn"
                  onClick={() => splitCell()}
                  disabled={
                    !toolbarState.isTableActive || !editor.can().splitCell()
                  }
                >
                  Split
                </button> */}
              </div>
            )}

            <div className="group">
              <button className="btn" onClick={() => toggleTheme()}>
                🌓
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
