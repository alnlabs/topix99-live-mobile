import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Alert, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { summarizeContent } from '../services/AIService';
import Typography from './Typography';
import { useSubscriptionStore } from '../store/subscriptionStore';
import { isFeatureEnabled } from '../config/AppConfig';

interface PostCardProps {
  post: {
    id: string;
    title: string;
    content: string;
    category: string;
    area: string;
    likes_count: number;
    comments_count: number;
  };
}

const PostCard = ({ post }: PostCardProps) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const { toggleBookmark, isBookmarked } = useSubscriptionStore();
  const bookmarked = isBookmarked(post.id);

  const handleSummarize = async () => {
    setIsSummarizing(true);
    try {
      const result = await summarizeContent({ content: post.content });
      setSummary(result);
    } catch (error) {
      Alert.alert('Error', 'Failed to summarize content');
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <View style={styles.card}>
      <Typography variant="caption" style={styles.category}>{post.category}</Typography>
      <Typography variant="h3" style={styles.title}>{post.title}</Typography>
      <Typography variant="body" style={styles.content} markdown={summary || post.content}>
        {summary && <Typography variant="caption" style={styles.aiBadge}> [AI Summary]</Typography>}
      </Typography>

      {isFeatureEnabled('ENABLE_AI_SUMMARIES') && post.category.toLowerCase().includes('news') && !summary && (
        <TouchableOpacity
          style={styles.summarizeBtn}
          onPress={handleSummarize}
          disabled={isSummarizing}
        >
          {isSummarizing ? (
            <ActivityIndicator size="small" color="#007AFF" />
          ) : (
            <Typography variant="caption" style={styles.summarizeBtnText}>✨ AI Summarize</Typography>
          )}
        </TouchableOpacity>
      )}

      <View style={styles.footer}>
        <Typography variant="caption" style={styles.area}>{post.area}</Typography>
        <View style={styles.actions}>
          {isFeatureEnabled('ENABLE_BOOKMARKS') && (
            <TouchableOpacity
              style={[styles.actionButton, bookmarked && styles.bookmarkedBtn] as ViewStyle[]}
              onPress={() => toggleBookmark(post.id)}
            >
              <Typography variant="caption" style={[styles.actionText, bookmarked && styles.bookmarkedText] as TextStyle[]}>
                {bookmarked ? '🔖 Saved' : '🔖 Save'}
              </Typography>
            </TouchableOpacity>
          )}
          {isFeatureEnabled('ENABLE_COMMUNITY') && (
            <>
              <TouchableOpacity style={styles.actionButton}>
                <Typography variant="caption" style={styles.actionText}>👍 {post.likes_count}</Typography>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Typography variant="caption" style={styles.actionText}>💬 {post.comments_count}</Typography>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  category: {
    color: '#007AFF',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  title: {
    color: '#333',
    marginBottom: 8,
  },
  content: {
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  aiBadge: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  summarizeBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#F0F7FF',
    alignSelf: 'flex-start',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#CCE5FF',
  },
  summarizeBtnText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  area: {
    color: '#999',
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 4,
    marginLeft: 8,
    borderRadius: 4,
    backgroundColor: '#f8f8f8',
  },
  actionText: {
    color: '#666',
  },
  bookmarkedBtn: {
    backgroundColor: '#E3F2FD',
  },
  bookmarkedText: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});

export default PostCard;
