import { View, Text, Pressable } from 'react-native';
import { useState, useEffect } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/src/components/ui/Button';
import { OTPInput } from '@/src/components/forms/OTPInput';
import { useAuth } from '@/src/hooks/useAuth';

export default function VerifyOtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const { verifyOtp, signIn, isLoading, profile } = useAuth();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(30);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  useEffect(() => {
    // Auto-submit when OTP is complete
    if (otp.length === 6) {
      handleVerify();
    }
  }, [otp]);

  const handleVerify = async () => {
    if (otp.length !== 6) return;

    try {
      setError(null);
      await verifyOtp(phone!, otp);
      // After verification, check if user needs to select role
      // This will be handled by the auth state change
      router.replace('/(auth)/select-role');
    } catch (err: any) {
      setError(err.message || 'Invalid OTP. Please try again.');
      setOtp('');
    }
  };

  const handleResend = async () => {
    try {
      setError(null);
      await signIn(phone!);
      setResendTimer(30);
    } catch (err: any) {
      setError(err.message || 'Failed to resend OTP');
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
            Verify your number
          </Text>
          <Text className="text-secondary-500 mb-8">
            Enter the 6-digit code sent to{'\n'}
            <Text className="font-semibold text-secondary-700">{phone}</Text>
          </Text>

          <OTPInput
            value={otp}
            onChangeText={setOtp}
            error={error || undefined}
            disabled={isLoading}
          />

          <View className="mt-8 items-center">
            {resendTimer > 0 ? (
              <Text className="text-secondary-400">
                Resend code in {resendTimer}s
              </Text>
            ) : (
              <Pressable onPress={handleResend} disabled={isLoading}>
                <Text className="text-primary-600 font-semibold">
                  Resend Code
                </Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* Footer */}
        <View className="pb-6">
          <Button
            onPress={handleVerify}
            fullWidth
            size="lg"
            loading={isLoading}
            disabled={isLoading || otp.length !== 6}
          >
            Verify
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}
