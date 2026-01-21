import { Tabs, useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";
import TabBarAddButton from "../../src/components/TabBarAddButton";
import TabBarIcon from "../../src/components/TabBarIcon";
import { SPACING } from "../../src/constants/theme";
import { useAuth } from "../../src/context/AuthContext";
import { useTheme } from "../../src/context/ThemeContext";

export default function AppLayout() {
  const { signOut } = useAuth();
  const { theme } = useTheme();
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: theme.colors.tabBackground,

          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,

          marginHorizontal: 20,
          height: 80,
          position: "absolute",
          bottom: 50,

          // Shadow (iOS)
          shadowColor: theme.mode === "dark" ? "#000000" : "#1a1a1a",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: theme.mode === "dark" ? 0.6 : 0.1,
          shadowRadius: 16,

          // Android
          elevation: theme.mode === "dark" ? 20 : 6,

          // Subtle border (dark mode only)
          borderWidth: theme.mode === "dark" ? 1 : 0,
          borderColor:
            theme.mode === "dark" ? "rgba(255,255,255,0.5)" : "transparent",
        },
      }}
    >
      <Tabs.Screen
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
          tabBarIcon: ({ focused }) => (
            <TabBarIcon iconName="home" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="todo"
        options={{
          title: "Todo",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon iconName="list" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon iconName="person" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="addTask"
        listeners={() => ({
          tabPress: (e) => {
            e.preventDefault();
            router.push("/createTaskModal");
          },
        })}
        options={{
          title: "",
          tabBarIcon: ({ focused }) => <TabBarAddButton focused={focused} />,
          tabBarLabel: () => null,
        }}
      />
    </Tabs>
  );
}
