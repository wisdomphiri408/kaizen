
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Image, Text, View, } from "react-native";
export default function Hero(){

  return (
    <View style={{ paddingHorizontal:10 }}>
      <Card className="flex flex-row gap-1">
        <View >
        <CardHeader>
          <CardTitle>

            <Text>🔥️ 7 day streak</Text>
          </CardTitle>
          <CardDescription className="mb-6">
            Keep showing up
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-36 bg-accent active:bg-accent active:opacity-80 active:scale-96  rounded-full">
            <Text className="dark:text-secondary text-primary">Veiw my streaks </Text>
          </Button>
        </CardContent>
        </View>
        <CardContent>
          <Image 
            source={require("@/assets/images/kaizen_flower.png")} 
            className="w-28 h-28 shrink-0"
          />
        </CardContent>
      </Card>
    </View>
  );
}