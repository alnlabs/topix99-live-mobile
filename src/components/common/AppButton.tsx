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
        <ActivityIndicator color={variant === 'outline' || variant === 'ghost' ? '#007AFF' : '#fff'} />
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
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    flexDirection: 'row',
  },
  primaryContainer: {
    backgroundColor: '#007AFF',
  },
  primaryText: {
    color: '#fff',
  },
  secondaryContainer: {
    backgroundColor: '#333',
  },
  secondaryText: {
    color: '#fff',
  },
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  outlineText: {
    color: '#007AFF',
  },
  dangerContainer: {
    backgroundColor: '#FF3B30',
  },
  dangerText: {
    color: '#fff',
  },
  ghostContainer: {
    backgroundColor: 'transparent',
  },
  ghostText: {
    color: '#007AFF',
  },
  disabledContainer: {
    opacity: 0.5,
  },
});

export default AppButton;
