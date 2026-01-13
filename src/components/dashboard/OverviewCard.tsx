import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { FONT_SIZES, SPACING } from "../../constants/theme";
import { useTheme } from "../../context/ThemeContext";

interface OverviewCardProps {
  label: string;
  count: number;
  total?: number; // Optional total to calculate percentage, defaults to 100
  color: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export default function OverviewCard({
  label,
  count,
  total = 100,
  color,
  icon = "information-circle",
}: OverviewCardProps) {
  const { theme } = useTheme();

  // Calculate percentage for progress bar, capped at 100%
  const percentage = Math.min(Math.round((count / total) * 100), 100);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor:
            theme.mode === "dark" ? "#121212" : theme.colors.cardBackground,
          shadowColor: color,
          shadowOffset: {
            width: 0,
            height: 0,
          },
          shadowOpacity: 0.6,
          shadowRadius: 12,
          elevation: 5,
          borderColor: color,
          borderWidth: 1,
        },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
          {label}
        </Text>
        <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
          {/* 20 is hex opacity for 12% */}
          <Ionicons name={icon} size={16} color={color} />
        </View>
      </View>

      <Text style={[styles.count, { color: theme.colors.text }]}>{count}</Text>

      <View style={styles.progressContainer}>
        <View
          style={[
            styles.progressBarBackground,
            { backgroundColor: theme.colors.surface },
          ]}
        />
        <View
          style={[
            styles.progressBarFill,
            {
              width: `${percentage}%`,
              backgroundColor: color,
            },
          ]}
        />
        <Text
          style={[styles.percentageText, { color: theme.colors.textSecondary }]}
        >
          {percentage}%
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SPACING.m,
    borderRadius: 16,
    width: 200, // Fixed width for horizontal scrolling
    marginRight: SPACING.m, // Add spacing between cards
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    // Elevation for Android
    elevation: 2,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.s,
  },
  label: {
    fontSize: FONT_SIZES.m,
    fontWeight: "600",
  },
  iconContainer: {
    padding: 6,
    borderRadius: 12,
  },
  count: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: "bold",
    marginBottom: SPACING.m,
  },
  progressContainer: {
    position: "relative",
    height: 6,
    justifyContent: "center",
  },
  progressBarBackground: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 6,
    borderRadius: 3,
  },
  progressBarFill: {
    height: 6,
    borderRadius: 3,
  },
  percentageText: {
    position: "absolute",
    right: 0,
    top: -20, // Move above the bar
    fontSize: FONT_SIZES.xs,
  },
});
