import SkeletonNotes from "@/src/components/todo/SkeletonNotes";
import { useTheme } from "@/src/context/ThemeContext";
import { TipTapEditor } from "@/src/lib/RichTextEditor";
import api from "@/src/services/api";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NotesPage() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { theme } = useTheme();
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await api.get(`/todos/${id}`);
        setContent(response.data.note || "");
      } catch (error) {
        console.error("Failed to fetch note:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  const handleSave = async (html: string) => {
    try {
      // Assuming you have an endpoint to update only the note or the todo
      await api.patch(`/todos/${id}`, { note: html });
      router.back();
    } catch (error) {
      console.error("Failed to save note:", error);
      alert("Failed to save note");
    }
  };

  if (loading) {
    if (loading) {
      // return (
      //   <View
      //     style={[styles.center, { backgroundColor: theme.colors.background }]}
      //   >
      //     <Text style={{ color: theme.colors.textSecondary }}>Loading...</Text>
      //   </View>
      // );

      return <SkeletonNotes />;
    }
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Edit Note
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.editorContainer}>
        <TipTapEditor
          name="note"
          initialContent={content}
          initialEditMode={true}
          onSave={handleSave}
          theme={theme.mode as "light" | "dark"}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  editorContainer: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
