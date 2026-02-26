export interface TipTapEditorProps {
  name: string;
  initialContent?: string;
  initialContentFormat?: "html" | "markdown";
  onSave?: (content: string) => void;
  onEdit?: () => void;
  theme?: "light" | "dark";
  readOnly?: boolean;
  initialEditMode?: boolean;
}
