/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: '#b8975a',
                cream: '#f7f3ee',
                'cream-dark': '#ede8e0',
                dark: '#1a1a1a',
                muted: '#8a8178',
                borderCustom: '#e4ddd4',
            },
        },
    },
    plugins: [],
};