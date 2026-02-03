import { View, Text, Pressable, ScrollView } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { createTenantSchema, CreateTenantInput } from '@/src/schemas/tenant.schema';

export default function AddTenantModal() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateTenantInput>({
    resolver: zodResolver(createTenantSchema),
    defaultValues: {
      pg_id: '', // TODO: Select from available PGs
      full_name: '',
      phone: '',
      email: '',
      rent_amount: 0,
      deposit_amount: 0,
      rent_due_day: 1,
    },
  });

  const onSubmit = async (data: CreateTenantInput) => {
    try {
      setIsSubmitting(true);
      setError(null);
      // TODO: Call API to create tenant
      console.log('Creating tenant:', data);
      router.back();
    } catch (err: any) {
      setError(err.message || 'Failed to add tenant');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-secondary-100">
        <Pressable onPress={() => router.back()}>
          <Ionicons name="close" size={28} color="#334155" />
        </Pressable>
        <Text className="text-lg font-semibold text-secondary-900">Add Tenant</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        <View className="py-6">
          {/* TODO: PG Selector */}
          <View className="mb-4 p-4 bg-secondary-50 rounded-xl border border-secondary-200">
            <Text className="text-secondary-500 text-sm">Select PG (Coming Soon)</Text>
            <Text className="text-secondary-700 font-medium">First add a PG property</Text>
          </View>

          {/* Full Name */}
          <View className="mb-4">
            <Controller
              control={control}
              name="full_name"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Full Name"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Tenant's full name"
                  autoCapitalize="words"
                  error={errors.full_name?.message}
                />
              )}
            />
          </View>

          {/* Phone */}
          <View className="mb-4">
            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Phone Number"
                  value={value}
                  onChangeText={onChange}
                  placeholder="10-digit phone number"
                  keyboardType="phone-pad"
                  maxLength={10}
                  error={errors.phone?.message}
                />
              )}
            />
          </View>

          {/* Email */}
          <View className="mb-4">
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Email (optional)"
                  value={value || ''}
                  onChangeText={onChange}
                  placeholder="Email address"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              )}
            />
          </View>

          {/* Rent Amount */}
          <View className="mb-4">
            <Controller
              control={control}
              name="rent_amount"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Monthly Rent"
                  value={value ? String(value) : ''}
                  onChangeText={(text) => onChange(Number(text) || 0)}
                  placeholder="0"
                  keyboardType="numeric"
                  prefix="₹"
                  error={errors.rent_amount?.message}
                />
              )}
            />
          </View>

          {/* Deposit Amount */}
          <View className="mb-4">
            <Controller
              control={control}
              name="deposit_amount"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Security Deposit"
                  value={value ? String(value) : ''}
                  onChangeText={(text) => onChange(Number(text) || 0)}
                  placeholder="0"
                  keyboardType="numeric"
                  prefix="₹"
                />
              )}
            />
          </View>

          {/* Rent Due Day */}
          <View className="mb-4">
            <Controller
              control={control}
              name="rent_due_day"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Rent Due Day (1-28)"
                  value={value ? String(value) : '1'}
                  onChangeText={(text) => {
                    const num = Number(text) || 1;
                    onChange(Math.min(28, Math.max(1, num)));
                  }}
                  placeholder="1"
                  keyboardType="numeric"
                  maxLength={2}
                />
              )}
            />
          </View>

          {error && (
            <Text className="text-danger-500 text-center mb-4">{error}</Text>
          )}
        </View>
      </ScrollView>

      {/* Footer */}
      <View className="px-4 py-4 border-t border-secondary-100">
        <Button
          onPress={handleSubmit(onSubmit)}
          fullWidth
          size="lg"
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          Add Tenant
        </Button>
      </View>
    </SafeAreaView>
  );
}
