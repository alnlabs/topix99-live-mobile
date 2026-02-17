import React, { useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, TouchableOpacity } from 'react-native';
import { useNotificationStore, Notification } from '../store/notificationStore';
import AppList from '../components/common/AppList';
import AppCard from '../components/common/AppCard';
import Typography from '../components/Typography';

const NotificationScreen = () => {
  const { notifications, markAllAsRead, markAsRead, clearAll } = useNotificationStore();

  useEffect(() => {
    // Optionally mark all as read when opening the screen
    // markAllAsRead();
  }, []);

  const renderItem = ({ item }: { item: Notification }) => (
    <AppCard
      style={[styles.card, !item.isRead && styles.unreadCard] as any}
      onPress={() => markAsRead(item.id)}
      padding={12}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.typeBadge, { backgroundColor: getBadgeColor(item.type) }]}>
          <Typography variant="caption" color="#fff" style={styles.badgeText}>
            {item.type.toUpperCase()}
          </Typography>
        </View>
        <Typography variant="caption" color="#999">
          {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Typography>
      </View>
      <Typography variant="h3" style={styles.notifTitle}>{item.title}</Typography>
      <Typography variant="body" color="#666">{item.body}</Typography>
    </AppCard>
  );

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'alert': return '#FF3B30';
      case 'civic': return '#007AFF';
      case 'community': return '#34C759';
      default: return '#999';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Typography variant="h2">Notifications</Typography>
        <TouchableOpacity onPress={clearAll}>
          <Typography variant="caption" color="#007AFF">Clear All</Typography>
        </TouchableOpacity>
      </View>

      <AppList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        isEmpty={notifications.length === 0}
        emptyMessage="No new updates in your area yet."
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  listContent: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
  },
  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  notifTitle: {
    marginBottom: 4,
  },
});

export default NotificationScreen;
