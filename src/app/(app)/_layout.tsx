import Header from "@/components/app/Header";
import { Stack } from "expo-router";

export default function ApppLayout(){
    return(
        <Stack>
            <Stack.Screen name="index"  options={{
                header: () => <Header />,
            }} />
        </Stack>
    );
} 