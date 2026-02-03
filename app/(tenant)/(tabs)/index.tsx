import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/src/hooks/useAuth';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { formatCurrency, formatDate, getMonthYear } from '@/src/utils/formatters';

export default function TenantDashboard() {
  const { profile } = useAuth();

  // TODO: Fetch real data from API
  const tenantData = {
    pgName: 'Sample PG',
    roomNumber: '-',
    rentAmount: 0,
    dueDate: new Date().toISOString(),
    status: 'PENDING' as const,
    nextPaymentDate: new Date().toISOString(),
  };

  const statusColors = {
    PENDING: 'warning',
    PAID: 'success',
    OVERDUE: 'danger',
  } as const;

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 pt-4 pb-6">
          <Text className="text-secondary-500">Welcome back,</Text>
          <Text className="text-2xl font-bold text-secondary-900">
            {profile?.full_name || 'Tenant'}
          </Text>
        </View>

        {/* PG Info Card */}
        <View className="px-4 mb-6">
          <Card variant="elevated">
            <View className="flex-row items-center mb-3">
              <View className="w-10 h-10 bg-primary-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="business" size={20} color="#2563eb" />
              </View>
              <View>
                <Text className="text-lg font-semibold text-secondary-900">
                  {tenantData.pgName || 'Not assigned'}
                </Text>
                <Text className="text-secondary-500">
                  Room {tenantData.roomNumber}
                </Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Rent Status Card */}
        <View className="px-4 mb-6">
          <Card variant="elevated" className="bg-primary-600">
            <View className="flex-row justify-between items-start mb-4">
              <View>
                <Text className="text-primary-100 mb-1">
                  {getMonthYear(new Date())} Rent
                </Text>
                <Text className="text-3xl font-bold text-white">
                  {formatCurrency(tenantData.rentAmount)}
                </Text>
              </View>
              <Badge variant={statusColors[tenantData.status]}>
                {tenantData.status}
              </Badge>
            </View>
            <View className="flex-row items-center pt-4 border-t border-primary-500">
              <Ionicons name="calendar-outline" size={16} color="#bfdbfe" />
              <Text className="text-primary-100 ml-2">
                Due: {formatDate(tenantData.dueDate)}
              </Text>
            </View>
          </Card>
        </View>

        {/* Quick Info */}
        <View className="px-4 mb-6">
          <Text className="text-lg font-semibold text-secondary-900 mb-3">
            Quick Info
          </Text>
          <View className="flex-row gap-3">
            <Card variant="outlined" className="flex-1">
              <Ionicons name="calendar" size={24} color="#64748b" />
              <Text className="text-sm text-secondary-500 mt-2">Next Payment</Text>
              <Text className="text-secondary-900 font-medium">
                {formatDate(tenantData.nextPaymentDate)}
              </Text>
            </Card>
            <Card variant="outlined" className="flex-1">
              <Ionicons name="cash" size={24} color="#64748b" />
              <Text className="text-sm text-secondary-500 mt-2">Monthly Rent</Text>
              <Text className="text-secondary-900 font-medium">
                {formatCurrency(tenantData.rentAmount)}
              </Text>
            </Card>
          </View>
        </View>

        {/* Empty state if not assigned to a PG */}
        {!tenantData.pgName && (
          <View className="px-4 mb-6">
            <Card variant="outlined" padding="lg">
              <View className="items-center">
                <View className="w-16 h-16 bg-secondary-100 rounded-full items-center justify-center mb-4">
                  <Ionicons name="home-outline" size={32} color="#64748b" />
                </View>
                <Text className="text-lg font-semibold text-secondary-900 mb-2">
                  Not Assigned to a PG
                </Text>
                <Text className="text-secondary-500 text-center">
                  Contact your PG owner to get assigned to your room
                </Text>
              </View>
            </Card>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
