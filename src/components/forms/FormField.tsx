import { View, Text } from 'react-native';
import { ReactNode } from 'react';

interface FormFieldProps {
  label?: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
}

export function FormField({ label, error, children, required = false }: FormFieldProps) {
  return (
    <View className="w-full mb-4">
      {label && (
        <View className="flex-row items-center mb-2">
          <Text className="text-secondary-700 font-medium text-sm">{label}</Text>
          {required && <Text className="text-danger-500 ml-1">*</Text>}
        </View>
      )}
      {children}
      {error && <Text className="text-danger-500 text-sm mt-1">{error}</Text>}
    </View>
  );
}
