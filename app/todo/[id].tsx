import SkeletonTodoDetails from "@/src/components/todo/SkeletonTodoDetails";
import { FONT_SIZES, SPACING } from "@/src/constants/theme";
import { useTheme } from "@/src/context/ThemeContext";
import { TipTapEditor } from "@/src/lib/RichTextEditor";
import api from "@/src/services/api";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import * as FileSystem from "expo-file-system/legacy";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import React, { useCallback, useState } from "react";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function TodoDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const [activeTab, setActiveTab] = useState<"Details" | "Activity">("Details");
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState<any>(null);
  const [noteContent, setNoteContent] = useState<string>("");

  let initialNote = `# TipTap Editor Guide 🚀

Welcome to your new **Rich Text Editor**! This editor supports Markdown input and renders it as rich HTML.
`;

  useFocusEffect(
    useCallback(() => {
      fetchDetails();
    }, [id]),
  );

  const fetchDetails = async () => {
    try {
      const response = await api.get(`/todos/${id}`);
      setDetails(response.data);
      setNoteContent(response.data.note || "");
    } catch (error) {
      console.error("Failed to fetch todo details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (markdown: any) => {
    try {
      const fileName = `document_${Date.now()}.md`;

      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

        if (permissions.granted) {
          const fileUri =
            await FileSystem.StorageAccessFramework.createFileAsync(
              permissions.directoryUri,
              fileName,
              "text/markdown",
            );
          await FileSystem.writeAsStringAsync(fileUri, markdown);
          alert("File saved successfully to your device!");
        }
      } else {
        // iOS standard sharing (Save to Files)
        const filename = `${FileSystem.cacheDirectory}${fileName}`;
        await FileSystem.writeAsStringAsync(filename, markdown);
        await Sharing.shareAsync(filename);
      }
    } catch (error: any) {
      alert(error.message);
    }
  };

  if (loading) {
    return <SkeletonTodoDetails />;
  }

  if (!details) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.background,
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
      >
        <Text style={{ color: theme.colors.textSecondary }}>
          Details not found
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginTop: 20 }}
        >
          <Text style={{ color: theme.colors.primary }}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Maintenance Details
        </Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === "Details" && { borderBottomColor: theme.colors.text },
          ]}
          onPress={() => setActiveTab("Details")}
        >
          <Text
            style={[
              styles.tabText,
              {
                color:
                  activeTab === "Details"
                    ? theme.colors.text
                    : theme.colors.textSecondary,
                fontWeight: activeTab === "Details" ? "600" : "400",
              },
            ]}
          >
            Details
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === "Activity" && {
              borderBottomColor: theme.colors.text,
            },
          ]}
          onPress={() => setActiveTab("Activity")}
        >
          <Text
            style={[
              styles.tabText,
              {
                color:
                  activeTab === "Activity"
                    ? theme.colors.text
                    : theme.colors.textSecondary,
                fontWeight: activeTab === "Activity" ? "600" : "400",
              },
            ]}
          >
            Activity
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Breadcrumb / Title */}
        <Text style={[styles.subTitle, { color: theme.colors.textSecondary }]}>
          {details?.department}
        </Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {details?.title}
        </Text>

        {activeTab === "Details" ? (
          <View style={styles.form}>
            {/* Status & Priority */}
            <View style={styles.row}>
              <View
                style={[styles.dropdown, { borderColor: theme.colors.border }]}
              >
                <Text style={{ color: "#4CAF50", fontWeight: "bold" }}>
                  {details?.status?.toUpperCase() ?? "UNKNOWN"}
                </Text>
                <Ionicons
                  name="chevron-down"
                  size={16}
                  color={theme.colors.text}
                />
              </View>
              <View
                style={[styles.dropdown, { borderColor: theme.colors.border }]}
              >
                <Text style={{ color: "#2196F3", fontWeight: "bold" }}>
                  {details?.priority}
                </Text>
              </View>
            </View>

            {/* Assignees */}
            <View style={styles.fieldGroup}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Ionicons
                  name="person-circle-outline"
                  size={24}
                  color={theme.colors.text}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={[styles.label, { color: theme.colors.textSecondary }]}
                >
                  Assignees
                </Text>
              </View>
              <View style={styles.assigneesRow}>
                {details?.assignees.map((user: any) => (
                  <Image
                    key={user.id}
                    source={{ uri: user.avatar }}
                    style={styles.avatar}
                  />
                ))}
              </View>
              <View
                style={[
                  styles.divider,
                  { backgroundColor: theme.colors.border },
                ]}
              />
            </View>

            {/* Tags */}
            <View style={styles.fieldGroup}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Ionicons
                  name="pricetag-outline"
                  size={24}
                  color={theme.colors.text}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={[styles.label, { color: theme.colors.textSecondary }]}
                >
                  Tags
                </Text>
              </View>
              <View style={styles.tagsRow}>
                {details?.tags.map((tag: string, index: number) => (
                  <View
                    key={index}
                    style={[
                      styles.tag,
                      {
                        backgroundColor:
                          theme.mode === "dark" ? "#333" : "#ddd",
                      },
                    ]}
                  >
                    <Text style={{ color: theme.colors.text, fontSize: 12 }}>
                      {tag}
                    </Text>
                  </View>
                ))}
              </View>
              <View
                style={[
                  styles.divider,
                  { backgroundColor: theme.colors.border },
                ]}
              />
            </View>

            {/* Date */}
            <View style={styles.fieldGroup}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Ionicons
                  name="calendar-outline"
                  size={24}
                  color={theme.colors.text}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={[
                    styles.fieldValue,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  Scheduled date
                </Text>
              </View>
              <View
                style={[
                  styles.divider,
                  { backgroundColor: theme.colors.border },
                ]}
              />
            </View>

            {/* Due & Scheduled Due */}
            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 16 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <Ionicons
                    name="time-outline"
                    size={24}
                    color={theme.colors.textSecondary}
                    style={{ marginRight: 8 }}
                  />
                  <Text
                    style={[
                      styles.label,
                      { color: theme.colors.textSecondary },
                    ]}
                  >
                    Due
                  </Text>
                </View>
                <View
                  style={[
                    styles.divider,
                    { backgroundColor: theme.colors.border },
                  ]}
                />
              </View>
              <View style={{ flex: 1 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <Ionicons
                    name="timer-outline"
                    size={24}
                    color={theme.colors.textSecondary}
                    style={{ marginRight: 8 }}
                  />
                  <Text
                    style={[
                      styles.label,
                      { color: theme.colors.textSecondary },
                    ]}
                  >
                    Scheduled due
                  </Text>
                </View>
                <View
                  style={[
                    styles.divider,
                    { backgroundColor: theme.colors.border },
                  ]}
                />
              </View>
            </View>

            {/* Note */}

            <View
              style={{
                minHeight: 400, // Minimum height for the editor container
                borderRadius: 12,
                overflow: "hidden",
                borderWidth: 1,
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.cardBackground,
              }}
            >
              <TipTapEditor
                name="note"
                dom={{ matchContents: true }}
                initialContent={details?.note || initialNote}
                onChange={(content) => setNoteContent(content)}
                onEdit={() => router.push(`/notes/${id}`)}
                onExport={handleExport}
                theme={theme.mode as "light" | "dark"}
              />
            </View>
          </View>
        ) : (
          <View style={styles.activityFeed}>
            {details?.activity.map((item: any, index: number) => (
              <View key={item.id} style={styles.activityItem}>
                {/* Timeline Line */}
                {index !== details.activity.length - 1 && (
                  <View
                    style={[
                      styles.timelineLine,
                      { backgroundColor: theme.colors.border },
                    ]}
                  />
                )}

                <View style={styles.activityHeader}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Image
                      source={{ uri: item.user.avatar }}
                      style={styles.smallAvatar}
                    />
                    <Text
                      style={[
                        styles.activityUser,
                        { color: theme.colors.text },
                      ]}
                    >
                      {item.user.name}
                    </Text>
                    <Text
                      style={[
                        styles.activityDate,
                        { color: theme.colors.textSecondary },
                      ]}
                    >
                      {item.date}
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.activityContentBox,
                    {
                      backgroundColor:
                        theme.mode === "dark"
                          ? "rgba(255,255,255,0.05)"
                          : "#F0F4F8",
                    },
                  ]}
                >
                  {item.content ? (
                    <Text style={{ color: theme.colors.text }}>
                      {item.content}
                    </Text>
                  ) : null}
                  {item.image && (
                    <Image
                      source={{ uri: item.image }}
                      style={styles.activityImage}
                    />
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Footer Save Button (Only in Details) */}
      {activeTab === "Details" && (
        <View
          style={[
            styles.footer,
            {
              borderTopColor: theme.colors.border,
              backgroundColor: theme.colors.cardBackground,
              paddingBottom: Math.max(insets.bottom, SPACING.m),
            },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.saveButton,
              { backgroundColor: theme.colors.industrialBlue },
            ]}
            onPress={async () => {
              try {
                await api.patch(`/todos/${id}`, { note: noteContent });
                console.log("Note saved successfully from footer");
              } catch (error) {
                console.error("Failed to save note from footer:", error);
              }
            }}
          >
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Footer Input (Only in Activity) */}
      {activeTab === "Activity" && (
        <View
          style={[
            styles.footer,
            {
              borderTopColor: theme.colors.border,
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: theme.colors.cardBackground,
              paddingBottom: Math.max(insets.bottom, SPACING.m),
            },
          ]}
        >
          <TouchableOpacity style={{ marginRight: 10 }}>
            <Ionicons
              name="add-circle"
              size={32}
              color={theme.colors.industrialBlue}
            />
          </TouchableOpacity>
          <View
            style={[
              styles.inputContainer,
              { backgroundColor: theme.colors.inputBackground },
            ]}
          >
            <TextInput
              placeholder="Type a message ..."
              placeholderTextColor={theme.colors.textSecondary}
              style={{ flex: 1, color: theme.colors.text }}
            />
            <TouchableOpacity>
              <Ionicons
                name="send"
                size={20}
                color={theme.colors.industrialBlue}
              />
            </TouchableOpacity>
          </View>
        </View>
      )}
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
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: FONT_SIZES.l,
    fontWeight: "600",
  },
  tabsContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0", // default light border
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: SPACING.m,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  tabText: {
    fontSize: FONT_SIZES.m,
  },
  content: {
    padding: SPACING.m,
    paddingBottom: 100, // Space for footer
  },
  subTitle: {
    fontSize: FONT_SIZES.s,
    marginBottom: 4,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: "bold",
    marginBottom: SPACING.l,
  },
  form: {
    gap: SPACING.m,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.m,
    gap: SPACING.m,
  },
  dropdown: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: SPACING.s,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  fieldGroup: {
    marginBottom: SPACING.s,
  },
  label: {
    fontSize: FONT_SIZES.s,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    marginTop: SPACING.s,
  },
  assigneesRow: {
    flexDirection: "row",
    marginTop: SPACING.s,
    marginLeft: 32, // Indent to align with text
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: -10,
    borderWidth: 2,
    borderColor: "#FFF",
  },
  tagsRow: {
    flexDirection: "row",
    marginTop: SPACING.s,
    marginLeft: 32,
    gap: 8,
    flexWrap: "wrap",
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  fieldValue: {
    fontSize: FONT_SIZES.m,
  },
  sectionHeader: {
    fontSize: FONT_SIZES.m,
    fontWeight: "600",
    marginTop: SPACING.m,
    marginBottom: SPACING.s,
  },
  noteBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: SPACING.m,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.m,
    borderTopWidth: 1,
    backgroundColor: "transparent", // Will inherit from container in practice or needs specific bg
  },
  saveButton: {
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 8,
  },
  saveButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: FONT_SIZES.m,
  },

  // Activity Styles
  activityFeed: {
    paddingLeft: 16,
  },
  activityItem: {
    marginBottom: SPACING.l,
    position: "relative",
    paddingLeft: 24,
    borderLeftWidth: 1,
    borderLeftColor: "transparent", // We draw the line manually to control it better or use View
  },
  timelineLine: {
    position: "absolute",
    left: 7,
    top: 30, // Start below avatar
    bottom: -30, // Extend to next
    width: 1,
  },
  activityHeader: {
    marginBottom: 8,
  },
  smallAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    position: "absolute",
    left: -38, // Pull back to line
  },
  activityUser: {
    fontWeight: "bold",
    fontSize: FONT_SIZES.m,
    marginRight: 8,
  },
  activityDate: {
    fontSize: FONT_SIZES.xs,
  },
  activityContentBox: {
    padding: SPACING.m,
    borderRadius: 12,
    borderTopLeftRadius: 0,
  },
  activityImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginTop: 8,
    resizeMode: "cover",
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.m,
    paddingVertical: 8,
    borderRadius: 20,
  },
});
