import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import SplashScreen from "../src/components/SplashScreen";
import { AuthProvider, useAuth } from "../src/context/AuthContext";
import { ThemeProvider, useTheme } from "../src/context/ThemeContext";

function InitialLayout() {
  const { isSignedIn, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const { theme } = useTheme(); // Use theme hook

  const [isSplashVisible, setIsSplashVisible] = useState(true);

  useEffect(() => {
    // Artificial delay to show splash screen (e.g. 2 seconds)
    const timer = setTimeout(() => {
      setIsSplashVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading || isSplashVisible) return;

    const inAuthGroup = segments[0] === "(public)";

    if (isSignedIn && inAuthGroup) {
      router.replace("/(tabs)");
    } else if (!isSignedIn && !inAuthGroup) {
      router.replace("/(public)/login");
    }
  }, [isSignedIn, segments, isLoading, isSplashVisible, router]);

  // Check if we are about to redirect to avoid flashing the protected screen
  const inAuthGroup = segments[0] === "(public)";
  const shouldRedirect = !isSignedIn && !inAuthGroup;

  if (isLoading || isSplashVisible || shouldRedirect) {
    return <SplashScreen />;
  }

  return (
    <>
      <StatusBar style={theme.mode === "dark" ? "light" : "dark"} />
      <StatusBar style={theme.mode === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(public)/login" options={{ headerShown: false }} />
        <Stack.Screen
          name="todo/[id]"
          options={{
            presentation: "modal",
            animation: "slide_from_bottom",
            headerShown: false,
            gestureEnabled: true,
            gestureDirection: "vertical",
          }}
        />
        <Stack.Screen
          name="createTaskModal"
          options={{
            presentation: "modal",
            animation: "slide_from_bottom",
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <InitialLayout />
      </AuthProvider>
    </ThemeProvider>
  );
}
