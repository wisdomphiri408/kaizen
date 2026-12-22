import { useAuth } from "@/context/AuthContext";
import { useSQLiteContext } from "expo-sqlite";
import { CalendarCheck, PanelLeft, UserCircle2 } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { LogoutButton } from "../auth/LogoutButton";

type HeaderProps = {
  dueCount?: number;
  onOpenMenu?: () => void;
  onStartPractice?: () => void;
  onOpenProfile?: () => void;
};

type User = {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  local_avatar_uri: string | null;
};

export default function Header({
  dueCount = 12,
  onOpenMenu,
  onStartPractice,
  onOpenProfile,
}: HeaderProps) {
  const [profile, setProfile] = useState<User | null>(null);
  const db = useSQLiteContext();
  const { session } = useAuth();
  const authUser = session?.user ?? null;

  useEffect(() => {
    if (!authUser?.id) {
      return;
    }

    let isCurrent = true;
    const userId = authUser.id;

    async function fetchUser() {
      const rows = await db.getFirstAsync<User>(
        "SELECT id, full_name, avatar_url, local_avatar_uri FROM profiles WHERE id = ?",
        [userId],
      );

      if (isCurrent) {
        setProfile(rows ?? null);
      }
    }

    fetchUser().catch(console.error);

    return () => {
      isCurrent = false;
    };
  }, [authUser?.id, db]);

  const activeProfile = profile?.id === authUser?.id ? profile : null;
  const avatarUri =
    activeProfile?.local_avatar_uri || activeProfile?.avatar_url;

  return (
    <View className="flex-row justify-between items-center bg-background px-4 pt-12 h-24">
      <Pressable
        onPress={onOpenMenu}
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        className="h-10 w-10 items-center justify-center rounded-full active:bg-muted"
        hitSlop={4}
      >
        <PanelLeft size={22} color="gray" strokeWidth={1.8} />
      </Pressable>

      <Pressable
        onPress={onStartPractice}
        accessibilityRole="button"
        accessibilityLabel={
          dueCount > 0 ? `${dueCount} items to review` : "All caught up"
        }
        className="flex-row items-center gap-2 rounded-full border border-border px-3.5 py-2 active:bg-muted"
      >
        <CalendarCheck size={16} color="gray" strokeWidth={1.8} />

        <Text className="text-sm font-medium text-foreground">
          {dueCount > 0 ? `${dueCount} to review` : "All caught up"}
        </Text>

        {dueCount > 0 && (
          <View className="h-1.5 w-1.5 rounded-full bg-primary" />
        )}
      </Pressable>

      <LogoutButton />

      <Pressable
        onPress={onOpenProfile}
        accessibilityRole="button"
        accessibilityLabel="Open profile"
        className="h-10 w-10 items-center justify-center rounded-full active:bg-muted overflow-hidden"
        hitSlop={4}
      >
        {avatarUri ? (
          <Image
            source={{ uri: avatarUri }}
            style={{ width: 30, height: 30, borderRadius: 20 }}
            onError={(e) => console.log("avatar error:", e.nativeEvent)}
          />
        ) : (
          <UserCircle2 size={22} color="gray" strokeWidth={1.8} />
        )}
      </Pressable>
    </View>
  );
}
