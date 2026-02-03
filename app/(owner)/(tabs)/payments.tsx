import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { EmptyState } from '@/src/components/shared/EmptyState';

export default function PaymentsScreen() {
  // TODO: Fetch payments from API
  const payments: any[] = [];

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      {/* Header */}
      <View className="px-4 pt-4 pb-4 flex-row justify-between items-center">
        <Text className="text-2xl font-bold text-secondary-900">Payments</Text>
      </View>

      {payments.length === 0 ? (
        <EmptyState
          icon={<Ionicons name="wallet-outline" size={48} color="#94a3b8" />}
          title="No Payments"
          description="Payment records will appear here once you start collecting rent"
        />
      ) : (
        <View className="flex-1 px-4">
          {/* Payment list will go here */}
        </View>
      )}
    </SafeAreaView>
  );
}
