import { View, Image, Text, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

export interface AvatarProps extends ViewProps {
  source?: { uri: string } | number;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  name?: string;
  badge?: boolean;
  badgeColor?: string;
  className?: string;
}

export function Avatar({
  source,
  size = "md",
  name,
  badge,
  badgeColor = "#10B981",
  className,
  ...props
}: AvatarProps) {
  const sizeClasses = {
    xs: "w-8 h-8",
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };

  const badgeSizeClasses = {
    xs: "w-2 h-2",
    sm: "w-2.5 h-2.5",
    md: "w-3 h-3",
    lg: "w-4 h-4",
    xl: "w-5 h-5",
  };

  const textSizeClasses = {
    xs: "text-xs",
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
    xl: "text-3xl",
  };

  const getInitials = (name: string) => {
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <View className={cn("relative", className)} {...props}>
      <View
        className={cn(
          "rounded-full overflow-hidden bg-surface items-center justify-center",
          sizeClasses[size]
        )}
      >
        {source ? (
          <Image
            source={source}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : name ? (
          <Text
            className={cn(
              "font-semibold text-primary",
              textSizeClasses[size]
            )}
          >
            {getInitials(name)}
          </Text>
        ) : (
          <View className="w-full h-full bg-surface" />
        )}
      </View>

      {badge && (
        <View
          className={cn(
            "absolute bottom-0 right-0 rounded-full border-2 border-background",
            badgeSizeClasses[size]
          )}
          style={{ backgroundColor: badgeColor }}
        />
      )}
    </View>
  );
}
