import React from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import { useLocationStore } from '../store/locationStore';
import { usePosts } from '../hooks/usePosts';

const MapScreen = () => {
  const { latitude, longitude, radius } = useLocationStore();
  const { data: posts } = usePosts({ lat: latitude, lng: longitude, radius });

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker
          coordinate={{ latitude, longitude }}
          title="Current Position"
          pinColor="blue"
        />

        <Circle
          center={{ latitude, longitude }}
          radius={radius}
          fillColor="rgba(0, 122, 255, 0.1)"
          strokeColor="rgba(0, 122, 255, 0.3)"
        />

        {posts?.map(post => (
          <Marker
            key={post.id}
            coordinate={{ latitude: post.latitude, longitude: post.longitude }}
            title={post.title}
            description={post.category}
          />
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default MapScreen;
