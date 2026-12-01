
import HeaderHome from "@/components/Header";
import { PortalHost } from "@rn-primitives/portal";
import { Stack } from "expo-router";
import "../../global.css";

export default function RootLayout() {
  return (
    <>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            header: () => <HeaderHome />,
          }}
        />
      </Stack>

      <PortalHost />
    </>
  );
}
