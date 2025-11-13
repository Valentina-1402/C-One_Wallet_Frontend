const { fontFamily } = require("tailwindcss/defaultTheme")

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
    "pages/**/*.{ts,tsx}",
  ],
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
        input: "var(--input)",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        stepper: "var(--stepper-grey)",
        page: {
          background: "var(--bg-page)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          alternate: "var(--primary-alternate)",
          white: "var(--primary-white)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
          light: "var(--secondary-light)",
          lighter: "var(--secondary-lighter)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: {
          DEFAULT: "var(--success)",
          light: "var(--success-light)",
          dark: "var(--success-dark)",
          switch: "var(--success-switch)",
          uploaded: "var(--success-uploaded)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        "dropdown-accent": {
          DEFAULT: "hsl(var(--dropdown-accent))",
          foreground: "hsl(var(--dropdown-accent-foreground))",
        },
        black: {
          alternate: "var(--black-alt)",
        },
        grey: {
          DEFAULT: "var(--grey)",
          alternate: "var(--grey-alt)",
          dropdown: "var(--dropdown-border)",
          radio: "var(--grey-radio)",
          dull: "var(--dull-grey)",
          info: "var(--info-grey)",
          bubble: "var(--bubble-grey)",
        },
        red: {
          DEFAULT: "var(--red-alt)",
          foreground: "var(--red-foreground)",
          light: "var(--red-light)",
        },
        blue: {
          DEFAULT: "var(--blue-default)",
          light: "var(--blue-light)",
          lighter: "var(--blue-lighter)",
        },
        orange: {
          DEFAULT: "var(--orange-default)",
          alternate: "var(--orange-alternate)",
        },
        yellow: {
          DEFAULT: "var(--yellow-default)",
          light: "var(--yellow-light)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: "calc(var(--radius) - 4px)",
        disabledInput: "var(--disabled-input-radius)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      boxShadow: {
        spinner: "0px 0px 40px rgba(80, 80, 80, 0.16)",
        sidebar: "0px 0px 32px rgba(219, 219, 219, 0.16)",
        button: "var(--button-shadow)",
        select: "var(--select-shadow)",
        popover: "var(--popover-shadow)",
        radio: "var(--radio-shadow)",
        card: "var(--card-boxShadow)",
        "card-lighter": "var(--card-shadow)",
      },
      backgroundImage: {
        spinner:
          "linear-gradient(180deg, rgba(255, 251, 251, 0.192) 0%, rgba(255, 251, 251, 0.96) 15.52%, rgba(255, 251, 251, 0.96) 81.13%, rgba(255, 251, 251, 0.192) 100%)",
      },
      height: {
        "card-f": "calc(100vh - 280px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
