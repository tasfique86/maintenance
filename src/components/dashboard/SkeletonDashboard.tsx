import { SPACING } from "@/src/constants/theme";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../context/ThemeContext";

export default function SkeletonDashboard() {
  const { theme } = useTheme();
  const opacity = useRef(new Animated.Value(0.3)).current;

  // Dynamic colors based on theme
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
      <View style={styles.container}>
        {/* Header Skeleton */}
        <View style={styles.header}>
          <SkeletonItem width={150} height={32} borderRadius={8} />
          <View style={styles.headerActions}>
            <SkeletonItem
              width={40}
              height={40}
              borderRadius={20}
              style={{ marginRight: 12 }}
            />
            <SkeletonItem
              width={40}
              height={40}
              borderRadius={20}
              style={{ marginRight: 12 }}
            />
            <SkeletonItem width={40} height={40} borderRadius={20} />
          </View>
        </View>

        {/* Project Overview Skeleton */}
        <SkeletonItem
          width={180}
          height={24}
          borderRadius={4}
          style={{ marginBottom: SPACING.m }}
        />
        <View style={styles.statsContainer}>
          {[1, 2, 3].map((key) => (
            <View
              key={key}
              style={[styles.cardSkeleton, { borderColor: borderColor }]}
            >
              <View style={styles.cardHeader}>
                <SkeletonItem width={80} height={16} />
                <SkeletonItem width={24} height={24} borderRadius={12} />
              </View>
              <View>
                <SkeletonItem
                  width={60}
                  height={32}
                  style={{ marginBottom: 8 }}
                />
                <SkeletonItem width="100%" height={6} borderRadius={3} />
              </View>
            </View>
          ))}
        </View>

        {/* Notification Header Skeleton */}
        <View style={styles.sectionHeader}>
          <SkeletonItem width={120} height={24} />
          <SkeletonItem width={60} height={16} />
        </View>

        {/* Notification List Skeleton */}
        <View style={{ gap: SPACING.s }}>
          {[1, 2, 3, 4].map((key) => (
            <View
              key={key}
              style={[styles.notificationItem, { borderColor: borderColor }]}
            >
              <View style={styles.notificationHeader}>
                <SkeletonItem width={100} height={16} />
                <SkeletonItem width={50} height={14} />
              </View>
              <SkeletonItem width="80%" height={14} style={{ marginTop: 8 }} />
              <SkeletonItem width="60%" height={14} style={{ marginTop: 4 }} />
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SPACING.m,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  headerActions: {
    flexDirection: "row",
  },
  statsContainer: {
    flexDirection: "row",
    marginBottom: SPACING.xl,
    gap: SPACING.s,
    overflow: "hidden", // Simple crop for mock
  },
  cardSkeleton: {
    width: 180,
    height: 180,
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.s,
  },
  notificationItem: {
    padding: SPACING.m,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
  },
  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
