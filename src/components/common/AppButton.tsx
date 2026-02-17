import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  ActivityIndicator,
  ViewStyle,
  TextStyle
} from 'react-native';
import Typography from '../Typography';
import Theme from '../../theme/Theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const AppButton: React.FC<AppButtonProps> = ({
  title,
  variant = 'primary',
  loading = false,
  style,
  textStyle,
  disabled,
  ...props
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return { container: styles.secondaryContainer, text: styles.secondaryText };
      case 'outline':
        return { container: styles.outlineContainer, text: styles.outlineText };
      case 'danger':
        return { container: styles.dangerContainer, text: styles.dangerText };
      case 'ghost':
        return { container: styles.ghostContainer, text: styles.ghostText };
      case 'primary':
      default:
        return { container: styles.primaryContainer, text: styles.primaryText };
    }
  };

  const variantStyles = getVariantStyles();
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      {...props}
      style={[
        styles.baseContainer,
        variantStyles.container,
        isDisabled && styles.disabledContainer,
        style
      ]}
      disabled={isDisabled}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' || variant === 'ghost' ? Theme.COLORS.primary : Theme.COLORS.white} />
      ) : (
        <Typography
          variant="button"
          style={[variantStyles.text, textStyle] as any}
        >
          {title}
        </Typography>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseContainer: {
    height: 50,
    borderRadius: Theme.RADII.lg,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Theme.SPACING.xl,
    flexDirection: 'row',
  },
  primaryContainer: {
    backgroundColor: Theme.COLORS.primary,
  },
  primaryText: {
    color: Theme.COLORS.white,
  },
  secondaryContainer: {
    backgroundColor: Theme.COLORS.secondary,
  },
  secondaryText: {
    color: Theme.COLORS.white,
  },
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Theme.COLORS.primary,
  },
  outlineText: {
    color: Theme.COLORS.primary,
  },
  dangerContainer: {
    backgroundColor: Theme.COLORS.danger,
  },
  dangerText: {
    color: Theme.COLORS.white,
  },
  ghostContainer: {
    backgroundColor: 'transparent',
  },
  ghostText: {
    color: Theme.COLORS.primary,
  },
  disabledContainer: {
    opacity: 0.5,
  },
});

export default AppButton;
