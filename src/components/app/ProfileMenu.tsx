import { supabase } from "../../../lib/supabase";
import { useRouter } from "expo-router";
import {
  LogOut,
  Moon,
  Settings,
  Sun,
  User,
  UserCircle2,
} from "lucide-react-native";
import { useColorScheme } from "nativewind";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  Text,
  View,
  useWindowDimensions,
  type ViewInstance,
} from "react-native";

type ProfileMenuProps = {
  avatarUri?: string | null;
  onOpenProfile?: () => void;
  onOpenSettings?: () => void;
};

export default function ProfileMenu({
  avatarUri,
  onOpenProfile,
  onOpenSettings,
}: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [menuPosition, setMenuPosition] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);
  const triggerRef = useRef<ViewInstance | null>(null);
  const router = useRouter();
  const { width: windowWidth } = useWindowDimensions();
  const { colorScheme, setColorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const openMenu = () => {
    setIsOpen(true);
    triggerRef.current?.measureInWindow((x, y, width, height) => {
      const menuWidth = Math.min(224, windowWidth - 24);
      setMenuPosition({
        top: y + height + 8,
        left: Math.max(
          12,
          Math.min(x + width - menuWidth, windowWidth - menuWidth - 12),
        ),
        width: menuWidth,
      });
    });
  };

  const closeMenu = () => {
    setIsOpen(false);
    setMenuPosition(null);
  };

  const toggleTheme = () => {
    setColorScheme(isDark ? "light" : "dark");
  };

  const signOut = async () => {
    setIsSigningOut(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (!error) {
        closeMenu();
        router.replace("/(auth)");
      } else {
        setIsSigningOut(false);
      }
    } catch {
      setIsSigningOut(false);
    }
  };

  return (
    <View ref={triggerRef} className="relative z-50">
      <Pressable
        onPress={isOpen ? closeMenu : openMenu}
        accessibilityRole="button"
        accessibilityLabel="Open profile menu"
        accessibilityState={{ expanded: isOpen }}
        className="h-10 w-10 items-center justify-center rounded-full active:bg-muted overflow-hidden"
        hitSlop={4}
      >
        {avatarUri ? (
          <Image
            source={{ uri: avatarUri }}
            style={{ width: 30, height: 30, borderRadius: 15 }}
          />
        ) : (
          <UserCircle2 size={22} color="gray" strokeWidth={1.8} />
        )}
      </Pressable>

      <Modal
        transparent
        visible={isOpen}
        animationType="none"
        statusBarTranslucent
        onRequestClose={closeMenu}
      >
        <View className="flex-1">
          <Pressable
            className="absolute inset-0"
            onPress={closeMenu}
            accessibilityRole="button"
            accessibilityLabel="Close profile menu"
          />

          {menuPosition && (
            <View
              className="absolute rounded-xl border border-border bg-card p-1 shadow-lg"
              style={menuPosition}
            >
              <Pressable
                onPress={() => {
                  closeMenu();
                  if (onOpenProfile) {
                    onOpenProfile();
                  } else {
                    router.push("/profile" as any);
                  }
                }}
                className="flex-row items-center gap-3 rounded-lg px-3 py-2 active:bg-muted"
              >
                <User size={16} color="gray" />
                <Text className="text-sm font-medium text-foreground">
                  View Profile
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  closeMenu();
                  if (onOpenSettings) {
                    onOpenSettings();
                  } else {
                    router.push("/settings" as any);
                  }
                }}
                className="flex-row items-center gap-3 rounded-lg px-3 py-2 active:bg-muted"
              >
                <Settings size={16} color="gray" />
                <Text className="text-sm font-medium text-foreground">
                  Account Settings
                </Text>
              </Pressable>

              <Pressable
                onPress={toggleTheme}
                className="flex-row items-center justify-between rounded-lg px-3 py-2 active:bg-muted"
              >
                <View className="flex-row items-center gap-3">
                  {isDark ? (
                    <Sun size={16} color="gray" />
                  ) : (
                    <Moon size={16} color="gray" />
                  )}
                  <Text className="text-sm font-medium text-foreground">
                    Change Theme
                  </Text>
                </View>
                <Text className="text-xs text-muted-foreground">
                  {isDark ? "Light" : "Dark"}
                </Text>
              </Pressable>

              <View className="my-0.5 border-t border-border" />

              <Pressable
                onPress={signOut}
                disabled={isSigningOut}
                className="flex-row items-center gap-3 rounded-lg px-3 py-2 active:bg-destructive/10"
              >
                {isSigningOut ? (
                  <ActivityIndicator size="small" color="#ef4444" />
                ) : (
                  <LogOut size={16} color="#ef4444" />
                )}
                <Text className="text-sm font-medium text-destructive text-foreground">
                  {isSigningOut ? "Logging out…" : "Log Out"}
                </Text>
              </Pressable>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}
