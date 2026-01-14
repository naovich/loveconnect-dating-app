import { View, Text, ScrollView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { Button } from "@/components/ui/button";
import * as WebBrowser from "expo-web-browser";
import { useAuth } from "@/hooks/use-auth";

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const router = useRouter();
  const { refresh } = useAuth();

  const handleOAuthLogin = async () => {
    try {
      if (Platform.OS === "web") {
        // On web, redirect to OAuth endpoint on backend server
        window.location.href = "https://3000-inye7sa01ablw37g1jhkk-dc690f98.us2.manus.computer/api/auth/login";
      } else {
        // On native, open OAuth in browser
        const result = await WebBrowser.openAuthSessionAsync(
          `${process.env.EXPO_PUBLIC_API_URL}/api/auth/login`,
          `${process.env.EXPO_PUBLIC_APP_SCHEME}://oauth`
        );
        
        if (result.type === "success") {
          // Refresh auth state after successful login
          await refresh();
          router.replace("/onboarding" as any);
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
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 justify-center items-center px-6 py-12">
          {/* Logo */}
          <View className="items-center mb-12">
            <Text className="text-6xl mb-4">❤️</Text>
            <Text className="text-3xl font-bold text-foreground mb-2">LoveConnect</Text>
            <Text className="text-base text-muted text-center">
              Trouvez l'amour en un swipe
            </Text>
          </View>

          {/* OAuth Button */}
          <View className="w-full max-w-sm gap-4">
            <Button
              variant="primary"
              size="lg"
              onPress={handleOAuthLogin}
              className="w-full"
            >
              <Text className="text-white text-lg font-semibold">
                Se connecter avec Manus
              </Text>
            </Button>

            <Text className="text-sm text-muted text-center mt-4">
              En vous connectant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
