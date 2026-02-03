import { View, Text, TextInput } from 'react-native';
import { forwardRef } from 'react';

interface PhoneInputProps {
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  disabled?: boolean;
}

export const PhoneInput = forwardRef<TextInput, PhoneInputProps>(
  ({ value, onChangeText, error, disabled = false }, ref) => {
    const handleChange = (text: string) => {
      // Only allow digits
      const cleaned = text.replace(/\D/g, '');
      // Limit to 10 digits (Indian phone numbers without country code)
      onChangeText(cleaned.slice(0, 10));
    };

    return (
      <View className="w-full">
        <Text className="text-secondary-700 font-medium mb-2 text-sm">
          Phone Number
        </Text>
        <View
          className={`flex-row items-center bg-secondary-50 border rounded-xl ${
            error ? 'border-danger-500' : 'border-secondary-200'
          } ${disabled ? 'opacity-50' : ''}`}
        >
          <View className="px-4 py-4 border-r border-secondary-200">
            <Text className="text-secondary-600 font-medium">+91</Text>
          </View>
          <TextInput
            ref={ref}
            value={value}
            onChangeText={handleChange}
            placeholder="Enter 10 digit number"
            placeholderTextColor="#94a3b8"
            keyboardType="phone-pad"
            maxLength={10}
            editable={!disabled}
            className="flex-1 px-4 py-4 text-secondary-900 text-base"
          />
        </View>
        {error && <Text className="text-danger-500 text-sm mt-1">{error}</Text>}
      </View>
    );
  }
);

PhoneInput.displayName = 'PhoneInput';
