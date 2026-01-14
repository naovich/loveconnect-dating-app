import { View, Pressable, type ViewProps, type PressableProps } from "react-native";
import { cn } from "@/lib/utils";

export interface CardProps extends ViewProps {
  pressable?: boolean;
  onPress?: () => void;
  className?: string;
  children: React.ReactNode;
}

export function Card({
  pressable = false,
  onPress,
  className,
  children,
  ...props
}: CardProps) {
  const cardContent = (
    <View
      className={cn(
        "bg-surface rounded-2xl p-4 border border-border",
        className
      )}
      {...props}
    >
      {children}
    </View>
  );

  if (pressable && onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          { opacity: pressed ? 0.7 : 1 },
        ]}
      >
        {cardContent}
      </Pressable>
    );
  }

  return cardContent;
}

export interface CardHeaderProps extends ViewProps {
  className?: string;
  children: React.ReactNode;
}

export function CardHeader({ className, children, ...props }: CardHeaderProps) {
  return (
    <View className={cn("mb-3", className)} {...props}>
      {children}
    </View>
  );
}

export interface CardContentProps extends ViewProps {
  className?: string;
  children: React.ReactNode;
}

export function CardContent({ className, children, ...props }: CardContentProps) {
  return (
    <View className={cn("", className)} {...props}>
      {children}
    </View>
  );
}

export interface CardFooterProps extends ViewProps {
  className?: string;
  children: React.ReactNode;
}

export function CardFooter({ className, children, ...props }: CardFooterProps) {
  return (
    <View className={cn("mt-3 flex-row gap-2", className)} {...props}>
      {children}
    </View>
  );
}
