import { useAuth } from "@/src/context/AuthContext";
import api from "@/src/services/api";
import { Ionicons } from "@expo/vector-icons";
import { Stack, Tabs } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import NotificationCard from "../../src/components/dashboard/NotificationCard";
import OverviewCard2 from "../../src/components/dashboard/OverviewCard2";
import SkeletonDashboard from "../../src/components/dashboard/SkeletonDashboard";
import TabBarIcon from "../../src/components/TabBarIcon";
import ThemeToggle from "../../src/components/ThemeToggle";
import { FONT_SIZES, SPACING } from "../../src/constants/theme";
import { useTheme } from "../../src/context/ThemeContext";

type NotificationType = "success" | "info" | "warning";

interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  time: string;
  message: string;
}

export default function Dashboard() {
  const { theme } = useTheme();
  const { signOut } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{
    stats: { done: number; inProgress: number; pending: number };
    notifications: NotificationItem[];
  } | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get("/dashboard");
      setData(response.data);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <SkeletonDashboard />;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Hide Default Header */}
      <Stack.Screen options={{ headerShown: false }} />
      <Tabs.Screen
        options={{
          title: "Dashboard",
          headerShown: false, // Ensure header is hidden as per original layout
          tabBarIcon: ({ focused }) => (
            <TabBarIcon iconName="home" focused={focused} />
          ),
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

      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.mainContent}>
          {/* Custom Header */}
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
              DashBoard
            </Text>
            <View style={styles.headerActions}>
              <View style={{ marginRight: 12 }}>
                <ThemeToggle />
              </View>
              {/* Notification Button */}
              <TouchableOpacity
                style={[
                  styles.iconButton,
                  {
                    backgroundColor: theme.colors.cardBackground,
                    marginRight: 12,
                    borderColor:
                      theme.mode === "dark" ? theme.colors.border : "#fff",
                    borderWidth: 1,
                  },
                ]}
              >
                <Ionicons
                  name="notifications"
                  size={24}
                  color={theme.colors.text}
                />
              </TouchableOpacity>

              {/* Logout Button */}
              <TouchableOpacity
                onPress={signOut}
                style={[
                  styles.iconButton,
                  { backgroundColor: theme.colors.cardBackground },
                ]}
              >
                <Ionicons
                  name="log-out-outline"
                  size={24}
                  color={theme.colors.error || "#FF5252"}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Project Overview */}
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Project Overview
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.statsScrollContent}
            style={styles.statsContainer}
          >
            <OverviewCard2
              label="Done"
              value={data?.stats.done || 0}
              percentage={data?.stats.done || 0}
              color="#4CAF50" // Green for Done
              icon="checkmark-circle"
            />
            <OverviewCard2
              label="In Progress"
              value={data?.stats.inProgress || 0}
              percentage={70}
              color="#FFA726" // Orange for In Progress
              icon="hourglass"
            />
            <OverviewCard2
              label="Pending"
              value={data?.stats.pending || 0}
              percentage={70}
              color="#FF5252" // Red for Pending
              icon="time"
            />
          </ScrollView>

          {/* Notifications */}
          <View style={styles.sectionHeader}>
            <Text
              style={[
                styles.sectionTitle,
                { color: theme.colors.text, marginBottom: 0 },
              ]}
            >
              Notification
            </Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>view all</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={data?.notifications || []}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 80 }}
            renderItem={({ item }) => (
              <View style={{ marginBottom: SPACING.s }}>
                <NotificationCard
                  type={item.type}
                  title={item.title}
                  time={item.time}
                  message={item.message}
                />
              </View>
            )}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainContent: {
    flex: 1,
    padding: SPACING.m,
    paddingBottom: 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: "bold",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    padding: 8,
    borderRadius: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.l,
    fontWeight: "600",
  },
  statsContainer: {
    marginBottom: SPACING.xl,
    paddingVertical: SPACING.s,
    paddingLeft: SPACING.xs,
    height: 220,
  },
  statsScrollContent: {
    paddingRight: SPACING.m,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.s,
  },
  viewAllText: {
    color: "#2196F3",
    fontWeight: "600",
    fontSize: FONT_SIZES.s,
  },
  notificationsList: {
    gap: SPACING.s,
  },
});
