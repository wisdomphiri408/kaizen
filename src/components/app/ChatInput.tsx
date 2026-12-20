
import { ArrowUp, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

const MIN_HEIGHT = 24;
const MAX_HEIGHT = 120;

export default function ChatInput({ onSend, onAdd }) {
  const [text, setText] = useState('');
  const [inputHeight, setInputHeight] = useState(MIN_HEIGHT);

  function handleSend() {
    const message = text.trim();
    if (!message) return;

    onSend?.(message);
    setText('');
    setInputHeight(MIN_HEIGHT);
  }

  function handleContentSizeChange(event) {
    const height = Math.ceil(event.nativeEvent.contentSize.height);

    setInputHeight(
      Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, height))
    );
  }

  const canSend = Boolean(text.trim());

  return (
    <View className="w-full rounded-3xl border border-border bg-background p-3">

      <TextInput
        value={text}
        onChangeText={setText}
        onContentSizeChange={handleContentSizeChange}
        placeholder="Ask or answer…"
        placeholderTextColor="#8A918B"
        multiline
        scrollEnabled={inputHeight >= MAX_HEIGHT}
        maxLength={2000}
        textAlignVertical="top"
        style={{
          height: inputHeight,
          padding: 0,
        }}
        className="w-full text-base text-foreground"
        accessibilityLabel="Message"
      />

      <View className="mt-3 w-full flex-row items-center justify-between">
        <Pressable
          onPress={onAdd}
          accessibilityRole="button"
          accessibilityLabel="Add attachment"
          className="h-10 w-10 items-center justify-center rounded-full active:bg-black/5"
        >
          <Plus size={21} color="#66736A" />
        </Pressable>

        <Pressable
          onPress={handleSend}
          disabled={!canSend}
          accessibilityRole="button"
          accessibilityLabel="Send message"
          className={`h-10 w-10 items-center justify-center rounded-full ${
            canSend ? 'bg-primary active:opacity-80' : 'bg-muted'
          }`}
        >
          <ArrowUp size={19} color={canSend ? '#FFFFFF' : '#8A918B'} />
        </Pressable>
      </View>

    </View>
  );
}
