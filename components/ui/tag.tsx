import { Pressable, Text, View, type PressableProps, Platform } from "react-native";
import * as Haptics from "expo-haptics";
import { cn } from "@/lib/utils";

export interface TagProps extends Omit<PressableProps, "style"> {
  selected?: boolean;
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  onPress?: () => void;
}

export function Tag({
  selected = false,
  size = "md",
  children,
  className,
  onPress,
  ...props
}: TagProps) {
  const handlePress = async () => {
    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress?.();
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 min-h-[28px]",
    md: "px-4 py-2 min-h-[36px]",
    lg: "px-5 py-2.5 min-h-[42px]",
  };

  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        { opacity: pressed ? 0.7 : 1 },
      ]}
      {...props}
    >
      <View
        className={cn(
          "rounded-full items-center justify-center border-2",
          selected
            ? "bg-primary border-primary"
            : "bg-transparent border-border",
          sizeClasses[size],
          className
        )}
      >
        {typeof children === "string" ? (
          <Text
            className={cn(
              "font-medium",
              selected ? "text-background" : "text-foreground",
              textSizeClasses[size]
            )}
          >
            {children}
          </Text>
        ) : (
          children
        )}
      </View>
    </Pressable>
  );
}
