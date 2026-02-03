import { View, Text, Pressable, ScrollView } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { createPgSchema, CreatePgInput } from '@/src/schemas/pg.schema';

export default function AddPgModal() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePgInput>({
    resolver: zodResolver(createPgSchema),
    defaultValues: {
      name: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      phone: '',
      email: '',
    },
  });

  const onSubmit = async (data: CreatePgInput) => {
    try {
      setIsSubmitting(true);
      setError(null);
      // TODO: Call API to create PG
      console.log('Creating PG:', data);
      router.back();
    } catch (err: any) {
      setError(err.message || 'Failed to create PG');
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
        <Text className="text-lg font-semibold text-secondary-900">Add PG Property</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        <View className="py-6">
          {/* PG Name */}
          <View className="mb-4">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="PG Name"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter PG name"
                  error={errors.name?.message}
                />
              )}
            />
          </View>

          {/* Address */}
          <View className="mb-4">
            <Controller
              control={control}
              name="address"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Address"
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter full address"
                  multiline
                  numberOfLines={3}
                  error={errors.address?.message}
                />
              )}
            />
          </View>

          {/* City and State */}
          <View className="flex-row gap-3 mb-4">
            <View className="flex-1">
              <Controller
                control={control}
                name="city"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label="City"
                    value={value}
                    onChangeText={onChange}
                    placeholder="City"
                    error={errors.city?.message}
                  />
                )}
              />
            </View>
            <View className="flex-1">
              <Controller
                control={control}
                name="state"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label="State"
                    value={value}
                    onChangeText={onChange}
                    placeholder="State"
                    error={errors.state?.message}
                  />
                )}
              />
            </View>
          </View>

          {/* Pincode */}
          <View className="mb-4">
            <Controller
              control={control}
              name="pincode"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Pincode"
                  value={value}
                  onChangeText={onChange}
                  placeholder="6-digit pincode"
                  keyboardType="numeric"
                  maxLength={6}
                  error={errors.pincode?.message}
                />
              )}
            />
          </View>

          {/* Phone (optional) */}
          <View className="mb-4">
            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Phone (optional)"
                  value={value || ''}
                  onChangeText={onChange}
                  placeholder="PG contact number"
                  keyboardType="phone-pad"
                />
              )}
            />
          </View>

          {/* Email (optional) */}
          <View className="mb-4">
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Email (optional)"
                  value={value || ''}
                  onChangeText={onChange}
                  placeholder="PG email address"
                  keyboardType="email-address"
                  autoCapitalize="none"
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
          Add PG Property
        </Button>
      </View>
    </SafeAreaView>
  );
}
