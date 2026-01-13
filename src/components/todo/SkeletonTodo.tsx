import { SPACING } from "@/src/constants/theme";
import { useTheme } from "@/src/context/ThemeContext";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SkeletonTodo() {
  const { theme } = useTheme();
  const opacity = useRef(new Animated.Value(0.3)).current;

  // Dynamic colors based on theme matches TodoCard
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
        {/* Search Bar Skeleton */}
        <SkeletonItem
          width="100%"
          height={50}
          borderRadius={25}
          style={{ marginBottom: SPACING.m }}
        />

        {/* Filter Chips Skeleton */}
        <View
          style={{
            flexDirection: "row",
            gap: SPACING.s,
            marginBottom: SPACING.m,
          }}
        >
          <SkeletonItem width={60} height={32} borderRadius={16} />
          <SkeletonItem width={80} height={32} borderRadius={16} />
          <SkeletonItem width={80} height={32} borderRadius={16} />
          <SkeletonItem width={80} height={32} borderRadius={16} />
        </View>

        {/* Todo Cards Skeleton */}
        {[1, 2, 3].map((key) => (
          <View
            key={key}
            style={[styles.cardContainer, { borderColor: borderColor }]}
          >
            {/* Department */}
            <SkeletonItem
              width={100}
              height={14}
              style={{ marginBottom: SPACING.s }}
            />

            {/* Title */}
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
                borderRadius={4}
                style={{ marginRight: SPACING.s }}
              />
              <SkeletonItem width={150} height={20} />
            </View>

            {/* Tags */}
            <View
              style={{
                flexDirection: "row",
                gap: SPACING.xs,
                marginBottom: SPACING.m,
              }}
            >
              <SkeletonItem width={60} height={24} />
              <SkeletonItem width={60} height={24} />
              <SkeletonItem width={60} height={24} />
            </View>

            {/* Divider */}
            <SkeletonItem
              width="100%"
              height={1}
              style={{ marginBottom: SPACING.m }}
            />

            {/* Footer */}
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <SkeletonItem width={100} height={16} />
              <View style={{ flexDirection: "row", gap: SPACING.s }}>
                <SkeletonItem width={60} height={24} borderRadius={12} />
                <SkeletonItem width={60} height={24} borderRadius={12} />
              </View>
            </View>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 16,
    padding: SPACING.m,
    borderWidth: 1,
    marginBottom: SPACING.m,
  },
});
