import { View, Text, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/src/hooks/useAuth';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { getInitials, formatPhone } from '@/src/utils/formatters';
import { ROLE_LABELS } from '@/src/constants/roles';

export default function TenantProfileScreen() {
  const { profile, signOut, isLoading } = useAuth();

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: signOut },
      ]
    );
  };

  const menuItems = [
    { icon: 'person-outline', label: 'Edit Profile', onPress: () => {} },
    { icon: 'notifications-outline', label: 'Notifications', onPress: () => {} },
    { icon: 'help-circle-outline', label: 'Help & Support', onPress: () => {} },
    { icon: 'document-text-outline', label: 'Terms of Service', onPress: () => {} },
    { icon: 'shield-outline', label: 'Privacy Policy', onPress: () => {} },
  ];

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      <View className="flex-1 px-4 pt-4">
        {/* Header */}
        <Text className="text-2xl font-bold text-secondary-900 mb-6">Profile</Text>

        {/* Profile Card */}
        <Card variant="elevated" className="mb-6">
          <View className="flex-row items-center">
            <View className="w-16 h-16 bg-primary-100 rounded-full items-center justify-center">
              <Text className="text-xl font-bold text-primary-600">
                {profile?.full_name ? getInitials(profile.full_name) : '?'}
              </Text>
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-lg font-semibold text-secondary-900">
                {profile?.full_name || 'User'}
              </Text>
              <Text className="text-secondary-500">
                {profile?.phone ? formatPhone(profile.phone) : ''}
              </Text>
              <View className="mt-1 flex-row items-center">
                <View className="bg-primary-100 px-2 py-0.5 rounded">
                  <Text className="text-primary-700 text-xs font-medium">
                    {profile?.role ? ROLE_LABELS[profile.role] : 'User'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </Card>

        {/* Menu Items */}
        <Card variant="elevated" padding="none" className="mb-6">
          {menuItems.map((item, index) => (
            <Pressable
              key={item.label}
              onPress={item.onPress}
              className={`flex-row items-center px-4 py-4 ${
                index < menuItems.length - 1 ? 'border-b border-secondary-100' : ''
              }`}
            >
              <Ionicons
                name={item.icon as any}
                size={22}
                color="#64748b"
              />
              <Text className="flex-1 ml-3 text-secondary-700 font-medium">
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
            </Pressable>
          ))}
        </Card>

        {/* Sign Out */}
        <Button
          onPress={handleSignOut}
          variant="outline"
          fullWidth
          loading={isLoading}
        >
          Sign Out
        </Button>

        {/* Version */}
        <Text className="text-secondary-400 text-center mt-6 text-sm">
          StayWise v1.0.0
        </Text>
      </View>
    </SafeAreaView>
  );
}
