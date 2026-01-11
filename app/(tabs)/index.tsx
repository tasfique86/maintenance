import { useAuth } from "@/src/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ThemeToggle from "../../src/components/ThemeToggle";
import NotificationCard from "../../src/components/dashboard/NotificationCard";
import OverviewCard from "../../src/components/dashboard/OverviewCard";
import OverviewCard2 from "../../src/components/dashboard/OverviewCard2";
import { FONT_SIZES, SPACING } from "../../src/constants/theme";
import { useTheme } from "../../src/context/ThemeContext";

export default function Dashboard() {
  const { theme } = useTheme();
  const { signOut } = useAuth();

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Hide Default Header */}
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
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
              label="In Progress"
              value={34}
              percentage={70}
              color="#FFA726" // Orange for In Progress
              icon="hourglass"
            />
            <OverviewCard
              label="Pending"
              count={70}
              color="#FF5252" // Red for Pending
              icon="time"
            />
            <OverviewCard
              label="Done"
              count={86}
              color="#4CAF50" // Green for Done
              icon="checkmark-circle"
            />
          </ScrollView>

          {/* Notifications */}
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Notification
            </Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>view all</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.notificationsList}>
            <NotificationCard
              type="success"
              title="Title"
              time="10 min"
              message="New Comment on 'Website Redesign' card: 'Please review the latest changes.'"
            />
            <NotificationCard
              type="info"
              title="Title"
              time="10 min"
              message="New Comment on 'Website Redesign' card: 'Please review the latest changes.'"
            />
            <NotificationCard
              type="warning"
              title="Title"
              time="10 min"
              message="New Comment on 'Website Redesign' card: 'Please review the latest changes.'"
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.m,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.xl,
    marginTop: SPACING.s,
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
    marginBottom: SPACING.m,
  },
  statsContainer: {
    marginBottom: SPACING.xl,
    paddingVertical: SPACING.s,
    paddingLeft: SPACING.xs,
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
