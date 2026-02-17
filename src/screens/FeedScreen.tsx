import React, { useState, useLayoutEffect, useCallback } from 'react';
import { StyleSheet, FlatList, ActivityIndicator, View, SafeAreaView, TouchableOpacity, Image, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { isFeatureEnabled } from '../config/AppConfig';
import { usePosts } from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import AdCard from '../components/AdCard';
import Typography from '../components/Typography';
import { useLocationStore } from '../store/locationStore';
import { useAuthStore } from '../store/authStore';
import { useSubscriptionStore } from '../store/subscriptionStore';
import PermissionGate from '../components/PermissionGate';
import Theme from '../theme/Theme';

const LogoImg = require('../assets/images/logo.png');

const FeedScreen = ({ navigation }: any) => {
  const { latitude, longitude, radius, setRadius, fetchCurrentLocation, isFetching: isLocFetching } = useLocationStore();
  const { followedAreas, followArea, unfollowArea } = useSubscriptionStore();

  const isFollowing = followedAreas.some(a =>
    a.latitude === latitude && a.longitude === longitude && a.radius === radius
  );

  const handleFollowToggle = useCallback(() => {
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
  }, [isFollowing, followedAreas, latitude, longitude, radius, followArea, unfollowArea]);
  const { isAdmin, isAuthenticated } = useAuthStore();
  const { data: posts, isLoading, isError, refetch } = usePosts({ lat: latitude, lng: longitude, radius });
  const [setupComplete, setSetupComplete] = useState(false);

  const handleSetupComplete = () => {
    setSetupComplete(true);
    fetchCurrentLocation().catch(console.error);
  };

  const handleLocationPress = useCallback(async () => {
    try {
      await fetchCurrentLocation();
    } catch (err) {
      console.error('Location error:', err);
    }
  }, [fetchCurrentLocation]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => null,
      headerTitle: () => (
        <View style={styles.headerBrand}>
          <Image source={LogoImg} style={styles.miniLogo} resizeMode="contain" />
          <Typography variant="h3" style={styles.headerTitleText}>Topix99 Updates</Typography>
        </View>
      ),
      headerTitleAlign: 'left',
      headerRight: () => (
        <View style={styles.headerRightContainer}>
          <View style={styles.headerActions}>
            {isFeatureEnabled('ENABLE_FOLLOW_AREA') && (
              <TouchableOpacity
                style={styles.headerIconButton}
                onPress={handleFollowToggle}
              >
                <Ionicons
                  name={isFollowing ? "notifications" : "notifications-outline"}
                  size={22}
                  color={isFollowing ? "#34C759" : "#333"}
                />
              </TouchableOpacity>
            )}
            {isAdmin && (
              <TouchableOpacity
                style={styles.headerIconButton}
                onPress={() => navigation.navigate('AdminDashboard')}
              >
                <Ionicons name="shield-checkmark" size={22} color="#333" />
              </TouchableOpacity>
            )}
            {isFeatureEnabled('ENABLE_COMMUNITY') && (
              <TouchableOpacity
                style={styles.headerIconButton}
                onPress={() => isAuthenticated ? navigation.navigate('CreatePost') : navigation.navigate('Login')}
              >
                <Ionicons name="add-circle" size={26} color="#007AFF" />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity
            style={styles.headerLocation}
            onPress={handleLocationPress}
            disabled={isLocFetching}
          >
            <Ionicons name="location" size={20} color="#007AFF" />
            <Typography variant="caption" style={styles.headerLocationText}>
              {isLocFetching ? '...' : `${latitude.toFixed(1)},${longitude.toFixed(1)}`}
            </Typography>
          </TouchableOpacity>
        </View>
      ),
      headerStyle: {
        backgroundColor: '#fff',
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
      },
    });
  }, [navigation, latitude, longitude, isLocFetching, isFollowing, isAdmin, isAuthenticated, handleFollowToggle, handleLocationPress]);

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
                {item < 1000 ? `${item}m` : `${item / 1000}km`}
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
    backgroundColor: Theme.COLORS.gray100,
  },
  header: {
    backgroundColor: Theme.COLORS.white,
    paddingVertical: Theme.SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.COLORS.border,
  },
  headerLocation: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLocationText: {
    marginLeft: Theme.SPACING.xs,
    color: Theme.COLORS.gray600,
    fontSize: Theme.TYPOGRAPHY.size.small,
  },
  headerRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: Theme.SPACING.lg,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Theme.SPACING.sm,
  },
  headerIconButton: {
    padding: Theme.SPACING.sm,
  },
  headerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: Theme.SPACING.sm,
  },
  miniLogo: {
    width: 24,
    height: 24,
    marginRight: Theme.SPACING.sm,
  },
  headerTitleText: {
    fontSize: Theme.TYPOGRAPHY.size.h3,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
    color: Theme.COLORS.textMain,
  },
  radiusList: {
    paddingHorizontal: Theme.SPACING.lg,
  },
  radiusButton: {
    paddingHorizontal: Theme.SPACING.lg,
    paddingVertical: Theme.SPACING.sm,
    borderRadius: Theme.RADII.round,
    backgroundColor: Theme.COLORS.gray200,
    marginRight: Theme.SPACING.sm + 2,
  },
  activeRadius: {
    backgroundColor: Theme.COLORS.primary,
  },
  radiusText: {
    fontSize: Theme.TYPOGRAPHY.size.caption + 2,
    color: Theme.COLORS.gray600,
  },
  activeRadiusText: {
    color: Theme.COLORS.white,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
  },
  listContent: {
    padding: Theme.SPACING.lg,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: Theme.COLORS.danger,
    fontSize: Theme.TYPOGRAPHY.size.body,
  },
});


export default FeedScreen;
