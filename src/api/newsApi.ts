import axios from 'axios';
import { APP_CONFIG } from '../config/AppConfig';

export interface NewsArticle {
    title: string;
    description: string;
    content: string;
    url: string;
    image: string | null;
    publishedAt: string;
    source: {
        name: string;
        url: string;
    };
}

export interface NewsResponse {
    totalArticles: number;
    articles: NewsArticle[];
}

export type NewsCategory = 'general' | 'business' | 'technology' | 'sports' | 'entertainment' | 'health' | 'science';

const newsApiClient = axios.create({
    baseURL: APP_CONFIG.NEWS_API.BASE_URL,
    params: {
        apikey: APP_CONFIG.NEWS_API.API_KEY,
        lang: APP_CONFIG.NEWS_API.DEFAULT_LANGUAGE,
    },
});

export const newsApi = {
    /**
     * Get top headlines by category
     */
    getTopHeadlines: async (category?: NewsCategory, country?: string, language?: string): Promise<NewsResponse> => {
        const response = await newsApiClient.get('/top-headlines', {
            params: {
                category: category || 'general',
                country: country || APP_CONFIG.NEWS_API.DEFAULT_COUNTRY,
                lang: language || APP_CONFIG.NEWS_API.DEFAULT_LANGUAGE,
                max: 10,
            },
        });
        return response.data;
    },

    /**
     * Search news articles
     */
    searchNews: async (query: string, language?: string): Promise<NewsResponse> => {
        const response = await newsApiClient.get('/search', {
            params: {
                q: query,
                lang: language || APP_CONFIG.NEWS_API.DEFAULT_LANGUAGE,
                max: 10,
            },
        });
        return response.data;
    },
};
