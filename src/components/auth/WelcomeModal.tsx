import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { downloadProfileImage } from "@/services/storage/profiles/download";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import * as WebBrowser from "expo-web-browser";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  Text,
  View,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { supabase } from "../../../lib/supabase";

WebBrowser.maybeCompleteAuthSession();

function GoogleLogo({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <Path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.23 1.18-3.26 0-6.02-2.2-7-5.16H1.01v3.14C3.05 21.2 7.24 24 12 24Z"
      />
      <Path
        fill="#FBBC05"
        d="M5 14.01c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.15H1.01C.37 7.43 0 8.87 0 10.4s.37 2.97 1.01 4.25l3.99-3.14Z"
      />
      <Path
        fill="#EA4335"
        d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.01 6.85l3.99 3.14c.98-2.96 3.74-5.24 7-5.24Z"
      />
    </Svg>
  );
}

export default function WelcomeModal() {
  const router = useRouter();
  const db = useSQLiteContext();
  const { setSession, setHasLocalProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  let localAvatarUri: string | null = null;

  useEffect(() => {
    WebBrowser.warmUpAsync();
    return () => {
      WebBrowser.coolDownAsync();
    };
  }, []);

  async function handleGoogleSignIn() {
    if (loading) return;
    setLoading(true);

    try {
      const redirectTo = Linking.createURL("");

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
          skipBrowserRedirect: true,
        },
      });

      if (error || !data?.url) {
        Alert.alert(
          "Sign-In Error",
          error?.message || "Could not start Google sign-in.",
        );
        return;
      }

      const result = await WebBrowser.openAuthSessionAsync(
        data.url,
        redirectTo,
      );

      if (result.type === "success" && result.url) {
        const url = new URL(result.url);
        const params = new URLSearchParams(url.hash.substring(1));
        const access_token = params.get("access_token");
        const refresh_token = params.get("refresh_token");

        if (access_token && refresh_token) {
          const { data: sessionData, error: sessionError } =
            await supabase.auth.setSession({ access_token, refresh_token });

          if (sessionError) throw sessionError;

          const session = sessionData.session;
          if (!session) {
            throw new Error("Could not establish an authenticated session.");
          }

          const profile = {
            id: session.user.id,
            full_name:
              session.user.user_metadata?.full_name ??
              session.user.user_metadata?.name ??
              null,
            avatar_url:
              session.user.user_metadata?.avatar_url ??
              session.user.user_metadata?.picture ??
              null,
          };

          if (profile.avatar_url) {
            try {
              localAvatarUri = await downloadProfileImage(
                profile.avatar_url,
                profile.id,
              );
            } catch (error) {
              console.error("Profile image download failed:", error);
            }
          }

          const { error: profileError } = await supabase
            .from("profiles")
            .upsert(profile, { onConflict: "id" });

          if (profileError) {
            throw new Error(
              `Cloud profile creation failed: ${profileError.message}`,
            );
          }

          await db.runAsync(
            `INSERT INTO profiles (
                id,
                full_name,
                avatar_url,
                local_avatar_uri
            )
            VALUES (?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
                full_name = excluded.full_name,
                avatar_url = excluded.avatar_url,
                local_avatar_uri = COALESCE(
                  excluded.local_avatar_uri,
                  profiles.local_avatar_uri
                )`,
            [profile.id, profile.full_name, profile.avatar_url, localAvatarUri],
          );

          setSession(session);
          setHasLocalProfile(true);
        }
      }
    } catch (error: any) {
      Alert.alert(
        "Google Sign-In Error",
        error.message || "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal transparent>
      <View className="flex-1 justify-end bg-black/5">
        <ScrollView className="max-h-[40%] rounded-t-3xl bg-background p-6 gap-2">
          <Text className="text-3xl text-center font-semibold text-foreground">
            Make Knowledge Stay
          </Text>

          <Text className="text-secondary text-center">
            Learning doesn't end when you understand. It ends when you remember.
          </Text>

          <View className="gap-4 mt-4">
            <Button
              onPress={handleGoogleSignIn}
              disabled={loading}
              className="flex-row items-center justify-center gap-3 bg-transparent border border-primary rounded-3xl active:bg-black/5"
            >
              {loading ? (
                <ActivityIndicator size="small" />
              ) : (
                <>
                  <GoogleLogo size={20} />
                  <Text className="text-foreground">Continue with Google</Text>
                </>
              )}
            </Button>

            <Button
              onPress={() => router.push("/register")}
              className="bg-transparent border border-border rounded-3xl active:bg-black/5"
            >
              <Text className="text-foreground">Continue with Email</Text>
            </Button>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}
