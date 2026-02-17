import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, ScrollView, Switch } from 'react-native';
import { useLocationStore } from '../store/locationStore';
import { useAuthStore } from '../store/authStore';
import Typography from '../components/Typography';
import AppCard from '../components/common/AppCard';
import AppButton from '../components/common/AppButton';

const TOPICS = ['Civic Issues', 'Local News', 'Events', 'Business Offers', 'Emergency Alerts'];

const SettingsScreen = () => {
  const { logout } = useAuthStore();
  const { radius, setRadius } = useLocationStore();
  const [selectedTopics, setSelectedTopics] = useState(['Civic Issues', 'Local News']);

  const [notifConfig, setNotifConfig] = useState({
    civic: true,
    alerts: true,
    community: true,
  });

  const toggleTopic = (topic: string) => {
    setSelectedTopics(prev =>
      prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
    );
  };

  const toggleNotif = (key: keyof typeof notifConfig) => {
    setNotifConfig(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Typography variant="h2" style={styles.mainTitle}>Settings</Typography>

        <Typography variant="h3" style={styles.sectionTitle}>Feed Preferences</Typography>
        <AppCard style={styles.card}>
          <Typography variant="bodyBold" style={styles.label}>
            Discovery Radius: {radius < 1000 ? `${radius}m` : `${radius/1000}km`}
          </Typography>
          <View style={styles.radiusRow}>
            {[500, 1000, 3000, 5000].map(r => (
              <AppButton
                key={r}
                title={r < 1000 ? `${r}m` : `${r/1000}k`}
                variant={radius === r ? 'primary' : 'outline'}
                style={styles.radiusBtn}
                textStyle={{ fontSize: 12 }}
                onPress={() => setRadius(r)}
              />
            ))}
          </View>
        </AppCard>

        <Typography variant="h3" style={styles.sectionTitle}>Topics of Interest</Typography>
        <AppCard style={styles.card}>
          <View style={styles.topicContainer}>
            {TOPICS.map(topic => (
              <AppButton
                key={topic}
                title={topic}
                variant={selectedTopics.includes(topic) ? 'primary' : 'ghost'}
                style={[styles.topicChip, selectedTopics.includes(topic) && styles.activeTopicChip] as any}
                textStyle={{ fontSize: 12, color: selectedTopics.includes(topic) ? '#fff' : '#666' }}
                onPress={() => toggleTopic(topic)}
              />
            ))}
          </View>
        </AppCard>

        <Typography variant="h3" style={styles.sectionTitle}>Notifications</Typography>
        <AppCard style={styles.card}>
          <View style={styles.settingRow}>
            <Typography variant="body">Civic Updates</Typography>
            <Switch
              value={notifConfig.civic}
              onValueChange={() => toggleNotif('civic')}
              trackColor={{ true: '#007AFF' }}
            />
          </View>
          <View style={styles.settingRow}>
            <Typography variant="body">Emergency Alerts</Typography>
            <Switch
              value={notifConfig.alerts}
              onValueChange={() => toggleNotif('alerts')}
              trackColor={{ true: '#FF3B30' }}
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.settingRow}>
            <Typography variant="body">Community Mentions</Typography>
            <Switch
              value={notifConfig.community}
              onValueChange={() => toggleNotif('community')}
              trackColor={{ true: '#34C759' }}
            />
          </View>
        </AppCard>

        <AppButton
          title="Logout"
          variant="danger"
          style={styles.logoutBtn}
          onPress={logout}
        />

        <Typography variant="caption" style={styles.versionText}>Version 1.0.42 (Beta)</Typography>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  mainTitle: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
    marginTop: 8,
  },
  card: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 16,
  },
  radiusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  radiusBtn: {
    flex: 1,
    marginHorizontal: 4,
    height: 40,
    paddingHorizontal: 0,
  },
  topicContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  topicChip: {
    height: 36,
    marginHorizontal: 4,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#eee',
  },
  activeTopicChip: {
    borderColor: '#007AFF',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 4,
  },
  logoutBtn: {
    marginTop: 16,
  },
  versionText: {
    textAlign: 'center',
    marginTop: 24,
    color: '#999',
  },
});

export default SettingsScreen;
