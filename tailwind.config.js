/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#F8F9FB',
                primary: '#1F3A8A',
                success: '#15803D',
                danger: '#B91C1C',
                text: '#111827',
                muted: '#6B7280',
            },
            spacing: {
                'base': '8px',
            }
        },
    },
    plugins: [],
}
