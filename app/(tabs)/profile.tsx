import { View, Text, ScrollView, Pressable, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

export default function ProfileScreen() {
  const { user, isAuthenticated, logout } = useAuth();

  const { data: profile, isLoading } = trpc.profile.get.useQuery(
    undefined,
    { enabled: true } // Demo mode: always enabled
  );

  const { data: photos } = trpc.photos.list.useQuery(
    undefined,
    { enabled: true } // Demo mode: always enabled
  );

  const { data: interests } = trpc.interests.userInterests.useQuery(
    undefined,
    { enabled: true } // Demo mode: always enabled
  );

  const handleLogout = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await logout();
    router.replace("/login" as any);
  };

  // Demo mode: show demo message if not authenticated
  if (!isAuthenticated) {
    return (
      <ScreenContainer className="items-center justify-center p-6">
        <Text className="text-6xl mb-4">👤</Text>
        <Text className="text-2xl font-bold text-foreground mb-2">
          Mode Démonstration
        </Text>
        <Text className="text-base text-muted text-center mb-6">
          Connectez-vous pour créer votre propre profil et accéder à toutes les fonctionnalités
        </Text>
        <Button variant="primary" onPress={() => router.push("/" as any)}>
          Retour à l'accueil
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

  if (!profile) {
    return (
      <ScreenContainer className="items-center justify-center p-6">
        <Text className="text-2xl font-bold text-foreground mb-4">
          Créez votre profil
        </Text>
        <Text className="text-base text-muted text-center mb-6">
          Complétez votre profil pour commencer à utiliser l'application
        </Text>
        <Button onPress={() => router.push("/onboarding/profile" as any)}>
          Créer mon profil
        </Button>
      </ScreenContainer>
    );
  }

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
    <ScreenContainer>
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="p-6 pb-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-3xl font-bold text-foreground">Profil</Text>
            <Pressable
              onPress={() => router.push("/settings" as any)}
              style={({ pressed }) => [
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text className="text-2xl">⚙️</Text>
            </Pressable>
          </View>
        </View>

        {/* Profile Info */}
        <View className="items-center px-6 mb-6">
          <Avatar
            source={
              photos && photos[0]?.url
                ? { uri: photos[0].url }
                : undefined
            }
            name={profile.displayName}
            size="xl"
            className="mb-4"
          />
          
          <Text className="text-2xl font-bold text-foreground mb-1">
            {profile.displayName}, {calculateAge(profile.birthDate)}
          </Text>
          
          {profile.city && (
            <Text className="text-base text-muted mb-4">
              📍 {profile.city}
            </Text>
          )}

          <Button
            variant="outline"
            onPress={() => router.push("/edit-profile" as any)}
          >
            Modifier le profil
          </Button>
        </View>

        {/* Bio */}
        {profile.bio && (
          <View className="px-6 mb-6">
            <Text className="text-lg font-semibold text-foreground mb-2">
              À propos de moi
            </Text>
            <View className="bg-surface rounded-2xl p-4">
              <Text className="text-base text-foreground">
                {profile.bio}
              </Text>
            </View>
          </View>
        )}

        {/* Photos */}
        {photos && photos.length > 0 && (
          <View className="px-6 mb-6">
            <Text className="text-lg font-semibold text-foreground mb-2">
              Mes photos ({photos.length}/6)
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12 }}
            >
              {photos.map((photo) => (
                <View
                  key={photo.id}
                  className="w-24 h-24 rounded-2xl bg-surface overflow-hidden"
                >
                  <Avatar
                    source={{ uri: photo.url }}
                    size="xl"
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Interests */}
        {interests && interests.length > 0 && (
          <View className="px-6 mb-6">
            <Text className="text-lg font-semibold text-foreground mb-2">
              Mes intérêts
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {interests.map((interest) => (
                <Tag key={interest.id} selected>
                  {interest.name}
                </Tag>
              ))}
            </View>
          </View>
        )}

        {/* Preferences */}
        <View className="px-6 mb-6">
          <Text className="text-lg font-semibold text-foreground mb-2">
            Préférences de recherche
          </Text>
          <View className="bg-surface rounded-2xl p-4 gap-3">
            <View className="flex-row justify-between">
              <Text className="text-base text-muted">Je recherche</Text>
              <Text className="text-base text-foreground font-medium">
                {profile.lookingFor === "male"
                  ? "Hommes"
                  : profile.lookingFor === "female"
                  ? "Femmes"
                  : "Tout le monde"}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-base text-muted">Tranche d'âge</Text>
              <Text className="text-base text-foreground font-medium">
                {profile.minAge} - {profile.maxAge} ans
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-base text-muted">Distance max</Text>
              <Text className="text-base text-foreground font-medium">
                {profile.maxDistance} km
              </Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View className="px-6 pb-8 gap-3">
          <Button
            variant="outline"
            onPress={() => router.push("/settings/discovery" as any)}
          >
            Paramètres de découverte
          </Button>
          
          <Button
            variant="ghost"
            onPress={handleLogout}
            className="border border-error"
          >
            <Text className="text-error font-semibold">
              Se déconnecter
            </Text>
          </Button>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
