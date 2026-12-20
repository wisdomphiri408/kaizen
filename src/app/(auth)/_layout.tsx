import Header from "@/components/auth/Header";
import { Stack } from "expo-router";

export default function AuthLayout() {
    return(
        <Stack>
            <Stack.Screen name="index" options={{
                header: () => <Header />
            }} />
            <Stack.Screen name="register" options={{
                header: () => <Header />
            }}/>
        </Stack>
    )
}