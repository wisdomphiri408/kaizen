
import { CalendarCheck, PanelLeft, UserCircle2 } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { LogoutButton } from '../auth/LogoutButton';

type HeaderProps = {
  dueCount?: number;
  onOpenMenu?: () => void;
  onStartPractice?: () => void;
  onOpenProfile?: () => void;
};

export default function Header({
  dueCount = 12,
  onOpenMenu,
  onStartPractice,
  onOpenProfile,
}: HeaderProps) {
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
          dueCount > 0
            ? `${dueCount} items to review`
            : 'All caught up'
        }
        className="flex-row items-center gap-2 rounded-full border border-border px-3.5 py-2 active:bg-muted"
      >
        <CalendarCheck size={16} color="gray" strokeWidth={1.8} />

        <Text className="text-sm font-medium text-foreground">
          {dueCount > 0 ? `${dueCount} to review` : 'All caught up'}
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
        className="h-10 w-10 items-center justify-center rounded-full active:bg-muted"
        hitSlop={4}
      >
        <UserCircle2 size={22} color="gray" strokeWidth={1.8} />
      </Pressable>

    </View>
  );
}
