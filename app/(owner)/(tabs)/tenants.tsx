import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { EmptyState } from '@/src/components/shared/EmptyState';

export default function TenantsScreen() {
  // TODO: Fetch tenants from API
  const tenants: any[] = [];

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      {/* Header */}
      <View className="px-4 pt-4 pb-4 flex-row justify-between items-center">
        <Text className="text-2xl font-bold text-secondary-900">Tenants</Text>
      </View>

      {tenants.length === 0 ? (
        <EmptyState
          icon={<Ionicons name="people-outline" size={48} color="#94a3b8" />}
          title="No Tenants Yet"
          description="Add tenants to your PG properties to track their payments and details"
          actionLabel="Add Tenant"
          onAction={() => router.push('/(modals)/add-tenant')}
        />
      ) : (
        <View className="flex-1 px-4">
          {/* Tenant list will go here */}
        </View>
      )}
    </SafeAreaView>
  );
}
