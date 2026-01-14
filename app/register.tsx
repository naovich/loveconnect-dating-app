import { useState } from "react";
import { View, Text, ScrollView, Alert, Platform } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { router } from "expo-router";
import { trpc } from "@/lib/trpc";
import * as Haptics from "expo-haptics";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const registerMutation = trpc.auth.register.useMutation({
    onSuccess: () => {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      Alert.alert(
        "Inscription réussie !",
        "Votre compte a été créé. Vous pouvez maintenant vous connecter.",
        [
          {
            text: "Se connecter",
            onPress: () => router.replace("/login"),
          },
        ]
      );
    },
    onError: (error) => {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      Alert.alert("Erreur", error.message);
    },
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "Le nom est requis";
    }

    if (!email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Email invalide";
    }

    if (!password) {
      newErrors.password = "Le mot de passe est requis";
    } else if (password.length < 6) {
      newErrors.password = "Le mot de passe doit contenir au moins 6 caractères";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Veuillez confirmer le mot de passe";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    registerMutation.mutate({
      name,
      email: email.toLowerCase().trim(),
      password,
    });
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 justify-center px-6 py-12">
          {/* Header */}
          <View className="mb-8">
            <Text className="text-4xl mb-2 text-center">❤️</Text>
            <Text className="text-3xl font-bold text-foreground text-center mb-2">
              Créer un compte
            </Text>
            <Text className="text-base text-muted text-center">
              Rejoignez LoveConnect et trouvez l'amour
            </Text>
          </View>

          {/* Form */}
          <View className="w-full max-w-sm self-center gap-4">
            <Input
              label="Nom"
              placeholder="Votre nom"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (errors.name) setErrors({ ...errors, name: "" });
              }}
              error={errors.name}
              autoCapitalize="words"
              returnKeyType="next"
            />

            <Input
              label="Email"
              placeholder="votre@email.com"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              returnKeyType="next"
            />

            <Input
              label="Mot de passe"
              placeholder="Minimum 6 caractères"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors({ ...errors, password: "" });
              }}
              error={errors.password}
              type="password"
              autoCapitalize="none"
              autoComplete="password-new"
              returnKeyType="next"
            />

            <Input
              label="Confirmer le mot de passe"
              placeholder="Retapez votre mot de passe"
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                if (errors.confirmPassword)
                  setErrors({ ...errors, confirmPassword: "" });
              }}
              error={errors.confirmPassword}
              type="password"
              autoCapitalize="none"
              autoComplete="password-new"
              returnKeyType="done"
              onSubmitEditing={handleRegister}
            />

            <Button
              variant="primary"
              size="lg"
              onPress={handleRegister}
              loading={registerMutation.isPending}
              disabled={registerMutation.isPending}
              className="mt-4"
            >
              {registerMutation.isPending ? "Inscription..." : "S'inscrire"}
            </Button>

            <View className="flex-row items-center justify-center gap-2 mt-4">
              <Text className="text-sm text-muted">Déjà un compte ?</Text>
              <Button
                variant="ghost"
                size="sm"
                onPress={() => router.push("/login")}
                disabled={registerMutation.isPending}
              >
                Se connecter
              </Button>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
