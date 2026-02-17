import { create } from 'zustand';
import { createMMKV } from 'react-native-mmkv';
import { NewsCategory } from '../api/newsApi';

const storage = createMMKV({ id: 'news-storage' });

interface NewsStore {
    selectedCategories: NewsCategory[];
    country: string;
    language: string;
    sortBy: 'publishedAt' | 'relevance';
    setSelectedCategories: (categories: NewsCategory[]) => void;
    toggleCategory: (category: NewsCategory) => void;
    setCountry: (country: string) => void;
    setLanguage: (language: string) => void;
    setSortBy: (sortBy: 'publishedAt' | 'relevance') => void;
}

const DEFAULT_CATEGORIES: NewsCategory[] = ['general', 'technology'];
const DEFAULT_COUNTRY = 'us';
const DEFAULT_LANGUAGE = 'en';

export const useNewsStore = create<NewsStore>((set) => ({
    selectedCategories: JSON.parse(storage.getString('selectedCategories') || JSON.stringify(DEFAULT_CATEGORIES)),
    country: storage.getString('country') || DEFAULT_COUNTRY,
    language: storage.getString('language') || DEFAULT_LANGUAGE,
    sortBy: 'publishedAt',

    setSelectedCategories: (categories) => {
        storage.set('selectedCategories', JSON.stringify(categories));
        set({ selectedCategories: categories });
    },

    toggleCategory: (category) => {
        set((state) => {
            const isSelected = state.selectedCategories.includes(category);
            const newCategories = isSelected
                ? state.selectedCategories.filter((c) => c !== category)
                : [...state.selectedCategories, category];

            storage.set('selectedCategories', JSON.stringify(newCategories));
            return { selectedCategories: newCategories };
        });
    },

    setCountry: (country) => {
        storage.set('country', country);
        set({ country });
    },

    setLanguage: (language) => {
        storage.set('language', language);
        set({ language });
    },

    setSortBy: (sortBy) => {
        set({ sortBy });
    },
}));
