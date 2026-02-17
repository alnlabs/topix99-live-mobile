import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, Modal, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { useAuthStore } from '../store/authStore';
import PostCard from '../components/PostCard';
import Typography from '../components/Typography';
import AppImage from '../components/common/AppImage';
import AppList from '../components/common/AppList';
import AppCard from '../components/common/AppCard';
import AppButton from '../components/common/AppButton';
import AppInput from '../components/common/AppInput';
import { useSubscriptionStore } from '../store/subscriptionStore';
import { usePosts } from '../hooks/usePosts';
import { useLocationStore } from '../store/locationStore';

const ProfileScreen = () => {
  const { user, updateUser } = useAuthStore();
  const { bookmarkedPostIds } = useSubscriptionStore();
  const { latitude, longitude, radius } = useLocationStore();
  const { data: allPosts } = usePosts({ lat: latitude, lng: longitude, radius });

  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts');
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editBio, setEditBio] = useState(user?.bio || 'Living in Hyderabad | Community Watcher');

  const savedPosts = allPosts?.filter((p: any) => bookmarkedPostIds.includes(p.id)) || [];

  const handleSaveProfile = () => {
    updateUser({ name: editName, bio: editBio });
    setEditModalVisible(false);
  };

  // Mock user posts
  const MOCK_USER_POSTS = [
    {
      id: '101',
      title: 'Broken streetlight on 5th Ave',
      content: 'The streetlight has been out for three days. It is very dark at night.',
      category: 'Civic Updates',
      area: 'Jubilee Hills',
      likes_count: 5,
      comments_count: 1,
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <AppImage
          source={{ uri: `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=007AFF&color=fff&size=200` }}
          containerStyle={styles.avatarContainer}
        />
        <Typography variant="h2" style={styles.userName}>{user?.name || 'User'}</Typography>
        <Typography variant="body" style={styles.userBio}>{user?.bio || editBio}</Typography>

        <AppButton
          title="Edit Profile"
          variant="outline"
          style={styles.editBtn}
          onPress={() => setEditModalVisible(true)}
        />
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'posts' && styles.activeTab] as ViewStyle[]}
          onPress={() => setActiveTab('posts')}
        >
          <Typography variant="caption" style={[styles.tabText, activeTab === 'posts' && styles.activeTabText] as TextStyle[]}>
            My Updates
          </Typography>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'saved' && styles.activeTab] as ViewStyle[]}
          onPress={() => setActiveTab('saved')}
        >
          <Typography variant="caption" style={[styles.tabText, activeTab === 'saved' && styles.activeTabText] as TextStyle[]}>
            Saved
          </Typography>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <AppList
          data={activeTab === 'posts' ? MOCK_USER_POSTS : savedPosts}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item }: { item: any }) => <PostCard post={item} />}
          isEmpty={(activeTab === 'posts' ? MOCK_USER_POSTS : savedPosts).length === 0}
          emptyMessage={activeTab === 'posts' ? "You haven't posted any updates yet." : "No saved posts yet."}
          contentContainerStyle={styles.listContent}
        />
      </View>

      <Modal visible={isEditModalVisible} animationType="slide" transparent={false}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Typography variant="h2">Edit Profile</Typography>
            <AppButton title="Cancel" variant="ghost" onPress={() => setEditModalVisible(false)} />
          </View>

          <View style={styles.modalBody}>
            <AppInput
              label="Display Name"
              value={editName}
              onChangeText={setEditName}
              placeholder="Enter your name"
            />
            <AppInput
              label="Bio"
              value={editBio}
              onChangeText={setEditBio}
              placeholder="Tell us about yourself"
              multiline
            />

            <AppButton
              title="Save Changes"
              style={styles.saveBtn}
              onPress={handleSaveProfile}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#E3F2FD',
  },
  userName: {
    marginBottom: 4,
  },
  userBio: {
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  editBtn: {
    height: 40,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  tabText: {
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  sectionTitle: {
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalBody: {
    padding: 20,
  },
  saveBtn: {
    marginTop: 20,
  },
});

export default ProfileScreen;
