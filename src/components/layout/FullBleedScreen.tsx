import { View } from 'react-native';
import { ReactNode } from 'react';

interface FullBleedScreenProps {
  children: ReactNode;
  backgroundColor?: string;
}

export function FullBleedScreen({
  children,
  backgroundColor = 'bg-white',
}: FullBleedScreenProps) {
  return <View className={`flex-1 ${backgroundColor}`}>{children}</View>;
}
