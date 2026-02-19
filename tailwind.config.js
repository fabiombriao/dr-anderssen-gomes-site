/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#66280a",
                "accent-gold": "#D4AF37",
                "background-light": "#f6f7f8",
                "background-dark": "#66280a",
            },
            fontFamily: {
                "display": ["Manrope", "sans-serif"],
                "serif": ["Playfair Display", "serif"],
                "body": ["Montserrat", "sans-serif"],
                "signature": ["Great Vibes", "cursive"]
            },
            backgroundImage: {
                'hero-pattern': "url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop')",
            }
        },
    },
    plugins: [],
}
