import { forwardRef, useState } from "react";
import { TextInput, View, Text, Pressable, type TextInputProps } from "react-native";
import { IconSymbol } from "./icon-symbol";
import { cn } from "@/lib/utils";
import { useColors } from "@/hooks/use-colors";

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  inputClassName?: string;
  type?: "text" | "email" | "password" | "number";
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      containerClassName,
      inputClassName,
      type = "text",
      secureTextEntry,
      ...props
    },
    ref
  ) => {
    const colors = useColors();
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password" || secureTextEntry;

    const keyboardType =
      type === "email"
        ? "email-address"
        : type === "number"
        ? "numeric"
        : "default";

    return (
      <View className={cn("gap-2", containerClassName)}>
        {label && (
          <Text className="text-sm font-medium text-foreground">{label}</Text>
        )}
        
        <View
          className={cn(
            "flex-row items-center bg-surface border border-border rounded-2xl px-4 py-3 min-h-[52px]",
            error && "border-error",
            inputClassName
          )}
        >
          {leftIcon && <View className="mr-2">{leftIcon}</View>}
          
          <TextInput
            ref={ref}
            className="flex-1 text-base text-foreground"
            placeholderTextColor={colors.muted}
            secureTextEntry={isPassword && !showPassword}
            keyboardType={keyboardType}
            autoCapitalize={type === "email" ? "none" : "sentences"}
            autoCorrect={type !== "email"}
            {...props}
          />
          
          {isPassword && (
            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              className="ml-2"
            >
              <Text className="text-muted text-lg">
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </Text>
            </Pressable>
          )}
          
          {rightIcon && !isPassword && <View className="ml-2">{rightIcon}</View>}
        </View>
        
        {error && (
          <Text className="text-sm text-error">{error}</Text>
        )}
      </View>
    );
  }
);

Input.displayName = "Input";
