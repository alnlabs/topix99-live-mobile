import React, { useState } from 'react';
import { StyleSheet, FlatList, ActivityIndicator, View, SafeAreaView, TouchableOpacity, Image, Alert } from 'react-native';
import { isFeatureEnabled } from '../config/AppConfig';
import { usePosts } from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import AdCard from '../components/AdCard';
import Typography from '../components/Typography';
import { useLocationStore } from '../store/locationStore';
import { useAuthStore } from '../store/authStore';
import { useSubscriptionStore } from '../store/subscriptionStore';
import PermissionGate from '../components/PermissionGate';

const LogoImg = require('../assets/images/logo.png');

const FeedScreen = ({ navigation }: any) => {
  const { latitude, longitude, radius, setRadius, fetchCurrentLocation, isFetching: isLocFetching } = useLocationStore();
  const { followedAreas, followArea, unfollowArea } = useSubscriptionStore();

  const isFollowing = followedAreas.some(a =>
    a.latitude === latitude && a.longitude === longitude && a.radius === radius
  );

  const handleFollowToggle = () => {
    if (isFollowing) {
      const area = followedAreas.find(a =>
        a.latitude === latitude && a.longitude === longitude && a.radius === radius
      );
      if (area) unfollowArea(area.id);
    } else {
      followArea({
        name: `Area near ${latitude.toFixed(2)}, ${longitude.toFixed(2)}`,
        latitude,
        longitude,
        radius
      });
      Alert.alert('Success', 'You are now following this area! You will get prioritized updates.');
    }
  };
  const isAdmin = useAuthStore((state) => state.isAdmin);
  const { data: posts, isLoading, isError, refetch } = usePosts({ lat: latitude, lng: longitude, radius });
  const [setupComplete, setSetupComplete] = useState(false);

  const handleSetupComplete = () => {
    setSetupComplete(true);
    fetchCurrentLocation().catch(console.error);
  };

  const radii = [500, 1000, 3000, 5000];

  if (!setupComplete) {
    return <PermissionGate onComplete={handleSetupComplete} />;
  }

  if (isLoading || isLocFetching) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        {isLocFetching && (
          <Typography variant="caption" style={{ marginTop: 12 }}>Fetching your location...</Typography>
        )}
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Typography color="red">Failed to load posts</Typography>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerBrand}>
            <Image source={LogoImg} style={styles.miniLogo} resizeMode="contain" />
            <Typography variant="h3" style={styles.headerTitle}>Near Me</Typography>
          </View>
          <View style={styles.actions}>
            {isFeatureEnabled('ENABLE_FOLLOW_AREA') && (
              <TouchableOpacity
                style={[styles.createButton, { backgroundColor: isFollowing ? '#34C759' : '#007AFF', marginRight: 8 }]}
                onPress={handleFollowToggle}
              >
                <Typography variant="caption" color="#fff" style={{ fontWeight: 'bold' }}>
                  {isFollowing ? '🔔 Following' : '🔔 Follow Area'}
                </Typography>
              </TouchableOpacity>
            )}
            {isFeatureEnabled('ENABLE_COMMUNITY') && (
              <>
                {isAdmin && (
                  <TouchableOpacity
                    style={[styles.createButton, { backgroundColor: '#333', marginRight: 8 }]}
                    onPress={() => navigation.navigate('AdminDashboard')}
                  >
                    <Typography variant="caption" color="#fff" style={{ fontWeight: 'bold' }}>Admin</Typography>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={styles.createButton}
                  onPress={() => navigation.navigate('CreatePost')}
                >
                  <Typography variant="caption" color="#fff" style={{ fontWeight: 'bold' }}>+ Post</Typography>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
        <FlatList
          horizontal
          data={radii}
          keyExtractor={(item) => item.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.radiusButton, radius === item && styles.activeRadius]}
              onPress={() => setRadius(item)}
            >
              <Typography
                variant="caption"
                color={radius === item ? '#fff' : '#666'}
                style={radius === item ? { fontWeight: 'bold' } : undefined}
              >
                {item < 1000 ? `${item}m` : `${item/1000}km`}
              </Typography>
            </TouchableOpacity>
          )}
          showsHorizontalScrollIndicator={false}
          style={styles.radiusList}
        />
      </View>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <>
            <PostCard post={item} />
            {(index + 1) % 3 === 0 && <AdCard />}
          </>
        )}
        contentContainerStyle={styles.listContent}
        onRefresh={refetch}
        refreshing={isLoading}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  headerTitle: {
    color: '#333',
  },
  headerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniLogo: {
    width: 30,
    height: 30,
    marginRight: 8,
  },
  actions: {
    flexDirection: 'row',
  },
  createButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  createButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  radiusList: {
    paddingHorizontal: 16,
  },
  radiusButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  activeRadius: {
    backgroundColor: '#007AFF',
  },
  radiusText: {
    fontSize: 14,
    color: '#666',
  },
  activeRadiusText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
});

export default FeedScreen;
