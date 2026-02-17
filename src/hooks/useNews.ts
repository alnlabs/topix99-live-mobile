import { useQuery } from '@tanstack/react-query';
import { newsApi, NewsCategory } from '../api/newsApi';

export const useNews = (category: NewsCategory = 'general', country?: string, language?: string) => {
    return useQuery({
        queryKey: ['news', category, country, language],
        queryFn: () => newsApi.getTopHeadlines(category, country, language),
        staleTime: 30 * 60 * 1000, // 30 minutes
        gcTime: 60 * 60 * 1000, // 1 hour (formerly cacheTime)
    });
};
