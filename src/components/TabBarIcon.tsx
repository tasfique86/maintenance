import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface TabBarIconProps {
  focused: boolean;
  iconName: any;
  title?: string;
}

const TabBarIcon = ({ focused, iconName, title = "" }: TabBarIconProps) => {
  const { theme } = useTheme();
  return (
    <View className="flex min-w-20 items-center justify-center min-h-full gap-1 mt-14">
      <Ionicons
        name={iconName}
        size={24}
        resizeMode="contain"
        color={focused ? theme.colors.accent : theme.colors.textSecondary}
      />
      <Text
        className="text-xs font-bold"
        style={{
          color: focused ? theme.colors.accent : theme.colors.textSecondary,
        }}
      >
        {title}
      </Text>
    </View>
  );
};

export default TabBarIcon;
