/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // "Void" Palette - Deep, Rich Blacks and Greys
                charcoal: {
                    DEFAULT: '#0a0a0a', // Main Background (Void)
                    50: '#2a2a2a',
                    100: '#1a1a1a',
                    200: '#141414',
                    300: '#0f0f0f',
                    400: '#0a0a0a',
                    500: '#000000', // Pure Black
                    600: '#000000',
                    700: '#000000',
                    800: '#000000',
                    900: '#000000',
                },
                // "Starlight" Palette - Crisp Whites for text
                ivory: {
                    DEFAULT: '#f8f9fa', // Main Text
                    dark: '#e2e8f0', // Muted Text
                },
                // "Luxe" Palette - Vibrant, Metallic Gold
                champagne: {
                    DEFAULT: '#FFD700', // Gold
                    gold: '#FFD700',
                    dark: '#B8860B', // Dark Gold
                    light: '#FFE5B4', // Pale Gold/Champagne
                }
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 1s ease-out forwards',
                'slide-up': 'slideUp 0.8s ease-out forwards',
                'slow-spin': 'spin 12s linear infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
            cursor: {
                'none': 'none',
            }
        },
    },
    plugins: [],
}
