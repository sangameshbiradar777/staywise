import { View, Text, Image } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/src/components/ui/Button';

export default function WelcomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 pt-12">
        {/* Hero Section */}
        <View className="flex-1 items-center justify-center">
          <View className="w-24 h-24 bg-primary-100 rounded-full items-center justify-center mb-8">
            <Text className="text-5xl">🏠</Text>
          </View>
          <Text className="text-3xl font-bold text-secondary-900 text-center mb-4">
            StayWise
          </Text>
          <Text className="text-lg text-secondary-500 text-center px-4">
            Simplify your PG rental management with smart tools for owners and tenants
          </Text>
        </View>

        {/* Features */}
        <View className="mb-8">
          <View className="flex-row items-center mb-4">
            <View className="w-10 h-10 bg-success-100 rounded-full items-center justify-center mr-3">
              <Text>✓</Text>
            </View>
            <Text className="text-secondary-700 flex-1">Track rent payments easily</Text>
          </View>
          <View className="flex-row items-center mb-4">
            <View className="w-10 h-10 bg-success-100 rounded-full items-center justify-center mr-3">
              <Text>✓</Text>
            </View>
            <Text className="text-secondary-700 flex-1">Manage multiple PG properties</Text>
          </View>
          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-success-100 rounded-full items-center justify-center mr-3">
              <Text>✓</Text>
            </View>
            <Text className="text-secondary-700 flex-1">Quick complaint resolution</Text>
          </View>
        </View>

        {/* CTA */}
        <View className="pb-6">
          <Button
            onPress={() => router.push('/(auth)/phone-login')}
            fullWidth
            size="lg"
          >
            Get Started
          </Button>
          <Text className="text-secondary-400 text-sm text-center mt-4">
            By continuing, you agree to our Terms of Service
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
