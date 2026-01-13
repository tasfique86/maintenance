import { SPACING } from "@/src/constants/theme";
import { useTheme } from "@/src/context/ThemeContext";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SkeletonTodoDetails() {
  const { theme } = useTheme();
  const opacity = useRef(new Animated.Value(0.3)).current;

  // Dynamic colors
  const skeletonColor =
    theme.mode === "dark" ? theme.colors.textSecondary : "#E0E0E0";
  const borderColor = theme.mode === "dark" ? theme.colors.border : "#E0E0E0";

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();

    return () => loop.stop();
  }, [opacity]);

  const SkeletonItem = ({
    style,
    width,
    height,
    borderRadius = 4,
  }: {
    style?: any;
    width?: number | string;
    height?: number;
    borderRadius?: number;
  }) => (
    <Animated.View
      style={[
        {
          backgroundColor: skeletonColor,
          opacity,
          width,
          height,
          borderRadius,
        },
        style,
      ]}
    />
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ padding: SPACING.m }}>
        {/* Header */}
        <View style={styles.header}>
          <SkeletonItem width={24} height={24} />
          <SkeletonItem width={150} height={20} />
          <View style={{ width: 24 }} />
        </View>

        {/* Top Tabs */}
        <View style={styles.tabsRow}>
          <SkeletonItem width="45%" height={40} />
          <SkeletonItem width="45%" height={40} />
        </View>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          {/* Status/Priority Row */}
          <View style={styles.row}>
            <SkeletonItem width="45%" height={40} borderRadius={8} />
            <SkeletonItem width="45%" height={40} borderRadius={8} />
          </View>

          {/* Assignee */}
          <SkeletonItem
            width={100}
            height={14}
            style={{ marginBottom: SPACING.s }}
          />
          <SkeletonItem
            width="100%"
            height={1}
            style={{ marginBottom: SPACING.m }}
          />

          {/* Tags */}
          <SkeletonItem
            width={60}
            height={14}
            style={{ marginBottom: SPACING.s }}
          />
          <View
            style={{
              flexDirection: "row",
              gap: SPACING.s,
              marginBottom: SPACING.m,
            }}
          >
            <SkeletonItem width={80} height={32} borderRadius={16} />
            <SkeletonItem width={80} height={32} borderRadius={16} />
            <SkeletonItem width={80} height={32} borderRadius={16} />
          </View>
          <SkeletonItem
            width="100%"
            height={1}
            style={{ marginBottom: SPACING.m }}
          />

          {/* Date */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: SPACING.m,
            }}
          >
            <SkeletonItem
              width={24}
              height={24}
              style={{ marginRight: SPACING.s }}
            />
            <SkeletonItem width={150} height={24} />
          </View>
          <SkeletonItem
            width="100%"
            height={1}
            style={{ marginBottom: SPACING.m }}
          />

          {/* Note Area */}
          <SkeletonItem
            width={100}
            height={14}
            style={{ marginBottom: SPACING.s }}
          />
          <SkeletonItem width="100%" height={150} borderRadius={12} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.l,
  },
  tabsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: SPACING.l,
  },
  formContainer: {
    gap: SPACING.m,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.m,
  },
});
