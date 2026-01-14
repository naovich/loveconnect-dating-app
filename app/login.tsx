import { View, Text, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { router } from "expo-router";
import { useEffect } from "react";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";
import * as WebBrowser from "expo-web-browser";

export default function LoginScreen() {
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated]);

  const handleLogin = async () => {
    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    try {
      // On web, redirect to OAuth endpoint
      if (Platform.OS === "web") {
        window.location.href = "/api/auth/login";
      } else {
        // On native, open OAuth in browser
        const result = await WebBrowser.openAuthSessionAsync(
          `${process.env.EXPO_PUBLIC_API_URL}/api/auth/login`,
          `${process.env.EXPO_PUBLIC_SCHEME}://oauth/callback`
        );
        
        if (result.type === "success") {
          router.replace("/(tabs)");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 justify-center items-center px-6 py-12">
          {/* Logo */}
          <View className="mb-12">
            <Text className="text-6xl mb-4 text-center">❤️</Text>
            <Text className="text-3xl font-bold text-foreground text-center">
              LoveConnect
            </Text>
            <Text className="text-base text-muted text-center mt-2">
              Trouvez votre âme sœur
            </Text>
          </View>

          {/* Description */}
          <View className="mb-8 w-full max-w-sm">
            <Text className="text-lg text-foreground text-center mb-4">
              Bienvenue !
            </Text>
            <Text className="text-sm text-muted text-center leading-relaxed">
              Connectez-vous pour découvrir des profils qui vous correspondent, 
              matcher avec des personnes incroyables et commencer à discuter.
            </Text>
          </View>

          {/* Features */}
          <View className="w-full max-w-sm mb-12 gap-4">
            <View className="flex-row items-center gap-3">
              <Text className="text-2xl">🔥</Text>
              <Text className="text-sm text-foreground flex-1">
                Découvrez des profils compatibles
              </Text>
            </View>
            <View className="flex-row items-center gap-3">
              <Text className="text-2xl">💬</Text>
              <Text className="text-sm text-foreground flex-1">
                Chattez avec vos matches
              </Text>
            </View>
            <View className="flex-row items-center gap-3">
              <Text className="text-2xl">⭐</Text>
              <Text className="text-sm text-foreground flex-1">
                Trouvez l'amour en toute sécurité
              </Text>
            </View>
          </View>

          {/* Login Button */}
          <View className="w-full max-w-sm gap-4">
            <Button
              variant="primary"
              size="lg"
              onPress={handleLogin}
              loading={loading}
              disabled={loading}
            >
              {loading ? "Connexion..." : "Se connecter"}
            </Button>

            <Text className="text-xs text-muted text-center leading-relaxed">
              En vous connectant, vous acceptez nos conditions d'utilisation 
              et notre politique de confidentialité.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
