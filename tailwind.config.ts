import type { Config } from "tailwindcss";

export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
    theme: {
        extend: {
            fontFamily: {
                /* Luxury serif for big display text */
                display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                /* High-end headings */
                heading: ['"Playfair Display"', 'Georgia', 'serif'],
                /* Clean body — DM Sans */
                body: ['"DM Sans"', 'sans-serif'],
                /* Cormorant for italic/accent quotes */
                accent: ['"Cormorant Garamond"', 'Georgia', 'serif'],
            },
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                /* RENOVARE brand tokens */
                gold: {
                    DEFAULT: "#B8860B",
                    light: "#F5E6B0",
                    muted: "#D4B858",
                    dark: "#8B6D0A",
                },
                crimson: {
                    DEFAULT: "#8B0000",
                    light: "#C41E3A",
                    pale: "#FFF0F0",
                },
                renovare: {
                    red: "#C41E3A",
                    "red-hover": "#991B2E",
                    dark: "#1A1A1A",
                    white: "#FFFFFF",
                    ivory: "#FAF7F2",
                    gold: "#B8860B",
                    "gold-light": "#F5E6B0",
                    green: "#15803D",
                    "green-dark": "#14532D",
                    border: "#EAD9B0",
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            animation: {
                "marquee": "marquee 20s linear infinite",
            },
            keyframes: {
                marquee: {
                    "0%": { transform: "translateX(0%)" },
                    "100%": { transform: "translateX(-50%)" },
                },
            },
        },
    },
    plugins: [],
} satisfies Config;
