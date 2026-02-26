import { TipTapEditor } from "@/src/lib/RichTextEditor";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const profile = () => {
  const initialNote = `# TipTap Editor Guide 🚀

Welcome to your new **Rich Text Editor**! This editor supports Markdown input and renders it as rich HTML.
`;
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TipTapEditor
        name="note"
        initialContent={initialNote}
        onSave={(content) => alert("Content saved successfully")}
      />
    </SafeAreaView>
  );
};

export default profile;
