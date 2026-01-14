import { useState } from "react";
import { View, Text, ScrollView, Alert, Platform } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tag } from "@/components/ui/tag";
import { router } from "expo-router";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";
import * as Haptics from "expo-haptics";

export default function OnboardingScreen() {
  const { user } = useAuth();
  const [step, setStep] = useState(1);

  // Step 1: Basic info
  const [displayName, setDisplayName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "other">("male");

  // Step 2: Bio and location
  const [bio, setBio] = useState("");
  const [city, setCity] = useState("");

  // Step 3: Preferences
  const [lookingFor, setLookingFor] = useState<"male" | "female" | "everyone">("everyone");
  const [minAge, setMinAge] = useState("18");
  const [maxAge, setMaxAge] = useState("35");

  // Step 4: Interests
  const [selectedInterests, setSelectedInterests] = useState<number[]>([]);

  const { data: interests } = trpc.interests.list.useQuery();

  const createProfileMutation = trpc.profile.create.useMutation({
    onSuccess: () => {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      Alert.alert(
        "Profil créé !",
        "Votre profil a été créé avec succès. Commencez à découvrir des personnes !",
        [
          {
            text: "C'est parti !",
            onPress: () => router.replace("/(tabs)"),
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

  // Note: We'll add interests after profile creation

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
      if (Platform.OS !== "web") {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      if (Platform.OS !== "web") {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
  };

  const handleComplete = async () => {
    if (!user) return;

    // Parse birth date (format: DD/MM/YYYY)
    const [day, month, year] = birthDate.split("/").map(Number);
    const birthDateObj = new Date(year, month - 1, day);

    try {
      // Create profile
      await createProfileMutation.mutateAsync({
        displayName,
        birthDate: birthDateObj,
        gender,
        bio: bio || undefined,
        city: city || undefined,
        lookingFor,
        minAge: parseInt(minAge),
        maxAge: parseInt(maxAge),
      });

      // TODO: Add interests after profile creation
      // For now, we'll skip this step as the mutation needs to be added to the router
    } catch (error) {
      console.error("Error creating profile:", error);
    }
  };

  const toggleInterest = (interestId: number) => {
    if (selectedInterests.includes(interestId)) {
      setSelectedInterests(selectedInterests.filter((id) => id !== interestId));
    } else {
      if (selectedInterests.length < 5) {
        setSelectedInterests([...selectedInterests, interestId]);
      } else {
        Alert.alert("Limite atteinte", "Vous pouvez sélectionner jusqu'à 5 intérêts");
      }
    }
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-6 py-8">
          {/* Progress */}
          <View className="mb-8">
            <View className="flex-row gap-2 mb-4">
              {[1, 2, 3, 4].map((s) => (
                <View
                  key={s}
                  className={`flex-1 h-1 rounded-full ${
                    s <= step ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </View>
            <Text className="text-sm text-muted text-center">
              Étape {step} sur 4
            </Text>
          </View>

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <View className="flex-1 gap-6">
              <View>
                <Text className="text-3xl font-bold text-foreground mb-2">
                  Informations de base
                </Text>
                <Text className="text-base text-muted">
                  Parlez-nous un peu de vous
                </Text>
              </View>

              <Input
                label="Prénom"
                placeholder="Comment vous appelez-vous ?"
                value={displayName}
                onChangeText={setDisplayName}
                autoCapitalize="words"
              />

              <Input
                label="Date de naissance"
                placeholder="JJ/MM/AAAA"
                value={birthDate}
                onChangeText={setBirthDate}
                keyboardType="numeric"
              />

              <View>
                <Text className="text-sm font-medium text-foreground mb-2">
                  Genre
                </Text>
                <View className="flex-row gap-3">
                  {[
                    { value: "male", label: "Homme" },
                    { value: "female", label: "Femme" },
                    { value: "other", label: "Autre" },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      variant={gender === option.value ? "primary" : "outline"}
                      size="md"
                      onPress={() => setGender(option.value as any)}
                      className="flex-1"
                    >
                      {option.label}
                    </Button>
                  ))}
                </View>
              </View>

              <Button
                variant="primary"
                size="lg"
                onPress={handleNext}
                disabled={!displayName || !birthDate}
                className="mt-auto"
              >
                Continuer
              </Button>
            </View>
          )}

          {/* Step 2: Bio and Location */}
          {step === 2 && (
            <View className="flex-1 gap-6">
              <View>
                <Text className="text-3xl font-bold text-foreground mb-2">
                  À propos de vous
                </Text>
                <Text className="text-base text-muted">
                  Ajoutez une bio et votre localisation
                </Text>
              </View>

              <Input
                label="Bio"
                placeholder="Parlez de vous, vos passions..."
                value={bio}
                onChangeText={setBio}
                multiline
                numberOfLines={4}
                maxLength={500}
              />

              <Input
                label="Ville"
                placeholder="Où habitez-vous ?"
                value={city}
                onChangeText={setCity}
              />

              <View className="flex-row gap-3 mt-auto">
                <Button
                  variant="outline"
                  size="lg"
                  onPress={handleBack}
                  className="flex-1"
                >
                  Retour
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onPress={handleNext}
                  className="flex-1"
                >
                  Continuer
                </Button>
              </View>
            </View>
          )}

          {/* Step 3: Preferences */}
          {step === 3 && (
            <View className="flex-1 gap-6">
              <View>
                <Text className="text-3xl font-bold text-foreground mb-2">
                  Vos préférences
                </Text>
                <Text className="text-base text-muted">
                  Qui souhaitez-vous rencontrer ?
                </Text>
              </View>

              <View>
                <Text className="text-sm font-medium text-foreground mb-2">
                  Je recherche
                </Text>
                <View className="flex-row gap-3">
                  {[
                    { value: "male", label: "Hommes" },
                    { value: "female", label: "Femmes" },
                    { value: "everyone", label: "Tout le monde" },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      variant={lookingFor === option.value ? "primary" : "outline"}
                      size="md"
                      onPress={() => setLookingFor(option.value as any)}
                      className="flex-1"
                    >
                      {option.label}
                    </Button>
                  ))}
                </View>
              </View>

              <View className="flex-row gap-4">
                <Input
                  label="Âge minimum"
                  placeholder="18"
                  value={minAge}
                  onChangeText={setMinAge}
                  keyboardType="numeric"
                  className="flex-1"
                />
                <Input
                  label="Âge maximum"
                  placeholder="35"
                  value={maxAge}
                  onChangeText={setMaxAge}
                  keyboardType="numeric"
                  className="flex-1"
                />
              </View>

              <View className="flex-row gap-3 mt-auto">
                <Button
                  variant="outline"
                  size="lg"
                  onPress={handleBack}
                  className="flex-1"
                >
                  Retour
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onPress={handleNext}
                  className="flex-1"
                >
                  Continuer
                </Button>
              </View>
            </View>
          )}

          {/* Step 4: Interests */}
          {step === 4 && (
            <View className="flex-1 gap-6">
              <View>
                <Text className="text-3xl font-bold text-foreground mb-2">
                  Vos intérêts
                </Text>
                <Text className="text-base text-muted">
                  Sélectionnez jusqu'à 5 intérêts
                </Text>
              </View>

              <View className="flex-row flex-wrap gap-2">
                {interests?.map((interest) => (
                  <Tag
                    key={interest.id}
                    selected={selectedInterests.includes(interest.id)}
                    onPress={() => toggleInterest(interest.id)}
                  >
                    {interest.name}
                  </Tag>
                ))}
              </View>

              <View className="flex-row gap-3 mt-auto">
                <Button
                  variant="outline"
                  size="lg"
                  onPress={handleBack}
                  className="flex-1"
                >
                  Retour
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onPress={handleComplete}
                  loading={createProfileMutation.isPending}
                  disabled={createProfileMutation.isPending || selectedInterests.length === 0}
                  className="flex-1"
                >
                  {createProfileMutation.isPending ? "Création..." : "Terminer"}
                </Button>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
