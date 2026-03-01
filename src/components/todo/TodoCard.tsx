import { FONT_SIZES, SPACING } from "@/src/constants/theme";
import { useTheme } from "@/src/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface TodoItem {
  id: string;
  department: string;
  title: string;
  tags: string[];
  date: string;
  timeLeft: string;
  priority: "High" | "Normal";
  status: "To Do" | "In Progress" | "Hold On" | "Completed";
}

interface TodoCardProps {
  item: TodoItem;
  onPress?: () => void;
}

export default function TodoCard({ item, onPress }: TodoCardProps) {
  const { theme } = useTheme();
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        if (onPress) {
          onPress();
        } else {
          router.push(`/todo/${item.id}` as any);
        }
      }}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.cardBackground,
          borderColor: theme.colors.border,
        },
      ]}
    >
      {/* Header: Department & Arrow */}
      <View style={styles.headerRow}>
        <Text
          style={[styles.department, { color: theme.colors.textSecondary }]}
        >
          {item.department}
        </Text>
        <Ionicons
          name="arrow-forward-circle-outline"
          size={20}
          color={theme.colors.textSecondary}
        />
      </View>

      {/* Body: Title */}
      <View style={styles.titleRow}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {item.title}
        </Text>
      </View>

      {/* Tags */}
      <View style={styles.tagsContainer}>
        {item.tags.map((tag, index) => (
          <View
            key={index}
            style={[
              styles.tag,
              {
                backgroundColor: theme.mode === "dark" ? "#3A3A3C" : "#E0E0E0",
              },
            ]}
          >
            <Text
              style={[
                styles.tagText,
                { color: theme.mode === "dark" ? "#FFF" : "#757575" },
              ]}
            >
              {tag}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.divider} />

      {/* Footer: Date & Badges */}
      <View style={styles.footer}>
        <View style={styles.dateRow}>
          <Ionicons
            name="calendar-outline"
            size={16}
            color={theme.colors.textSecondary}
            style={{ marginRight: 4 }}
          />
          <Text
            style={[styles.dateText, { color: theme.colors.textSecondary }]}
          >
            {item.date}
          </Text>
        </View>

        <View style={styles.badgesRow}>
          {/* Time Left Badge */}
          <View
            style={[
              styles.badge,
              {
                backgroundColor: "rgba(7, 113, 14, 0.5)",
                borderColor: "rgba(7, 113, 14, 1)",
                borderWidth: 1,
              },
            ]}
          >
            <Text style={styles.badgeText}>{item.timeLeft}</Text>
          </View>

          {/* Priority Badge */}
          <View
            style={[
              styles.badge,
              {
                backgroundColor:
                  item.priority === "High"
                    ? "rgba(217, 13, 13, 0.25)"
                    : "rgba(13, 101, 217, 0.25)",

                borderColor:
                  item.priority === "High"
                    ? "rgba(217, 13, 13, 0.5)"
                    : "rgba(13, 101, 217, 0.5)",
                borderWidth: 1,
              },
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                { color: item.priority === "High" ? "#D90D0D" : "#0D65D9" },
              ]}
            >
              {item.priority}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 22,
    padding: SPACING.m,
    borderWidth: 1,
    marginBottom: SPACING.m,
    // Shadows
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    marginHorizontal: SPACING.xs,
  },
  department: {
    fontSize: FONT_SIZES.s,
    // marginBottom removed as it's now handled by headerRow
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.s,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.m,
  },
  checkbox: {
    marginRight: SPACING.s,
  },
  title: {
    fontSize: FONT_SIZES.l,
    fontWeight: "600",
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
    marginBottom: SPACING.m,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  tagText: {
    fontSize: FONT_SIZES.xs,
  },
  divider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginBottom: SPACING.m,
    opacity: 0.5,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateText: {
    fontSize: FONT_SIZES.s,
  },
  badgesRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: FONT_SIZES.xs,
    fontWeight: "600",
  },
});
