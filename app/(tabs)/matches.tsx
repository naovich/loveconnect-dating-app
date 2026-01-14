import { useState } from "react";
import { View, Text, FlatList, Pressable, ScrollView, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

export default function MatchesScreen() {
  const { isAuthenticated } = useAuth();
  const [selectedMatchId, setSelectedMatchId] = useState<number | null>(null);

  const { data: matches, isLoading } = trpc.matches.list.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: unreadCount } = trpc.messages.unreadCount.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <ScreenContainer className="items-center justify-center p-6">
        <Text className="text-2xl font-bold text-foreground mb-4">
          Connectez-vous
        </Text>
        <Text className="text-base text-muted text-center">
          Connectez-vous pour voir vos matches
        </Text>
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

  const newMatches = matches?.filter((match) => {
    const matchDate = new Date(match.matchedAt);
    const now = new Date();
    const diffHours = (now.getTime() - matchDate.getTime()) / (1000 * 60 * 60);
    return diffHours < 24;
  }) || [];

  const allMatches = matches || [];

  const handleMatchPress = (matchId: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/chat/${matchId}` as any);
  };

  return (
    <ScreenContainer>
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="p-6 pb-4">
          <Text className="text-3xl font-bold text-foreground">Matches</Text>
        </View>

        {/* New Matches Section */}
        {newMatches.length > 0 && (
          <View className="mb-6">
            <View className="px-6 mb-3">
              <Text className="text-lg font-semibold text-foreground">
                Nouveaux matches
              </Text>
            </View>
            
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="px-6"
              contentContainerStyle={{ gap: 16 }}
            >
              {newMatches.map((match) => (
                <Pressable
                  key={match.id}
                  onPress={() => handleMatchPress(match.id)}
                  style={({ pressed }) => [
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <View className="items-center">
                    <View className="relative">
                      <Avatar
                        source={
                          match.photos[0]?.url
                            ? { uri: match.photos[0].url }
                            : undefined
                        }
                        name={match.otherUser.displayName}
                        size="xl"
                      />
                      <View className="absolute top-0 right-0">
                        <Badge variant="primary" size="sm">
                          NEW
                        </Badge>
                      </View>
                    </View>
                    <Text className="text-sm font-medium text-foreground mt-2 max-w-[80px] text-center">
                      {match.otherUser.displayName}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Messages Section */}
        <View className="px-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-semibold text-foreground">
              Messages
            </Text>
            {unreadCount && unreadCount > 0 && (
              <Badge variant="primary" size="sm">
                {unreadCount}
              </Badge>
            )}
          </View>

          {allMatches.length === 0 ? (
            <View className="items-center justify-center py-12">
              <Text className="text-6xl mb-4">💬</Text>
              <Text className="text-xl font-semibold text-foreground mb-2">
                Aucun match
              </Text>
              <Text className="text-base text-muted text-center">
                Commencez à swiper pour trouver des matches
              </Text>
            </View>
          ) : (
            <FlatList
              data={allMatches}
              scrollEnabled={false}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item: match }) => (
                <Pressable
                  onPress={() => handleMatchPress(match.id)}
                  style={({ pressed }) => [
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <View className="flex-row items-center py-4 border-b border-border">
                    <Avatar
                      source={
                        match.photos[0]?.url
                          ? { uri: match.photos[0].url }
                          : undefined
                      }
                      name={match.otherUser.displayName}
                      size="lg"
                      badge
                    />
                    
                    <View className="flex-1 ml-4">
                      <View className="flex-row items-center justify-between mb-1">
                        <Text className="text-base font-semibold text-foreground">
                          {match.otherUser.displayName}
                        </Text>
                        {match.isSuperMatch && (
                          <Text className="text-lg">⭐</Text>
                        )}
                      </View>
                      <Text className="text-sm text-muted">
                        Tapez pour envoyer un message
                      </Text>
                    </View>
                  </View>
                </Pressable>
              )}
            />
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
