import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useTheme } from "../context/ThemeContext";

const SWITCH_WIDTH = 60;
const SWITCH_HEIGHT = 32;
const KNOB_SIZE = 26;
const PADDING = 3;

export default function ThemeToggle() {
  const { mode, toggleTheme } = useTheme();

  // 0 = light, 1 = dark
  const progress = useSharedValue(mode === "dark" ? 1 : 0);

  useEffect(() => {
    progress.value = withSpring(mode === "dark" ? 1 : 0, {
      mass: 1,
      damping: 15,
      stiffness: 120,
    });
  }, [mode]);

  const animatedContainerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      ["#E5E5EA", "#3A3A3C"], // Light gray to Dark gray
    );

    return {
      backgroundColor,
    };
  });

  const animatedKnobStyle = useAnimatedStyle(() => {
    const translateX =
      (SWITCH_WIDTH - KNOB_SIZE - PADDING * 2) * progress.value;

    return {
      transform: [{ translateX }],
    };
  });

  const iconStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${progress.value * 360}deg` }],
    };
  });

  return (
    <TouchableOpacity onPress={toggleTheme} activeOpacity={0.8}>
      <Animated.View style={[styles.container, animatedContainerStyle]}>
        {/* Sun Icon (Left) */}
        <View style={[styles.iconContainer, { left: 4 }]}>
          <Ionicons
            name="sunny"
            size={16}
            color="#FDB813"
            style={{ opacity: mode === "light" ? 1 : 0.5 }}
          />
        </View>

        {/* Moon Icon (Right) */}
        <View style={[styles.iconContainer, { right: 4 }]}>
          <Ionicons
            name="moon"
            size={14}
            color="#F5F3CE"
            style={{ opacity: mode === "dark" ? 1 : 0.5 }}
          />
        </View>

        {/* Knob */}
        <Animated.View style={[styles.knob, animatedKnobStyle]}>
          <Animated.View style={iconStyle}>
            <Ionicons
              name={mode === "light" ? "sunny" : "moon"}
              size={16}
              color={mode === "light" ? "#FDB813" : "#030244ff"}
            />
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SWITCH_WIDTH,
    height: SWITCH_HEIGHT,
    borderRadius: SWITCH_HEIGHT / 2,
    flexDirection: "row",
    alignItems: "center",
    padding: PADDING,
    position: "relative",
  },
  knob: {
    width: KNOB_SIZE,
    height: KNOB_SIZE,
    borderRadius: KNOB_SIZE / 2,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2.5,
    elevation: 4,
    zIndex: 10,
  },
  iconContainer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    justifyContent: "center",
    zIndex: 1,
  },
});
