import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { EmptyState } from '@/src/components/shared/EmptyState';

export default function PGsScreen() {
  // TODO: Fetch PGs from API
  const pgs: any[] = [];

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      {/* Header */}
      <View className="px-4 pt-4 pb-4 flex-row justify-between items-center">
        <Text className="text-2xl font-bold text-secondary-900">My PGs</Text>
      </View>

      {pgs.length === 0 ? (
        <EmptyState
          icon={<Ionicons name="business-outline" size={48} color="#94a3b8" />}
          title="No PG Properties"
          description="Add your first PG property to start managing tenants and payments"
          actionLabel="Add PG"
          onAction={() => router.push('/(modals)/add-pg')}
        />
      ) : (
        <View className="flex-1 px-4">
          {/* PG list will go here */}
        </View>
      )}
    </SafeAreaView>
  );
}
