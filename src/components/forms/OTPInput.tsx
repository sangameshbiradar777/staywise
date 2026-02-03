import { View, Text, TextInput, Pressable } from 'react-native';
import { useRef, useState, useEffect } from 'react';

interface OTPInputProps {
  value: string;
  onChangeText: (text: string) => void;
  length?: number;
  error?: string;
  disabled?: boolean;
}

export function OTPInput({
  value,
  onChangeText,
  length = 6,
  error,
  disabled = false,
}: OTPInputProps) {
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);

  const handlePress = () => {
    inputRef.current?.focus();
  };

  const handleChange = (text: string) => {
    // Only allow digits
    const cleaned = text.replace(/\D/g, '');
    onChangeText(cleaned.slice(0, length));
  };

  // Auto-focus on mount
  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);

  return (
    <View className="w-full">
      <Pressable onPress={handlePress}>
        <View className="flex-row justify-between gap-2">
          {Array.from({ length }).map((_, index) => {
            const char = value[index] || '';
            const isCurrentIndex = value.length === index;
            const isFilled = char !== '';

            return (
              <View
                key={index}
                className={`flex-1 aspect-square max-w-[52px] items-center justify-center rounded-xl border-2 ${
                  error
                    ? 'border-danger-500 bg-danger-50'
                    : isFocused && isCurrentIndex
                    ? 'border-primary-500 bg-primary-50'
                    : isFilled
                    ? 'border-primary-500 bg-white'
                    : 'border-secondary-200 bg-secondary-50'
                }`}
              >
                <Text className="text-2xl font-bold text-secondary-900">{char}</Text>
              </View>
            );
          })}
        </View>
      </Pressable>

      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        keyboardType="number-pad"
        maxLength={length}
        editable={!disabled}
        className="absolute opacity-0 h-0 w-0"
        autoComplete="sms-otp"
        textContentType="oneTimeCode"
      />

      {error && (
        <Text className="text-danger-500 text-sm mt-2 text-center">{error}</Text>
      )}
    </View>
  );
}
