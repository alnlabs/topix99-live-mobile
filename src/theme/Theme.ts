export const Theme = {
    COLORS: {
        primary: '#007AFF',
        primaryLight: '#E3F2FD',
        secondary: '#333333',
        success: '#34C759',
        danger: '#FF3B30',
        warning: '#FF9500',

        // Grays
        white: '#FFFFFF',
        gray100: '#F8F9FA',
        gray200: '#F0F0F0',
        gray300: '#EEEEEE',
        gray400: '#DDDDDD',
        gray500: '#999999',
        gray600: '#666666',
        gray700: '#444444',
        gray800: '#333333',
        black: '#000000',

        // Semantic
        background: '#FFFFFF',
        surface: '#F8F9FA',
        border: '#EEEEEE',
        textMain: '#333333',
        textSecondary: '#666666',
        textMuted: '#999999',
        placeholder: '#BBBBBB',
    },

    SPACING: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        xxl: 32,
    },

    TYPOGRAPHY: {
        fontFamily: {
            heading: 'Outfit-Regular',
            body: 'Inter_28pt-Regular',
        },
        size: {
            h1: 32,
            h2: 24,
            h3: 18,
            body: 16,
            caption: 12,
            small: 11,
        },
        weight: {
            normal: '400',
            medium: '600',
            bold: 'bold',
        },
    },

    SHADOWS: {
        small: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
        } as const,
    },

    RADII: {
        sm: 4,
        md: 8,
        lg: 12,
        round: 50,
    }
} as const;

export default Theme;
