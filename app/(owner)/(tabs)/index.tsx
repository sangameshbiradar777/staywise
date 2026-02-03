import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/src/hooks/useAuth';
import { Card } from '@/src/components/ui/Card';
import { formatCurrency } from '@/src/utils/formatters';

export default function OwnerDashboard() {
  const { profile } = useAuth();

  // TODO: Fetch real data from API
  const stats = {
    totalPgs: 0,
    totalBeds: 0,
    occupiedBeds: 0,
    pendingPayments: 0,
    totalCollection: 0,
    openComplaints: 0,
  };

  const occupancyRate = stats.totalBeds > 0
    ? Math.round((stats.occupiedBeds / stats.totalBeds) * 100)
    : 0;

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 pt-4 pb-6">
          <Text className="text-secondary-500">Welcome back,</Text>
          <Text className="text-2xl font-bold text-secondary-900">
            {profile?.full_name || 'Owner'}
          </Text>
        </View>

        {/* Quick Stats */}
        <View className="px-4 mb-6">
          <View className="flex-row gap-3">
            <Card variant="elevated" className="flex-1">
              <Text className="text-secondary-500 text-sm mb-1">Total PGs</Text>
              <Text className="text-2xl font-bold text-secondary-900">
                {stats.totalPgs}
              </Text>
            </Card>
            <Card variant="elevated" className="flex-1">
              <Text className="text-secondary-500 text-sm mb-1">Occupancy</Text>
              <Text className="text-2xl font-bold text-primary-600">
                {occupancyRate}%
              </Text>
              <Text className="text-xs text-secondary-400">
                {stats.occupiedBeds}/{stats.totalBeds} beds
              </Text>
            </Card>
          </View>
        </View>

        {/* Collection Card */}
        <View className="px-4 mb-6">
          <Card variant="elevated" className="bg-primary-600">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-primary-100 mb-1">This Month's Collection</Text>
                <Text className="text-3xl font-bold text-white">
                  {formatCurrency(stats.totalCollection)}
                </Text>
              </View>
              <View className="w-12 h-12 bg-primary-500 rounded-full items-center justify-center">
                <Ionicons name="trending-up" size={24} color="white" />
              </View>
            </View>
            <View className="flex-row mt-4 pt-4 border-t border-primary-500">
              <View className="flex-1">
                <Text className="text-primary-200 text-sm">Pending</Text>
                <Text className="text-white font-semibold">
                  {stats.pendingPayments} payments
                </Text>
              </View>
              <View className="flex-1">
                <Text className="text-primary-200 text-sm">Complaints</Text>
                <Text className="text-white font-semibold">
                  {stats.openComplaints} open
                </Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Quick Actions */}
        <View className="px-4 mb-6">
          <Text className="text-lg font-semibold text-secondary-900 mb-3">
            Quick Actions
          </Text>
          <View className="flex-row flex-wrap gap-3">
            <Pressable
              onPress={() => router.push('/(modals)/add-pg')}
              className="flex-row items-center bg-white px-4 py-3 rounded-xl border border-secondary-200"
            >
              <Ionicons name="add-circle-outline" size={20} color="#2563eb" />
              <Text className="text-secondary-700 ml-2 font-medium">Add PG</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push('/(modals)/add-tenant')}
              className="flex-row items-center bg-white px-4 py-3 rounded-xl border border-secondary-200"
            >
              <Ionicons name="person-add-outline" size={20} color="#2563eb" />
              <Text className="text-secondary-700 ml-2 font-medium">Add Tenant</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push('/(owner)/(tabs)/payments')}
              className="flex-row items-center bg-white px-4 py-3 rounded-xl border border-secondary-200"
            >
              <Ionicons name="cash-outline" size={20} color="#2563eb" />
              <Text className="text-secondary-700 ml-2 font-medium">Record Payment</Text>
            </Pressable>
          </View>
        </View>

        {/* Empty State for new users */}
        {stats.totalPgs === 0 && (
          <View className="px-4 mb-6">
            <Card variant="outlined" padding="lg">
              <View className="items-center">
                <View className="w-16 h-16 bg-primary-100 rounded-full items-center justify-center mb-4">
                  <Text className="text-3xl">🏠</Text>
                </View>
                <Text className="text-lg font-semibold text-secondary-900 mb-2">
                  Add your first PG
                </Text>
                <Text className="text-secondary-500 text-center mb-4">
                  Get started by adding your first PG property to manage
                </Text>
                <Pressable
                  onPress={() => router.push('/(modals)/add-pg')}
                  className="bg-primary-600 px-6 py-3 rounded-xl"
                >
                  <Text className="text-white font-semibold">Add PG Property</Text>
                </Pressable>
              </View>
            </Card>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
