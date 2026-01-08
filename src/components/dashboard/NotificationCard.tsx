import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { FONT_SIZES, SPACING } from "../../constants/theme";
import { useTheme } from "../../context/ThemeContext";

interface NotificationCardProps {
  title: string;
  message: string;
  time: string;
  type: "success" | "info" | "warning";
}

export default function NotificationCard({
  title,
  message,
  time,
  type,
}: NotificationCardProps) {
  const { theme } = useTheme();

  // Define colors based on type
  const getTypeColors = () => {
    switch (type) {
      case "success": // Green
        return {
          bg: "#E8F5E9",
          border: "#C8E6C9",
          iconBg: "#4CAF50",
          text: "#2E7D32",
        };
      case "info": // Blue
        return {
          bg: "#E3F2FD",
          border: "#BBDEFB",
          iconBg: "#2196F3",
          text: "#1565C0",
        };
      case "warning": // Yellow/Orange
        return {
          bg: "#FFF3E0",
          border: "#FFE0B2",
          iconBg: "#FF9800",
          text: "#EF6C00",
        };
      default:
        return {
          bg: theme.colors.surface,
          border: theme.colors.border,
          iconBg: theme.colors.textSecondary,
          text: theme.colors.text,
        };
    }
  };

  const colors = getTypeColors();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.bg,
          borderColor: colors.border,
        },
      ]}
    >
      {/* Icon */}
      <View style={[styles.iconContainer, { backgroundColor: "#00000010" }]}>
        {/* Slight darker overlay for icon container */}
        <Ionicons name="chatbubble-ellipses" size={20} color={colors.text} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.time, { color: colors.text }]}>{time}</Text>
        </View>
        <Text
          style={[styles.message, { color: colors.text }]}
          numberOfLines={2}
        >
          {message}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: SPACING.m,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: SPACING.s,
    alignItems: "center",
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.m,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  title: {
    fontSize: FONT_SIZES.m,
    fontWeight: "bold",
  },
  time: {
    fontSize: FONT_SIZES.xs,
    fontWeight: "600",
    opacity: 0.8,
  },
  message: {
    fontSize: FONT_SIZES.s,
    lineHeight: 18,
    opacity: 0.9,
  },
});
