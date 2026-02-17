import React, { useState, useLayoutEffect, useCallback } from 'react';
import { StyleSheet, View, FlatList, ActivityIndicator, SafeAreaView, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNews } from '../hooks/useNews';
import { useNewsStore } from '../store/newsStore';
import { useLocationStore } from '../store/locationStore';
import { NewsCategory } from '../api/newsApi';
import NewsCard from '../components/NewsCard';
import Typography from '../components/Typography';
import AppButton from '../components/common/AppButton';

const CATEGORIES: { key: NewsCategory; label: string }[] = [
    { key: 'general', label: 'General' },
    { key: 'business', label: 'Business' },
    { key: 'technology', label: 'Technology' },
    { key: 'sports', label: 'Sports' },
    { key: 'entertainment', label: 'Entertainment' },
    { key: 'health', label: 'Health' },
    { key: 'science', label: 'Science' },
];

const COUNTRIES = [
    { code: 'us', name: 'United States' },
    { code: 'in', name: 'India' },
    { code: 'gb', name: 'United Kingdom' },
    { code: 'ca', name: 'Canada' },
    { code: 'au', name: 'Australia' },
];

const LANGUAGES = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
];

const LogoImg = require('../assets/images/logo.png');
import { Image } from 'react-native';
import Theme from '../theme/Theme';

const NewsScreen = () => {
    const navigation = useNavigation();
    const { selectedCategories, country, language, setCountry, setLanguage } = useNewsStore();
    const { latitude, longitude, fetchCurrentLocation, isFetching: isLocFetching } = useLocationStore();

    const [activeCategory, setActiveCategory] = useState<NewsCategory>(
        selectedCategories[0] || 'general'
    );
    const [isFilterVisible, setIsFilterVisible] = useState(false);

    const { data, isLoading, refetch } = useNews(activeCategory, country, language);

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
                    <TouchableOpacity
                        style={styles.headerFilter}
                        onPress={() => setIsFilterVisible(true)}
                    >
                        <Ionicons name="options" size={22} color="#333" />
                    </TouchableOpacity>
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
    }, [navigation, latitude, longitude, isLocFetching, handleLocationPress]);

    if (isLoading && !data) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Typography variant="caption" style={{ marginTop: 12 }}>Loading news...</Typography>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            {/* Filter Modal */}
            <Modal
                visible={isFilterVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setIsFilterVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Typography variant="h3">News Filters</Typography>
                            <TouchableOpacity onPress={() => setIsFilterVisible(false)}>
                                <Ionicons name="close" size={24} color="#333" />
                            </TouchableOpacity>
                        </View>

                        <Typography variant="bodyBold" style={styles.filterSectionTitle}>Country</Typography>
                        <View style={styles.filterGrid}>
                            {COUNTRIES.map(c => (
                                <TouchableOpacity
                                    key={c.code}
                                    style={[styles.filterChip, country === c.code && styles.activeFilterChip]}
                                    onPress={() => setCountry(c.code)}
                                >
                                    <Typography variant="caption" color={country === c.code ? '#fff' : '#666'}>
                                        {c.name}
                                    </Typography>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <Typography variant="bodyBold" style={styles.filterSectionTitle}>Language</Typography>
                        <View style={styles.filterGrid}>
                            {LANGUAGES.map(l => (
                                <TouchableOpacity
                                    key={l.code}
                                    style={[styles.filterChip, language === l.code && styles.activeFilterChip]}
                                    onPress={() => setLanguage(l.code)}
                                >
                                    <Typography variant="caption" color={language === l.code ? '#fff' : '#666'}>
                                        {l.name}
                                    </Typography>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <AppButton
                            title="Apply Filters"
                            onPress={() => setIsFilterVisible(false)}
                            style={styles.applyButton}
                        />
                    </View>
                </View>
            </Modal>

            {/* Category Tabs */}
            <View style={styles.tabsHeader}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesContainer}
                >
                    {CATEGORIES.filter(cat => selectedCategories.includes(cat.key)).map((category) => (
                        <TouchableOpacity
                            key={category.key}
                            style={[
                                styles.categoryTab,
                                activeCategory === category.key && styles.activeCategoryTab,
                            ]}
                            onPress={() => setActiveCategory(category.key)}
                        >
                            <Typography
                                variant="caption"
                                style={[
                                    styles.categoryText,
                                    activeCategory === category.key ? styles.activeCategoryText : undefined,
                                ]}
                            >
                                {category.label}
                            </Typography>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* News List */}
            <FlatList
                data={data?.articles || []}
                keyExtractor={(item, index) => `${item.url}-${index}`}
                renderItem={({ item }) => <NewsCard article={item} />}
                contentContainerStyle={styles.listContent}
                onRefresh={refetch}
                refreshing={isLoading}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Typography variant="h3" style={{ marginBottom: 8 }}>📰</Typography>
                        <Typography variant="body" color="#666">No news articles found</Typography>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.COLORS.gray100,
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
    headerFilter: {
        padding: Theme.SPACING.sm,
    },
    headerRightContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: Theme.SPACING.lg,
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
    tabsHeader: {
        backgroundColor: Theme.COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: Theme.COLORS.border,
    },
    categoriesContainer: {
        paddingHorizontal: Theme.SPACING.lg,
        paddingVertical: Theme.SPACING.md,
    },
    categoryTab: {
        paddingHorizontal: Theme.SPACING.lg,
        paddingVertical: Theme.SPACING.sm,
        borderRadius: Theme.RADII.round,
        backgroundColor: Theme.COLORS.gray200,
        marginRight: Theme.SPACING.sm + 2,
    },
    activeCategoryTab: {
        backgroundColor: Theme.COLORS.primary,
    },
    categoryText: {
        color: Theme.COLORS.gray600,
        fontWeight: Theme.TYPOGRAPHY.weight.medium,
    },
    activeCategoryText: {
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
    empty: {
        alignItems: 'center',
        marginTop: 60,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: Theme.COLORS.white,
        borderTopLeftRadius: Theme.RADII.lg + 8,
        borderTopRightRadius: Theme.RADII.lg + 8,
        padding: Theme.SPACING.xl,
        minHeight: 400,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Theme.SPACING.xl,
    },
    filterSectionTitle: {
        marginBottom: Theme.SPACING.md,
        marginTop: Theme.SPACING.sm,
    },
    filterGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -4,
        marginBottom: Theme.SPACING.lg,
    },
    filterChip: {
        paddingHorizontal: Theme.SPACING.md,
        paddingVertical: Theme.SPACING.sm,
        borderRadius: Theme.RADII.lg + 4,
        backgroundColor: Theme.COLORS.gray200,
        marginHorizontal: 4,
        marginBottom: Theme.SPACING.sm,
        borderWidth: 1,
        borderColor: Theme.COLORS.border,
    },
    activeFilterChip: {
        backgroundColor: Theme.COLORS.primary,
        borderColor: Theme.COLORS.primary,
    },
    applyButton: {
        marginTop: Theme.SPACING.xl,
    },
});


export default NewsScreen;
