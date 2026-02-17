import React from 'react';
import { StyleSheet, View, ViewStyle, TouchableOpacity } from 'react-native';
import Theme from '../../theme/Theme';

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
  padding = Theme.SPACING.lg,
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
    backgroundColor: Theme.COLORS.white,
    borderRadius: Theme.RADII.lg,
    width: '100%',
    borderWidth: 1,
    borderColor: Theme.COLORS.border,
  },
  elevated: {
    ...Theme.SHADOWS.small,
  },
});

export default AppCard;
