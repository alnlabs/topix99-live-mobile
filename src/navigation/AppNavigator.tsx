import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { isFeatureEnabled } from '../config/AppConfig';

import LoginScreen from '../screens/LoginScreen';
import FeedScreen from '../screens/FeedScreen';
import CreatePostScreen from '../screens/CreatePostScreen';
import AdminDashboardScreen from '../screens/AdminDashboardScreen';
import SourceManagementScreen from '../screens/SourceManagementScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NotificationScreen from '../screens/NotificationScreen';
import NewsScreen from '../screens/NewsScreen';
import ExploreScreen from '../screens/ExploreScreen';
import Theme from '../theme/Theme';

import { useAuthStore } from '../store/authStore';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: Theme.COLORS.primary,
        tabBarInactiveTintColor: Theme.COLORS.gray500,
        headerStyle: {
          backgroundColor: Theme.COLORS.white,
        },
        headerTitleStyle: {
          fontFamily: Theme.TYPOGRAPHY.fontFamily.heading,
          fontSize: Theme.TYPOGRAPHY.size.h3,
        }
      }}
    >
      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{
          title: 'Updates',
          tabBarLabel: 'Updates',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      {isFeatureEnabled('ENABLE_NEWS') && (
        <Tab.Screen
          name="News"
          component={NewsScreen}
          options={{
            title: 'News Feed',
            tabBarLabel: 'News',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="newspaper-outline" size={size} color={color} />
            ),
          }}
        />
      )}
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          title: 'Explore',
          tabBarLabel: 'Explore',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass-outline" size={size} color={color} />
          ),
        }}
      />
      {isFeatureEnabled('ENABLE_NOTIFICATIONS') && (
        <Tab.Screen
          name="Notifications"
          component={NotificationScreen}
          options={{
            title: 'Notifications',
            tabBarLabel: 'Notifications',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="notifications-outline" size={size} color={color} />
            ),
          }}
        />
      )}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'My Profile',
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  const isAdmin = useAuthStore((state) => state.isAdmin);

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Theme.COLORS.white,
        },
        headerTitleStyle: {
          fontFamily: Theme.TYPOGRAPHY.fontFamily.heading,
          fontSize: Theme.TYPOGRAPHY.size.h3,
        },
        headerTintColor: Theme.COLORS.textMain,
      }}
    >
      <Stack.Screen
        name="Main"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CreatePost"
        component={CreatePostScreen}
        options={{ title: 'Create Update' }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
      {isAdmin && (
        <>
          <Stack.Screen
            name="AdminDashboard"
            component={AdminDashboardScreen}
            options={{ title: 'Moderation Console' }}
          />
          <Stack.Screen
            name="SourceManagement"
            component={SourceManagementScreen}
            options={{ title: 'News Sources' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
