import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Alert, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { summarizeContent } from '../services/AIService';
import Typography from './Typography';
import { useSubscriptionStore } from '../store/subscriptionStore';
import { isFeatureEnabled } from '../config/AppConfig';
import Theme from '../theme/Theme';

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
    } catch {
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
            <ActivityIndicator size="small" color={Theme.COLORS.primary} />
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
    backgroundColor: Theme.COLORS.white,
    borderRadius: Theme.RADII.lg,
    padding: Theme.SPACING.lg,
    marginBottom: Theme.SPACING.lg,
    ...Theme.SHADOWS.small,
  },
  category: {
    color: Theme.COLORS.primary,
    marginBottom: Theme.SPACING.xs,
    textTransform: 'uppercase',
  },
  title: {
    color: Theme.COLORS.textMain,
    marginBottom: Theme.SPACING.sm,
  },
  content: {
    color: Theme.COLORS.gray600,
    lineHeight: 20,
    marginBottom: Theme.SPACING.md,
  },
  aiBadge: {
    color: Theme.COLORS.primary,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
  },
  summarizeBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Theme.RADII.sm + 2,
    backgroundColor: Theme.COLORS.primaryLight,
    alignSelf: 'flex-start',
    marginBottom: Theme.SPACING.md,
    borderWidth: 1,
    borderColor: '#CCE5FF', // A lighter version of primary, can keep or add to theme
  },
  summarizeBtnText: {
    color: Theme.COLORS.primary,
    fontWeight: Theme.TYPOGRAPHY.weight.medium,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Theme.COLORS.gray200,
    paddingTop: Theme.SPACING.md,
  },
  area: {
    color: Theme.COLORS.textMuted,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: Theme.SPACING.xs,
    marginLeft: Theme.SPACING.sm,
    borderRadius: Theme.RADII.sm,
    backgroundColor: Theme.COLORS.gray100,
  },
  actionText: {
    color: Theme.COLORS.gray600,
  },
  bookmarkedBtn: {
    backgroundColor: Theme.COLORS.primaryLight,
  },
  bookmarkedText: {
    color: Theme.COLORS.primary,
    fontWeight: Theme.TYPOGRAPHY.weight.bold,
  },
});

export default PostCard;
