import { FONT_SIZES, SPACING } from "@/src/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../context/ThemeContext";

interface StatCardProps {
  label: string;
  value: number | string;
  percentage: number; // 0 – 100
  color: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export default function StatCard({
  label,
  value,
  percentage,
  color,
  icon,
}: StatCardProps) {
  const { theme } = useTheme();
  const [pressed, setPressed] = useState(false);

  //console.log(pressed);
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
        },
      ]}
    >
      {/* Decorative circle */}
      <View
        style={[
          styles.circle,
          {
            backgroundColor:
              theme.mode === "dark" ? `${color}35` : `${color}15`,
          },
          pressed && styles.circlePressed,
        ]}
      />

      {/* Header */}
      <Pressable
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={styles.header}
      >
        <Text style={styles.label}>{label.toUpperCase()}</Text>
        <Ionicons name={icon} size={18} color={color} />
      </Pressable>

      {/* Content */}
      <View style={{ marginTop: SPACING.m }}>
        <View style={{ flexDirection: "row" }}>
          <Text style={[styles.value, { color: theme.colors.text }]}>
            {value}
          </Text>
          <Text
            style={[
              styles.percentageText,
              { color: theme.colors.textSecondary },
            ]}
          >
            {percentage}%
          </Text>
        </View>

        {/* Progress bar */}
        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${percentage}%`,
                backgroundColor: color,
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 24,
    width: 180,
    justifyContent: "space-between",
    overflow: "hidden",
    marginRight: SPACING.s,

    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,

    // Android shadow
    elevation: 4,
    borderWidth: 1,
  },
  circle: {
    position: "absolute",
    right: -16,
    top: -16,
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  circlePressed: {
    transform: [{ scale: 1.2 }],
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    zIndex: 1,
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#94a3b8",
    letterSpacing: 0.8,
  },
  value: {
    fontSize: 32,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 6,
  },
  progressBackground: {
    width: "100%",
    height: 6,
    backgroundColor: "#e2e8f0",
    borderRadius: 999,
    overflow: "hidden",
    justifyContent: "center",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
  },
  percentageText: {
    position: "absolute",
    right: 0,
    bottom: 12,
    fontSize: FONT_SIZES.xs,
  },
});
