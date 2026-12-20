import WelcomeModal from "@/components/auth/WelcomeModal";
import Logo from "@/components/shared/Logo";
import { ScrollView, View } from "react-native";

export default function Index() {
  return(
    <ScrollView className="bg-background">
      <View className="flex-1 items-center pt-32">
        <Logo showName={false} size={100} />

        <WelcomeModal/>

      </View>
    </ScrollView>
  )
}