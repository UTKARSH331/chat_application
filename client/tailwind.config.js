/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#1A202C", // Example dark mode bg
                secondary: "#2D3748",
            },
        },
    },
    plugins: [],
};
