import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { EmptyState } from '@/src/components/shared/EmptyState';

export default function ComplaintsScreen() {
  // TODO: Fetch complaints from API
  const complaints: any[] = [];

  const handleNewComplaint = () => {
    // TODO: Open new complaint modal
  };

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      {/* Header */}
      <View className="px-4 pt-4 pb-4 flex-row justify-between items-center">
        <Text className="text-2xl font-bold text-secondary-900">Complaints</Text>
        <Pressable
          onPress={handleNewComplaint}
          className="flex-row items-center bg-primary-600 px-4 py-2 rounded-xl"
        >
          <Ionicons name="add" size={20} color="white" />
          <Text className="text-white font-medium ml-1">New</Text>
        </Pressable>
      </View>

      {complaints.length === 0 ? (
        <EmptyState
          icon={<Ionicons name="chatbox-outline" size={48} color="#94a3b8" />}
          title="No Complaints"
          description="Raise a complaint if you have any issues with your PG"
          actionLabel="Raise Complaint"
          onAction={handleNewComplaint}
        />
      ) : (
        <View className="flex-1 px-4">
          {/* Complaints list will go here */}
        </View>
      )}
    </SafeAreaView>
  );
}
