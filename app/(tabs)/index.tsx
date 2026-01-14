import { useState, useEffect } from "react";
import { View, Text, Image, ScrollView, Dimensions, Pressable, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";
import { router } from "expo-router";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const CARD_HEIGHT = SCREEN_HEIGHT * 0.7;

export default function DiscoveryScreen() {
  const { user, isAuthenticated } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  const { data: profiles, isLoading, refetch } = trpc.discovery.getProfiles.useQuery(
    { limit: 10 },
    { enabled: isAuthenticated }
  );

  const swipeMutation = trpc.swipes.create.useMutation({
    onSuccess: (data) => {
      if (data.match) {
        // Show match modal
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        // TODO: Show match modal
      }
      setCurrentIndex((prev) => prev + 1);
    },
  });

  useEffect(() => {
    if (currentIndex >= (profiles?.length || 0) - 2) {
      refetch();
    }
  }, [currentIndex, profiles?.length, refetch]);

  if (!isAuthenticated) {
    return (
      <ScreenContainer className="items-center justify-center p-6">
        <Text className="text-2xl font-bold text-foreground mb-4">
          Bienvenue !
        </Text>
        <Text className="text-base text-muted text-center mb-6">
          Connectez-vous pour découvrir des profils
        </Text>
        <Button onPress={() => router.push("/login" as any)}>
          Se connecter
        </Button>
      </ScreenContainer>
    );
  }

  if (isLoading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator size="large" color="#FF4458" />
      </ScreenContainer>
    );
  }

  if (!profiles || profiles.length === 0 || currentIndex >= profiles.length) {
    return (
      <ScreenContainer className="items-center justify-center p-6">
        <Text className="text-2xl font-bold text-foreground mb-4">
          Plus de profils
        </Text>
        <Text className="text-base text-muted text-center mb-6">
          Revenez plus tard pour découvrir de nouveaux profils
        </Text>
        <Button onPress={() => refetch()}>
          Rafraîchir
        </Button>
      </ScreenContainer>
    );
  }

  const currentProfile = profiles[currentIndex];

  const handleSwipe = (action: "like" | "nope" | "superlike") => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    swipeMutation.mutate({
      toUserId: currentProfile.userId,
      action,
    });
  };

  const calculateAge = (birthDate: Date) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1 items-center justify-center p-4">
        {/* Profile Card */}
        <View
          className="rounded-3xl overflow-hidden bg-surface"
          style={{ width: SCREEN_WIDTH - 32, height: CARD_HEIGHT }}
        >
          {currentProfile.photos && currentProfile.photos.length > 0 ? (
            <Image
              source={{ uri: currentProfile.photos[0].url }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full h-full bg-surface items-center justify-center">
              <Text className="text-6xl">👤</Text>
            </View>
          )}

          {/* Gradient Overlay */}
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.8)"]}
            className="absolute bottom-0 left-0 right-0 p-6"
            style={{ height: 200 }}
          >
            <View className="flex-row items-end justify-between">
              <View className="flex-1">
                <Text className="text-3xl font-bold text-white mb-1">
                  {currentProfile.displayName}, {calculateAge(currentProfile.birthDate)}
                </Text>
                {currentProfile.city && (
                  <Text className="text-base text-white/80">
                    📍 {currentProfile.city}
                  </Text>
                )}
              </View>

              <Pressable
                onPress={() => setShowDetails(!showDetails)}
                className="w-12 h-12 rounded-full bg-white/20 items-center justify-center"
              >
                <Text className="text-white text-xl">ℹ️</Text>
              </Pressable>
            </View>
          </LinearGradient>
        </View>

        {/* Details Section */}
        {showDetails && (
          <ScrollView
            className="absolute bottom-32 left-4 right-4 bg-surface rounded-3xl p-6"
            style={{ maxHeight: CARD_HEIGHT * 0.6 }}
          >
            {currentProfile.bio && (
              <View className="mb-4">
                <Text className="text-lg font-semibold text-foreground mb-2">
                  À propos
                </Text>
                <Text className="text-base text-muted">
                  {currentProfile.bio}
                </Text>
              </View>
            )}

            {currentProfile.interests && currentProfile.interests.length > 0 && (
              <View>
                <Text className="text-lg font-semibold text-foreground mb-2">
                  Intérêts
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  {currentProfile.interests.map((interest) => (
                    <Tag key={interest.id} selected>
                      {interest.name}
                    </Tag>
                  ))}
                </View>
              </View>
            )}
          </ScrollView>
        )}

        {/* Action Buttons */}
        <View className="flex-row items-center justify-center gap-6 mt-6">
          <Button
            variant="icon"
            onPress={() => handleSwipe("nope")}
            className="w-16 h-16 bg-white border-2 border-error rounded-full items-center justify-center"
          >
            <Text className="text-3xl">✕</Text>
          </Button>

          <Button
            variant="icon"
            onPress={() => handleSwipe("superlike")}
            className="w-14 h-14 bg-white border-2 border-[#0EA5E9] rounded-full items-center justify-center"
          >
            <Text className="text-2xl">⭐</Text>
          </Button>

          <Button
            variant="icon"
            onPress={() => handleSwipe("like")}
            className="w-16 h-16 bg-primary rounded-full items-center justify-center"
          >
            <Text className="text-3xl">❤️</Text>
          </Button>
        </View>
      </View>
    </ScreenContainer>
  );
}
