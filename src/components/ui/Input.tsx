import { TextInput, View, Text } from 'react-native';
import { forwardRef } from 'react';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad' | 'decimal-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  secureTextEntry?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  disabled?: boolean;
  prefix?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      value,
      onChangeText,
      placeholder,
      label,
      error,
      keyboardType = 'default',
      autoCapitalize = 'none',
      secureTextEntry = false,
      multiline = false,
      numberOfLines = 1,
      maxLength,
      disabled = false,
      prefix,
    },
    ref
  ) => {
    return (
      <View className="w-full">
        {label && (
          <Text className="text-secondary-700 font-medium mb-2 text-sm">{label}</Text>
        )}
        <View
          className={`flex-row items-center bg-secondary-50 border rounded-xl px-4 ${
            error ? 'border-danger-500' : 'border-secondary-200'
          } ${disabled ? 'opacity-50' : ''}`}
        >
          {prefix && (
            <Text className="text-secondary-500 font-medium mr-1">{prefix}</Text>
          )}
          <TextInput
            ref={ref}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#94a3b8"
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            secureTextEntry={secureTextEntry}
            multiline={multiline}
            numberOfLines={numberOfLines}
            maxLength={maxLength}
            editable={!disabled}
            className={`flex-1 text-secondary-900 text-base ${
              multiline ? 'py-3 min-h-[100px]' : 'py-4'
            }`}
            style={{ textAlignVertical: multiline ? 'top' : 'center' }}
          />
        </View>
        {error && <Text className="text-danger-500 text-sm mt-1">{error}</Text>}
      </View>
    );
  }
);

Input.displayName = 'Input';
