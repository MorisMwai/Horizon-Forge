import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  prefix: "",
  // hover: styles only apply on devices with a real hover (mouse or trackpad), so a tap on a
  // phone never leaves an icon nudged or a color stuck in its hover state.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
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
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        "logo-tile": "hsl(var(--logo-tile))",
        "robot-accent": "hsl(var(--robot-accent))",
        flow: {
          node: "hsl(var(--flow-node))",
          "node-border": "hsl(var(--flow-node-border))",
          line: "hsl(var(--flow-line))",
          highlight: "hsl(var(--flow-highlight))",
          human: "hsl(var(--flow-human))",
          label: "hsl(var(--flow-label))",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        display: ["var(--text-display)", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "600" }],
        h1: ["var(--text-h1)", { lineHeight: "1.1", letterSpacing: "-0.015em", fontWeight: "600" }],
        h2: ["var(--text-h2)", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "600" }],
        h3: ["var(--text-h3)", { lineHeight: "1.3", fontWeight: "600" }],
        body: ["var(--text-body)", { lineHeight: "1.65" }],
        small: ["var(--text-small)", { lineHeight: "1.5" }],
        label: ["var(--text-label)", { lineHeight: "1.4", letterSpacing: "0.06em" }],
      },
      spacing: {
        section: "var(--space-section)",
        gutter: "var(--gutter)",
        stack: "var(--space-stack)",
      },
      maxWidth: {
        content: "var(--container-max)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        base: "var(--duration-base)",
        slow: "var(--duration-slow)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
        "in-out": "var(--ease-in-out)",
      },
      keyframes: {
        "rise-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    // `js:` and `no-js:` follow the class that app/layout.tsx sets on <html> before first paint.
    plugin(({ addVariant }) => {
      addVariant("js", ".js &");
      addVariant("no-js", "html:not(.js) &");
    }),
  ],
} satisfies Config;

export default config;
