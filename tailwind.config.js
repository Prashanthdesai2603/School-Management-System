/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    dark: 'hsl(var(--primary-dark))',
                    light: 'hsl(var(--primary-light))',
                },
                secondary: 'hsl(var(--secondary))',
                slate: {
                    50: 'hsl(var(--slate-50))',
                    100: 'hsl(var(--slate-100))',
                    200: 'hsl(var(--slate-200))',
                    300: 'hsl(var(--slate-300))',
                    400: 'hsl(var(--slate-400))',
                    500: 'hsl(var(--slate-500))',
                    600: 'hsl(var(--slate-600))',
                    700: 'hsl(var(--slate-700))',
                    800: 'hsl(var(--slate-800))',
                    900: 'hsl(var(--slate-900))',
                }
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s cubic-bezier(0.4, 0.0, 0.2, 1) forwards',
                'slide-in': 'slideInRight 0.5s cubic-bezier(0.4, 0.0, 0.2, 1) forwards',
            }
        },
    },
    plugins: [],
}
