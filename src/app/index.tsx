import Hero from "@/components/Hero";
import { ScrollView } from "react-native";

export default function HomeScreen(){

  return(
    <ScrollView className="bg-background" >
      <Hero />
    </ScrollView>
  );
}