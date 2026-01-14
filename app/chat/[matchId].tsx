import { useState, useEffect, useRef } from "react";
import { View, Text, TextInput, FlatList, KeyboardAvoidingView, Platform, Pressable } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";
import * as Haptics from "expo-haptics";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function ChatScreen() {
  const { matchId } = useLocalSearchParams<{ matchId: string }>();
  const { user } = useAuth();
  const colors = useColors();
  const [message, setMessage] = useState("");
  const flatListRef = useRef<FlatList>(null);

  const { data: matches } = trpc.matches.list.useQuery();
  const match = matches?.find(m => m.id === parseInt(matchId));

  const { data: messages, refetch } = trpc.messages.list.useQuery(
    { matchId: parseInt(matchId) },
    { enabled: !!matchId, refetchInterval: 3000 } // Poll every 3 seconds
  );

  const sendMessageMutation = trpc.messages.send.useMutation({
    onSuccess: () => {
      setMessage("");
      refetch();
      if (Platform.OS !== "web") {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    },
  });

  useEffect(() => {
    if (messages && messages.length > 0) {
      flatListRef.current?.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const handleSend = () => {
    if (!message.trim() || !matchId) return;

    if (!otherUser) return;
    
    sendMessageMutation.mutate({
      matchId: parseInt(matchId),
      receiverId: otherUser.id,
      content: message.trim(),
    });
  };

  const otherUser = match?.otherUser;

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        {/* Header */}
        <View className="flex-row items-center p-4 border-b border-border bg-surface">
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
            className="mr-3"
          >
            <IconSymbol name="chevron.left" size={24} color={colors.foreground} />
          </Pressable>

          <Avatar
            source={match?.photos?.[0]?.url ? { uri: match.photos[0].url } : undefined}
            size="md"
            className="mr-3"
          />

          <View className="flex-1">
            <Text className="text-lg font-semibold text-foreground">
              {otherUser?.displayName || "Utilisateur"}
            </Text>
            <Text className="text-sm text-muted">En ligne</Text>
          </View>
        </View>

        {/* Messages List */}
        <FlatList
          ref={flatListRef}
          data={messages || []}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: 16, gap: 12 }}
          renderItem={({ item }) => {
            const isMyMessage = item.fromUserId === user?.id;
            return (
              <View
                className={`max-w-[75%] ${isMyMessage ? "self-end" : "self-start"}`}
              >
                <View
                  className={`rounded-2xl px-4 py-3 ${
                    isMyMessage
                      ? "bg-primary"
                      : "bg-surface border border-border"
                  }`}
                >
                  <Text
                    className={`text-base ${
                      isMyMessage ? "text-white" : "text-foreground"
                    }`}
                  >
                    {item.content}
                  </Text>
                </View>
                <Text className="text-xs text-muted mt-1 px-2">
                  {new Date(item.createdAt).toLocaleTimeString("fr-FR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
              </View>
            );
          }}
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center py-12">
              <Text className="text-4xl mb-4">💬</Text>
              <Text className="text-base text-muted text-center">
                Aucun message pour le moment
              </Text>
              <Text className="text-sm text-muted text-center mt-2">
                Envoyez le premier message !
              </Text>
            </View>
          }
        />

        {/* Input Area */}
        <View className="flex-row items-center p-4 border-t border-border bg-surface gap-3">
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Écrivez un message..."
            placeholderTextColor={colors.muted}
            className="flex-1 bg-background rounded-full px-4 py-3 text-foreground"
            multiline
            maxLength={500}
            returnKeyType="send"
            onSubmitEditing={handleSend}
            blurOnSubmit={false}
          />

          <Button
            variant="primary"
            size="sm"
            onPress={handleSend}
            disabled={!message.trim() || sendMessageMutation.isPending}
            loading={sendMessageMutation.isPending}
            className="rounded-full w-12 h-12"
          >
            <IconSymbol name="paperplane.fill" size={20} color="white" />
          </Button>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}
