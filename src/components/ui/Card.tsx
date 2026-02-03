import { View, Pressable, ViewProps } from 'react-native';
import { ReactNode } from 'react';

interface CardProps extends ViewProps {
  children: ReactNode;
  variant?: 'default' | 'outlined' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onPress?: () => void;
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  onPress,
  className = '',
  ...props
}: CardProps) {
  const baseStyles = 'rounded-2xl';

  const variantStyles = {
    default: 'bg-white',
    outlined: 'bg-white border border-secondary-200',
    elevated: 'bg-white shadow-md shadow-secondary-200',
  };

  const paddingStyles = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${paddingStyles[padding]} ${className}`;

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        className={`${combinedClassName} active:opacity-80`}
        {...props}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View className={combinedClassName} {...props}>
      {children}
    </View>
  );
}
