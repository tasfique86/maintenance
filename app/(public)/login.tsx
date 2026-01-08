import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { FONT_SIZES, SPACING } from "../../src/constants/theme";
import { useAuth } from "../../src/context/AuthContext";
import { useTheme } from "../../src/context/ThemeContext";

import { SafeAreaView } from "react-native-safe-area-context";
import ThemeToggle from "../../src/components/ThemeToggle";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const { theme, mode } = useTheme(); // Access theme
  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please enter both username and password");
      return;
    }

    setLoading(true);
    try {
      await signIn(username, password);
      // Router redirection is handled in the root layout based on auth state
    } catch (error: any) {
      Alert.alert(
        "Login Failed",
        error.message || "An error occurred during login"
      );
    } finally {
      setLoading(false);
    }
  };

  const bgColors =
    mode === "dark"
      ? ([theme.colors.industrialBackground, theme.colors.background] as const)
      : ([theme.colors.background, theme.colors.surface] as const);

  return (
    <LinearGradient colors={bgColors} style={styles.container}>
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.topBar}>
          <ThemeToggle />
        </View>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.keyboardView}
          >
            <View
              style={[
                styles.formContainer,
                {
                  backgroundColor: theme.colors.cardBackground,
                  borderColor: theme.colors.inputBorder,
                },
              ]}
            >
              <View style={styles.headerContainer}>
                <Text style={[styles.title, { color: theme.colors.text }]}>
                  Welcome Back
                </Text>
                <Text
                  style={[
                    styles.subtitle,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  Sign in to manage maintenance tasks
                </Text>
              </View>

              <View style={styles.inputContainer}>
                <Text
                  style={[styles.label, { color: theme.colors.textSecondary }]}
                >
                  Username or Email
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.inputBackground,
                      color: theme.colors.text,
                      borderColor: theme.colors.inputBorder,
                    },
                  ]}
                  placeholder="Enter your username or email"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text
                  style={[styles.label, { color: theme.colors.textSecondary }]}
                >
                  Password
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.inputBackground,
                      color: theme.colors.text,
                      borderColor: theme.colors.inputBorder,
                    },
                  ]}
                  placeholder="Enter your password"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>

              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: theme.colors.primary },
                ]}
                onPress={handleLogin}
                disabled={loading}
                activeOpacity={0.8}
              >
                {loading ? (
                  <ActivityIndicator color={theme.colors.background} />
                ) : (
                  <Text style={[styles.buttonText, { color: "#FFFFFF" }]}>
                    Sign In
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    paddingHorizontal: SPACING.l,
    paddingTop: SPACING.s,
    alignItems: "flex-end",
  },
  keyboardView: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: SPACING.l,
  },
  formContainer: {
    // Background color set dynamically
    borderRadius: 20,
    padding: SPACING.xl,
    borderWidth: 1,
    // Border color set dynamically
  },
  headerContainer: {
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: "bold",
    marginBottom: SPACING.s,
  },
  subtitle: {
    fontSize: FONT_SIZES.s,
  },
  inputContainer: {
    marginBottom: SPACING.m,
  },
  label: {
    fontSize: FONT_SIZES.xs,
    marginBottom: SPACING.xs,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  input: {
    // Colors set dynamically
    borderRadius: 12,
    padding: SPACING.m,
    fontSize: FONT_SIZES.m,
    borderWidth: 1,
  },
  button: {
    borderRadius: 12,
    padding: SPACING.m,
    alignItems: "center",
    marginTop: SPACING.m,
  },
  buttonText: {
    fontSize: FONT_SIZES.m,
    fontWeight: "600",
  },
});
