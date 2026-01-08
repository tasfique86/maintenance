import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { FONT_SIZES, SPACING } from "../constants/theme";
import { useTheme } from "../context/ThemeContext";

export default function SplashScreen() {
  const { theme, mode } = useTheme();

  return (
    <Animated.View
      entering={FadeIn.duration(500)} // Smooth fade in
      exiting={FadeOut.duration(500)} // Smooth fade out
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.iconContainer}>
        <Image
          source={require("../../assets/images/Syncross-logo-red.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        Maintenance App
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
        Industrial Solutions
      </Text>

      <View style={styles.loader}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    marginBottom: SPACING.l,
  },
  logo: {
    width: 150,
    height: 150,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: "bold",
    marginBottom: SPACING.s,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: FONT_SIZES.m,
    letterSpacing: 4,
    marginBottom: SPACING.xxl,
  },
  loader: {
    position: "absolute",
    bottom: SPACING.xxl * 2,
  },
});
