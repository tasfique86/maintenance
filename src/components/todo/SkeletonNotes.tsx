import { SPACING } from "@/src/constants/theme";
import { useTheme } from "@/src/context/ThemeContext";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SkeletonNotes() {
  const { theme } = useTheme();
  const opacity = useRef(new Animated.Value(0.3)).current;

  // Dynamic colors
  const skeletonColor =
    theme.mode === "dark" ? theme.colors.textSecondary : "#E0E0E0";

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
      ]),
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
          <SkeletonItem width={24} height={24} borderRadius={12} />
          <SkeletonItem width={120} height={20} />
          <View style={{ width: 24 }} />
        </View>

        {/* Editor Area Skeleton */}
        <View style={styles.editorPlaceholder}>
          <View style={styles.toolbarPlaceholder}>
            <View style={{ flexDirection: "row", gap: 12 }}>
              <SkeletonItem width={30} height={30} borderRadius={6} />
              <SkeletonItem width={30} height={30} borderRadius={6} />
              <SkeletonItem width={30} height={30} borderRadius={6} />
            </View>
            <SkeletonItem width={60} height={30} borderRadius={8} />
          </View>

          <View style={styles.contentPlaceholder}>
            <SkeletonItem
              width="90%"
              height={20}
              style={{ marginBottom: 16 }}
            />
            <SkeletonItem
              width="70%"
              height={20}
              style={{ marginBottom: 16 }}
            />
            <SkeletonItem
              width="85%"
              height={20}
              style={{ marginBottom: 16 }}
            />
            <SkeletonItem
              width="40%"
              height={20}
              style={{ marginBottom: 32 }}
            />

            <SkeletonItem
              width="95%"
              height={150}
              borderRadius={12}
              style={{ marginBottom: 32 }}
            />

            <SkeletonItem
              width="80%"
              height={20}
              style={{ marginBottom: 16 }}
            />
            <SkeletonItem
              width="60%"
              height={20}
              style={{ marginBottom: 16 }}
            />
          </View>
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
    paddingVertical: 12,
  },
  editorPlaceholder: {
    flex: 1,
    borderWidth: 1,
    borderColor: "transparent", // Will be visually part of background
  },
  toolbarPlaceholder: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    marginBottom: 20,
  },
  contentPlaceholder: {
    padding: 12,
  },
});
