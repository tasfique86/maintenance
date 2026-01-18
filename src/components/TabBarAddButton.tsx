import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface TabBarAddButtonProps {
  focused: boolean;
}

const TabBarAddButton = ({ focused }: TabBarAddButtonProps) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.mode === "dark" ? "#ffffff" : "#000000",
          shadowColor: theme.mode === "dark" ? "#ffffff" : "#000000",
        },
      ]}
    >
      <Ionicons
        name="add"
        size={40}
        color={theme.mode === "dark" ? "#000000" : "#ffffff"}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    top: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  },
});

export default TabBarAddButton;
