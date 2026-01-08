import { Stack } from "expo-router";
import { Text, TouchableOpacity } from "react-native";
import { SPACING } from "../../src/constants/theme";
import { useAuth } from "../../src/context/AuthContext";
import { useTheme } from "../../src/context/ThemeContext";

export default function AppLayout() {
  const { signOut } = useAuth();
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.text,
        headerShadowVisible: false, // Optional: remove shadow for cleaner look
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Dashboard",
          headerRight: () => (
            <TouchableOpacity
              onPress={signOut}
              style={{ marginRight: SPACING.s }}
            >
              <Text style={{ color: theme.colors.primary }}>Logout</Text>
            </TouchableOpacity>
          ),
        }}
      />
    </Stack>
  );
}
