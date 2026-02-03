import { View, Text, Pressable } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/src/components/ui/Button';
import { useAuth } from '@/src/hooks/useAuth';
import { UserRole } from '@/src/types/auth.types';
import { ROLE_LABELS, ROLE_DESCRIPTIONS, ROLE_ROUTES } from '@/src/constants/roles';

const roles: UserRole[] = ['OWNER', 'TENANT'];

const roleIcons: Record<UserRole, string> = {
  OWNER: '🏢',
  MANAGER: '👔',
  TENANT: '🏠',
};

export default function SelectRoleScreen() {
  const { updateRole, isLoading, profile } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = async () => {
    if (!selectedRole) return;

    try {
      setError(null);
      await updateRole(selectedRole);
      const route = ROLE_ROUTES[selectedRole];
      router.replace(route as any);
    } catch (err: any) {
      setError(err.message || 'Failed to set role. Please try again.');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6">
        {/* Header */}
        <View className="pt-4 pb-8">
          <Text className="text-2xl font-bold text-secondary-900 mb-2">
            How will you use StayWise?
          </Text>
          <Text className="text-secondary-500">
            Choose your role to personalize your experience
          </Text>
        </View>

        {/* Role Cards */}
        <View className="flex-1">
          {roles.map((role) => (
            <Pressable
              key={role}
              onPress={() => setSelectedRole(role)}
              className={`flex-row items-center p-5 rounded-2xl border-2 mb-4 ${
                selectedRole === role
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-secondary-200 bg-white'
              }`}
            >
              <View className="w-14 h-14 bg-secondary-100 rounded-full items-center justify-center mr-4">
                <Text className="text-3xl">{roleIcons[role]}</Text>
              </View>
              <View className="flex-1">
                <Text
                  className={`text-lg font-semibold mb-1 ${
                    selectedRole === role
                      ? 'text-primary-700'
                      : 'text-secondary-900'
                  }`}
                >
                  {ROLE_LABELS[role]}
                </Text>
                <Text className="text-secondary-500 text-sm">
                  {ROLE_DESCRIPTIONS[role]}
                </Text>
              </View>
              <View
                className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                  selectedRole === role
                    ? 'border-primary-500 bg-primary-500'
                    : 'border-secondary-300'
                }`}
              >
                {selectedRole === role && (
                  <Ionicons name="checkmark" size={16} color="white" />
                )}
              </View>
            </Pressable>
          ))}

          {error && (
            <Text className="text-danger-500 text-sm mt-4 text-center">
              {error}
            </Text>
          )}
        </View>

        {/* Footer */}
        <View className="pb-6">
          <Button
            onPress={handleContinue}
            fullWidth
            size="lg"
            loading={isLoading}
            disabled={!selectedRole || isLoading}
          >
            Continue
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}
