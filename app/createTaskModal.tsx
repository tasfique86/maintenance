import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../src/context/ThemeContext";

export default function CreateTaskModal() {
  const router = useRouter();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const [taskName, setTaskName] = useState("");
  const [tag, setTag] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [note, setNote] = useState("");

  const handleCreate = () => {
    // Implement create task logic here
    console.log("Create Task:", { taskName, tag, assignedTo, note });
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.background,
            paddingTop: Platform.OS === "android" ? insets.top + 10 : 0,
          },
        ]}
      >
        {/* Handle Bar for Visual Cue */}
        <View style={styles.handleContainer}>
          <View style={styles.handle} />
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
            Create Maintenance Task
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.closeButton}
          >
            <Ionicons
              name="close"
              size={24}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Task Name */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Task Name
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor:
                    theme.mode === "dark" ? "#1A1A1A" : "#F3F4F6",
                  color: theme.colors.text,
                },
              ]}
              value={taskName}
              onChangeText={setTaskName}
              placeholder="Task name"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Tag */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Asset
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor:
                    theme.mode === "dark" ? "#1A1A1A" : "#F3F4F6",
                  color: theme.colors.text,
                },
              ]}
              value={tag}
              onChangeText={setTag}
              placeholder="Asset name"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Assigned To */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Assigned To
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor:
                    theme.mode === "dark" ? "#1A1A1A" : "#F3F4F6",
                  color: theme.colors.text,
                },
              ]}
              value={assignedTo}
              onChangeText={setAssignedTo}
              placeholder="Select person"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Note */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Note
            </Text>
            <TextInput
              style={[
                styles.input,
                styles.textArea,
                {
                  backgroundColor:
                    theme.mode === "dark" ? "#1A1A1A" : "#F3F4F6",
                  color: theme.colors.text,
                },
              ]}
              value={note}
              onChangeText={setNote}
              placeholder="Add details..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={4}
            />
          </View>
        </ScrollView>

        {/* Footer Buttons */}
        <View
          style={[
            styles.footer,
            {
              borderTopColor:
                theme.mode === "dark" ? "rgba(255,255,255,0.1)" : "#E5E7EB",
            },
          ]}
        >
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.createButton]}
            onPress={handleCreate}
          >
            <Text style={styles.createButtonText}>Create Task</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,

    // Add shadow to make it pop if it's not full screen (though presentation: modal handles this usually)
  },
  handleContainer: {
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 8,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E5E7EB",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
    paddingTop: 14,
  },
  footer: {
    padding: 24,
    flexDirection: "row",
    gap: 16,
    borderTopWidth: 1,
  },
  button: {
    flex: 1,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#FEE2E2", // Soft red
  },
  createButton: {
    backgroundColor: "#10B981", // Emerald green
    shadowColor: "#10B981",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  cancelButtonText: {
    color: "#EF4444",
    fontWeight: "600",
    fontSize: 16,
  },
  createButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
