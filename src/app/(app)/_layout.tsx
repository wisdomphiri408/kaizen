import Header from "@/components/app/Header";
import { SideBar } from "@/components/app/SideBar";
import { Stack } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

export default function ApppLayout() {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  return (
    <View className="flex-1 flex-row">
      <SideBar
        visible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
      />

      <View className="flex-1">
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              header: () => (
                <Header onOpenMenu={() => setSidebarVisible(true)} />
              ),
            }}
          />
        </Stack>
      </View>
    </View>
  );
}