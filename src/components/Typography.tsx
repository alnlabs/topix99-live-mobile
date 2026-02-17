import React from 'react';
import { Text, TextStyle, StyleSheet, TextProps } from 'react-native';
import { EnrichedMarkdownText } from 'react-native-enriched-markdown';

type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodyBold'
  | 'caption'
  | 'button';

interface TypographyProps extends TextProps {
  variant?: TypographyVariant;
  style?: TextStyle | TextStyle[];
  color?: string;
  markdown?: string;
}

const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color,
  style,
  children,
  markdown,
  ...props
}) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'h1':
        return styles.h1;
      case 'h2':
        return styles.h2;
      case 'h3':
        return styles.h3;
      case 'bodyBold':
        return styles.bodyBold;
      case 'caption':
        return styles.caption;
      case 'button':
        return styles.button;
      case 'body':
      default:
        return styles.body;
    }
  };

  const variantStyle = getVariantStyle();

  if (markdown) {
    const flattenedStyle = StyleSheet.flatten([variantStyle, color ? { color } : {}, style]);
    return (
      <EnrichedMarkdownText
        markdown={markdown}
        containerStyle={flattenedStyle}
        markdownStyle={{
          paragraph: {
            fontFamily: flattenedStyle.fontFamily,
            fontSize: flattenedStyle.fontSize,
            color: (flattenedStyle.color as string) || color,
          }
        }}
      />
    );
  }

  return (
    <Text
      style={[variantStyle, color ? { color } : {}, style]}
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  h1: {
    fontFamily: 'Outfit-Regular',
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  h2: {
    fontFamily: 'Outfit-Regular',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  h3: {
    fontFamily: 'Outfit-Regular',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  body: {
    fontFamily: 'Inter_28pt-Regular',
    fontSize: 16,
    color: '#444',
  },
  bodyBold: {
    fontFamily: 'Inter_28pt-Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444',
  },
  caption: {
    fontFamily: 'Inter_28pt-Regular',
    fontSize: 12,
    color: '#666',
  },
  button: {
    fontFamily: 'Inter_28pt-Regular',
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default Typography;
