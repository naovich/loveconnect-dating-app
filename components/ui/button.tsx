import { forwardRef } from "react";
import { Text, View, Pressable, type PressableProps, ActivityIndicator, StyleSheet, Platform } from "react-native";
import * as Haptics from "expo-haptics";
import { cn } from "@/lib/utils";

export interface ButtonProps extends Omit<PressableProps, "style"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "icon";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export const Button = forwardRef<any, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      children,
      className,
      onPress,
      ...props
    },
    ref
  ) => {
    const handlePress = async (event: any) => {
      if (loading || disabled) return;
      
      // Haptic feedback on press (only on native)
      if (Platform.OS !== "web") {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      
      onPress?.(event);
    };

    const sizeClasses = {
      sm: "px-4 py-2 min-h-[36px]",
      md: "px-6 py-3 min-h-[48px]",
      lg: "px-8 py-4 min-h-[56px]",
    };

    const variantClasses = {
      primary: "bg-primary",
      secondary: "bg-surface",
      outline: "bg-transparent border-2 border-primary",
      ghost: "bg-transparent",
      icon: "bg-transparent p-2 min-h-[40px] w-[40px]",
    };

    const textSizeClasses = {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
    };

    const textVariantClasses = {
      primary: "text-background",
      secondary: "text-foreground",
      outline: "text-primary",
      ghost: "text-foreground",
      icon: "text-foreground",
    };

    const disabledClasses = disabled || loading ? "opacity-50" : "";

    return (
      <Pressable
        ref={ref}
        onPress={handlePress}
        disabled={disabled || loading}
        style={({ pressed }) => [
          pressed && !disabled && !loading && styles.pressed,
        ]}
        {...props}
      >
        {({ pressed }) => (
          <View
            className={cn(
              "flex-row items-center justify-center rounded-full",
              variant !== "icon" && sizeClasses[size],
              variant === "icon" && "p-2 min-h-[40px] w-[40px]",
              variantClasses[variant],
              disabledClasses,
              pressed && !disabled && !loading && "opacity-90",
              className
            )}
          >
            {loading ? (
              <ActivityIndicator
                size="small"
                color={
                  variant === "primary"
                    ? "#FFFFFF"
                    : variant === "outline"
                    ? "#FF4458"
                    : "#1A1A1A"
                }
              />
            ) : (
              <>
                {typeof children === "string" ? (
                  <Text
                    className={cn(
                      "font-semibold text-center",
                      textSizeClasses[size],
                      textVariantClasses[variant]
                    )}
                  >
                    {children}
                  </Text>
                ) : (
                  children
                )}
              </>
            )}
          </View>
        )}
      </Pressable>
    );
  }
);

Button.displayName = "Button";

const styles = StyleSheet.create({
  pressed: {
    transform: [{ scale: 0.97 }],
  },
});
