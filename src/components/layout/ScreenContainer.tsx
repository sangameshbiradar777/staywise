import { View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ReactNode } from 'react';

interface ScreenContainerProps {
  children: ReactNode;
  scrollable?: boolean;
  safeArea?: boolean;
  padding?: boolean;
  keyboardAvoiding?: boolean;
  backgroundColor?: string;
}

export function ScreenContainer({
  children,
  scrollable = true,
  safeArea = true,
  padding = true,
  keyboardAvoiding = true,
  backgroundColor = 'bg-secondary-50',
}: ScreenContainerProps) {
  const paddingClass = padding ? 'px-4' : '';

  const content = scrollable ? (
    <ScrollView
      className={`flex-1 ${paddingClass}`}
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View className={`flex-1 ${paddingClass}`}>{children}</View>
  );

  const keyboardContent = keyboardAvoiding ? (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      {content}
    </KeyboardAvoidingView>
  ) : (
    content
  );

  if (safeArea) {
    return (
      <SafeAreaView className={`flex-1 ${backgroundColor}`}>
        {keyboardContent}
      </SafeAreaView>
    );
  }

  return <View className={`flex-1 ${backgroundColor}`}>{keyboardContent}</View>;
}
