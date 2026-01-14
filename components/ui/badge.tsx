import { View, Text, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

export interface BadgeProps extends ViewProps {
  variant?: "default" | "success" | "warning" | "error" | "primary";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "default",
  size = "md",
  children,
  className,
  ...props
}: BadgeProps) {
  const variantClasses = {
    default: "bg-surface",
    success: "bg-success",
    warning: "bg-warning",
    error: "bg-error",
    primary: "bg-primary",
  };

  const textVariantClasses = {
    default: "text-foreground",
    success: "text-background",
    warning: "text-background",
    error: "text-background",
    primary: "text-background",
  };

  const sizeClasses = {
    sm: "px-2 py-0.5 min-h-[20px]",
    md: "px-3 py-1 min-h-[24px]",
    lg: "px-4 py-1.5 min-h-[28px]",
  };

  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  return (
    <View
      className={cn(
        "rounded-full items-center justify-center",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {typeof children === "string" ? (
        <Text
          className={cn(
            "font-semibold",
            textVariantClasses[variant],
            textSizeClasses[size]
          )}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}
