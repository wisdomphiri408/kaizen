import Snail from "@/assets/images/snail.svg";
import { themes } from "@/constants/Colors";
import { useColorScheme } from "nativewind";
import { Text, View } from "react-native";

type LogoProps = {
  size?: number;
  color?: string;
  showName?: boolean;
  textSize?: number;
};

export default function Logo({
  size = 20,
  color,
  showName = true,
  textSize = 16,
}: LogoProps) {
  const { colorScheme } = useColorScheme();

  const foreground =
    themes[colorScheme ?? "light"].foreground;

  return (
    <View className="flex-row items-center gap-2">
      <Snail
        width={size}
        height={size}
        color={color ?? foreground}
      />

      {showName && (
        <Text
          className="text-foreground font-semibold"
          style={{ fontSize: textSize }}
        >
          Mivon
        </Text>
      )}
    </View>
  );
}