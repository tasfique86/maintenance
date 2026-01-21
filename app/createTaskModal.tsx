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
      <View style={styles.overlay}>
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          onPress={() => router.back()}
          activeOpacity={1}
        />
        <View
          style={[
            styles.dialog,
            {
              backgroundColor: theme.colors.background,
              borderWidth: theme.mode === "dark" ? 2 : 0,
              borderColor: theme.colors.textSecondary,
            },
          ]}
        >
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
              <Text
                style={[
                  styles.label,
                  {
                    color: theme.colors.text,
                  },
                ]}
              >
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
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  dialog: {
    width: "100%",
    maxWidth: 400,
    maxHeight: "80%",
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12, // Reduced vertical padding
    fontSize: 16,
  },
  textArea: {
    height: 100, // Reduced height
    textAlignVertical: "top",
    paddingTop: 12,
  },
  footer: {
    padding: 24,
    flexDirection: "row",
    gap: 16,
    borderTopWidth: 1,
  },
  button: {
    flex: 1,
    height: 48, // Reduced height
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#FEE2E2", // Soft red
  },
  createButton: {
    backgroundColor: "#10B981", // Emerald green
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
