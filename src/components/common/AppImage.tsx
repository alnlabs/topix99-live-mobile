import React, { useState } from 'react';
import { StyleSheet, View, ActivityIndicator, ViewStyle, ImageStyle } from 'react-native';
import FastImage, { FastImageProps, Source } from 'react-native-fast-image';

interface AppImageProps extends Omit<FastImageProps, 'source'> {
  source: Source | number;
  containerStyle?: ViewStyle;
  imageStyle?: ImageStyle;
  showLoading?: boolean;
}

const AppImage: React.FC<AppImageProps> = ({
  source,
  containerStyle,
  imageStyle,
  showLoading = true,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Handle local images (numbers) vs remote sources
  const imageSource = typeof source === 'number' ? source : (source as Source);

  return (
    <View style={[styles.container, containerStyle]}>
      <FastImage
        {...props}
        source={imageSource}
        style={[styles.image, imageStyle] as any}
        onLoadStart={() => setIsLoading(true)}
        onLoadEnd={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
      />

      {showLoading && isLoading && (
        <View style={styles.overlay}>
          <ActivityIndicator color="#007AFF" />
        </View>
      )}

      {hasError && (
        <View style={[styles.overlay, styles.errorContainer]}>
          {/* Fallback UI can be an icon or placeholder */}
          <View style={styles.placeholder} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(240, 240, 240, 0.5)',
  },
  errorContainer: {
    backgroundColor: '#f8f8f8',
  },
  placeholder: {
    width: 40,
    height: 40,
    backgroundColor: '#ddd',
    borderRadius: 8,
  },
});

export default AppImage;
