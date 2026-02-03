import { Redirect } from 'expo-router';
import { View } from 'react-native';
import { useAuth } from '@/src/hooks/useAuth';
import { LoadingSpinner } from '@/src/components/shared/LoadingSpinner';
import { ROLE_ROUTES } from '@/src/constants/roles';

export default function Index() {
  const { isAuthenticated, isLoading, profile } = useAuth();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <LoadingSpinner message="Loading..." />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/welcome" />;
  }

  // Redirect based on user role
  const route = profile?.role ? ROLE_ROUTES[profile.role] : '/(tenant)/';
  return <Redirect href={route as any} />;
}
