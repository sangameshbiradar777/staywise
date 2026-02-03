import { Stack } from 'expo-router';
import { useProtectedRoute } from '@/src/hooks/useProtectedRoute';
import { LoadingSpinner } from '@/src/components/shared/LoadingSpinner';
import { View } from 'react-native';

export default function TenantLayout() {
  const { isLoading } = useProtectedRoute(['TENANT']);

  if (isLoading) {
    return (
      <View className="flex-1 bg-secondary-50">
        <LoadingSpinner fullScreen message="Loading..." />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
