import ChatInput from "@/components/app/ChatInput";
import { useEffect, useState } from "react";
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    View,
} from "react-native";

export default function Home() {
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener(hideEvent, () => setKeyboardVisible(false));

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <KeyboardAvoidingView className="flex-1 bg-background" behavior="padding">
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
        {/* Chat messages */}
      </ScrollView>

      <View
        className={`px-4 ${
          keyboardVisible ? "p-3" : "p-16"
        }`}
      >
        <ChatInput />
      </View>
    </KeyboardAvoidingView>
  );
}