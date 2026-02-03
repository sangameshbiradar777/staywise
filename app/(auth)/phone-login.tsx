import { View, Text, Pressable } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/src/components/ui/Button';
import { PhoneInput } from '@/src/components/forms/PhoneInput';
import { useAuth } from '@/src/hooks/useAuth';
import { phoneLoginSchema, PhoneLoginInput } from '@/src/schemas/auth.schema';

export default function PhoneLoginScreen() {
  const { signIn, isLoading } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<PhoneLoginInput>({
    resolver: zodResolver(phoneLoginSchema),
    defaultValues: {
      phone: '',
    },
  });

  const onSubmit = async (data: PhoneLoginInput) => {
    try {
      setError(null);
      const phoneWithCode = `+91${data.phone}`;
      await signIn(phoneWithCode);
      router.push({
        pathname: '/(auth)/verify-otp',
        params: { phone: phoneWithCode },
      });
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP. Please try again.');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6">
        {/* Header */}
        <View className="flex-row items-center pt-4 pb-8">
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-full bg-secondary-100"
          >
            <Ionicons name="arrow-back" size={24} color="#334155" />
          </Pressable>
        </View>

        {/* Content */}
        <View className="flex-1">
          <Text className="text-2xl font-bold text-secondary-900 mb-2">
            Enter your phone number
          </Text>
          <Text className="text-secondary-500 mb-8">
            We'll send you a verification code
          </Text>

          <Controller
            control={control}
            name="phone"
            render={({ field: { onChange, value } }) => (
              <PhoneInput
                value={value}
                onChangeText={onChange}
                error={errors.phone?.message}
                disabled={isLoading}
              />
            )}
          />

          {error && (
            <Text className="text-danger-500 text-sm mt-4 text-center">
              {error}
            </Text>
          )}
        </View>

        {/* Footer */}
        <View className="pb-6">
          <Button
            onPress={handleSubmit(onSubmit)}
            fullWidth
            size="lg"
            loading={isLoading}
            disabled={isLoading}
          >
            Send OTP
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}
