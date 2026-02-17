import React from 'react';
import { StyleSheet, View, ViewStyle, TouchableOpacity } from 'react-native';

interface AppCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  padding?: number;
  elevated?: boolean;
}

const AppCard: React.FC<AppCardProps> = ({
  children,
  style,
  onPress,
  padding = 16,
  elevated = true,
}) => {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      style={[
        styles.card,
        elevated && styles.elevated,
        { padding },
        style
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {children}
    </Container>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '100%',
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
});

export default AppCard;
