

import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // ============================================
      // COLOR SYSTEM FOR T-SHIRT E-COMMERCE
      // ============================================
      colors: {
        // Primary Blue - Main brand color
        primary: {
          50: '#e8ecf9',   // Lightest - for backgrounds
          100: '#c4cef0',  // Very light - for hover states
          200: '#9caee6',  // Light
          300: '#738edc',  // Medium light
          400: '#5476d5',  // Medium
          500: '#2946A2',  // Main Primary - Your brand color
          600: '#24409a',  // Hover state
          700: '#1f388f',  // Active/pressed state
          800: '#1a3085',  // Dark
          900: '#102173',  // Darkest - for text
          DEFAULT: '#2946A2',
        },

        // Secondary Orange - Accent and CTA color
        secondary: {
          50: '#fff8f0',   // Lightest
          100: '#ffead9',  // Very light
          200: '#ffd5b3',  // Light
          300: '#ffc08c',  // Medium light
          400: '#ffa866',  // Medium
          500: '#F65003',  // Main Secondary - Your accent color
          600: '#e64803',  // Hover state
          700: '#d14003',  // Active/pressed state
          800: '#b83703',  // Dark
          900: '#9e2f02',  // Darkest
          DEFAULT: '#F65003',
        },

        // Background Cream - Warm background
        cream: {
          50: '#FEFEF9',   // Almost white
          100: '#FCFBE6',  // Main background color
          200: '#FAF8D4',  // Slightly darker
          300: '#F8F5C2',  // Light accent
          400: '#F6F2B0',  // Medium
          500: '#F4EF9E',  // Darker
          DEFAULT: '#FCFBE6',
        },

        // Neutral/Gray Scale - For text and UI elements
        neutral: {
          50: '#FAFAFA',   // Off-white
          100: '#F5F5F5',  // Light gray
          200: '#E5E5E5',  // Border color
          300: '#D4D4D4',  // Disabled state
          400: '#A3A3A3',  // Placeholder text
          500: '#737373',  // Secondary text
          600: '#525252',  // Body text
          700: '#404040',  // Headings
          800: '#262626',  // Dark text
          900: '#171717',  // Darkest text
        },

        // Semantic Colors for E-commerce
        success: {
          light: '#D1FAE5',
          DEFAULT: '#10B981', // In stock, success messages
          dark: '#065F46',
        },
        warning: {
          light: '#FEF3C7',
          DEFAULT: '#F59E0B', // Low stock, warnings
          dark: '#92400E',
        },
        error: {
          light: '#FEE2E2',
          DEFAULT: '#EF4444', // Out of stock, errors
          dark: '#991B1B',
        },
        info: {
          light: '#DBEAFE',
          DEFAULT: '#3B82F6', // Information, tips
          dark: '#1E40AF',
        },

        // Product Colors - Common T-shirt colors
        tshirt: {
          white: '#FFFFFF',
          black: '#000000',
          navy: '#1E3A8A',
          gray: '#6B7280',
          red: '#DC2626',
          blue: '#2563EB',
          green: '#16A34A',
          yellow: '#EAB308',
          pink: '#EC4899',
          purple: '#9333EA',
          orange: '#F97316',
          brown: '#92400E',
        },

        // Accent Colors
        accent: {
          coral: '#FF6B6B',
          mint: '#4ECDC4',
          gold: '#FFD93D',
          lavender: '#9B59B6',
        },
      },

      // ============================================
      // TYPOGRAPHY SYSTEM
      // ============================================
      fontSize: {
        // Display Sizes - Hero sections
        'display-2xl': ['5rem', { lineHeight: '1', fontWeight: '800', letterSpacing: '-0.02em' }],      // 80px
        'display-xl': ['4rem', { lineHeight: '1', fontWeight: '800', letterSpacing: '-0.02em' }],       // 64px
        'display-lg': ['3.5rem', { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.02em' }],   // 56px
        'display-md': ['3rem', { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.01em' }],     // 48px
        'display-sm': ['2.5rem', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.01em' }],   // 40px

        // Headings
        'h1': ['2.25rem', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.01em' }],  // 36px
        'h2': ['2rem', { lineHeight: '1.3', fontWeight: '700' }],                                // 32px
        'h3': ['1.75rem', { lineHeight: '1.3', fontWeight: '600' }],                             // 28px
        'h4': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],                              // 24px
        'h5': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],                             // 20px
        'h6': ['1.125rem', { lineHeight: '1.5', fontWeight: '600' }],                            // 18px

        // Body Text
        'body-xl': ['1.25rem', { lineHeight: '1.7', fontWeight: '400' }],   // 20px - Large body
        'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],  // 18px - Large body
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],         // 16px - Default body
        'body-sm': ['0.875rem', { lineHeight: '1.6', fontWeight: '400' }],  // 14px - Small body
        'body-xs': ['0.75rem', { lineHeight: '1.5', fontWeight: '400' }],   // 12px - Extra small

        // Special Purpose
        'lead': ['1.25rem', { lineHeight: '1.8', fontWeight: '400' }],                  // Lead paragraph
        'caption': ['0.875rem', { lineHeight: '1.4', fontWeight: '400' }],              // Captions
        'overline': ['0.75rem', { lineHeight: '1.5', fontWeight: '700', letterSpacing: '0.1em' }],  // Overline text
        
        // Buttons
        'btn-xl': ['1.25rem', { lineHeight: '1.2', fontWeight: '600' }],   // 20px
        'btn-lg': ['1.125rem', { lineHeight: '1.2', fontWeight: '600' }],  // 18px
        'btn': ['1rem', { lineHeight: '1.2', fontWeight: '600' }],         // 16px
        'btn-sm': ['0.875rem', { lineHeight: '1.2', fontWeight: '600' }],  // 14px
        'btn-xs': ['0.75rem', { lineHeight: '1.2', fontWeight: '600' }],   // 12px

        // Price Display
        'price-hero': ['3rem', { lineHeight: '1', fontWeight: '800' }],     // 48px - Hero price
        'price-xl': ['2.25rem', { lineHeight: '1', fontWeight: '700' }],    // 36px
        'price-lg': ['1.875rem', { lineHeight: '1', fontWeight: '700' }],   // 30px
        'price': ['1.5rem', { lineHeight: '1', fontWeight: '700' }],        // 24px
        'price-sm': ['1.25rem', { lineHeight: '1', fontWeight: '600' }],    // 20px
      },

      // Font Weights
      fontWeight: {
        thin: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },

      // Font Families
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
        holtwood: ['var(--font-holtwood)', 'system-ui', 'sans-serif'],
      },

      // ============================================
      // ANIMATIONS & TRANSITIONS
      // ============================================
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },

      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      // Animation Keyframes
      keyframes: {
        // Fade Animations
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-down': {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },

        // Slide Animations
        'slide-in-left': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },

        // Scale Animations
        'scale-in': {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'scale-up': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' },
        },
        'bounce-in': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },

        // Loading & Progress
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },

        // Shopping Cart Animation
        'cart-shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
        },

        // Float Animation for products
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },

      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'fade-out': 'fade-out 0.3s ease-out',
        'fade-in-up': 'fade-in-up 0.5s ease-out',
        'fade-in-down': 'fade-in-down 0.5s ease-out',
        'slide-in-left': 'slide-in-left 0.4s ease-out',
        'slide-in-right': 'slide-in-right 0.4s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
        'scale-up': 'scale-up 0.2s ease-out',
        'bounce-in': 'bounce-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'shimmer': 'shimmer 2s infinite linear',
        'spin-slow': 'spin-slow 3s linear infinite',
        'pulse-slow': 'pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'cart-shake': 'cart-shake 0.5s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
      },

      // ============================================
      // CONTAINER & LAYOUT
      // ============================================
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',      // 16px
          sm: '1.5rem',         // 24px
          md: '2rem',           // 32px
          lg: '3rem',           // 48px
          xl: '4rem',           // 64px
          '2xl': '5rem',        // 80px
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1400px',
        },
      },

      // Grid Templates
      gridTemplateColumns: {
        'auto-fill-200': 'repeat(auto-fill, minmax(200px, 1fr))',
        'auto-fit-200': 'repeat(auto-fit, minmax(200px, 1fr))',
        'auto-fill-250': 'repeat(auto-fill, minmax(250px, 1fr))',
        'auto-fit-250': 'repeat(auto-fit, minmax(250px, 1fr))',
        'auto-fill-300': 'repeat(auto-fill, minmax(300px, 1fr))',
        'auto-fit-300': 'repeat(auto-fit, minmax(300px, 1fr))',
      },

      // ============================================
      // Z-INDEX LAYERS
      // ============================================
      zIndex: {
        'dropdown': '1000',
        'sticky': '1020',
        'fixed': '1030',
        'modal-backdrop': '1040',
        'modal': '1050',
        'popover': '1060',
        'tooltip': '1070',
        'notification': '1080',
      },

      // ============================================
      // BACKDROP FILTERS
      // ============================================
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '40px',
      },

      backdropBrightness: {
        25: '.25',
        175: '1.75',
      },
    },
  },

  // ============================================
  // HEROUI THEME CONFIGURATION
  // ============================================
  plugins: [
    heroui({
      prefix: "heroui",
      addCommonColors: true,
      defaultTheme: "light",
      defaultExtendTheme: "light",
      themes: {
        light: {
          colors: {
            background: '#FCFBE6',
            foreground: '#171717',
            primary: {
              50: '#e8ecf9',
              100: '#c4cef0',
              200: '#9caee6',
              300: '#738edc',
              400: '#5476d5',
              500: '#2946A2',
              600: '#24409a',
              700: '#1f388f',
              800: '#1a3085',
              900: '#102173',
              DEFAULT: '#2946A2',
              foreground: '#FFFFFF',
            },
            secondary: {
              50: '#fff8f0',
              100: '#ffead9',
              200: '#ffd5b3',
              300: '#ffc08c',
              400: '#ffa866',
              500: '#F65003',
              600: '#e64803',
              700: '#d14003',
              800: '#b83703',
              900: '#9e2f02',
              DEFAULT: '#F65003',
              foreground: '#FFFFFF',
            },
            success: {
              DEFAULT: '#10B981',
              foreground: '#FFFFFF',
            },
            warning: {
              DEFAULT: '#F59E0B',
              foreground: '#FFFFFF',
            },
            danger: {
              DEFAULT: '#EF4444',
              foreground: '#FFFFFF',
            },
            focus: '#2946A2',
          },
        },
        dark: {
          colors: {
            background: '#0F0F0F',
            foreground: '#F5F5F5',
            primary: {
              50: '#102173',
              100: '#1a3085',
              200: '#1f388f',
              300: '#24409a',
              400: '#2946A2',
              500: '#5476d5',
              600: '#738edc',
              700: '#9caee6',
              800: '#c4cef0',
              900: '#e8ecf9',
              DEFAULT: '#5476d5',
              foreground: '#FFFFFF',
            },
            secondary: {
              50: '#9e2f02',
              100: '#b83703',
              200: '#d14003',
              300: '#e64803',
              400: '#F65003',
              500: '#ffa866',
              600: '#ffc08c',
              700: '#ffd5b3',
              800: '#ffead9',
              900: '#fff8f0',
              DEFAULT: '#FF7629',
              foreground: '#FFFFFF',
            },
            success: {
              DEFAULT: '#10B981',
              foreground: '#FFFFFF',
            },
            warning: {
              DEFAULT: '#F59E0B',
              foreground: '#FFFFFF',
            },
            danger: {
              DEFAULT: '#EF4444',
              foreground: '#FFFFFF',
            },
            focus: '#5476d5',
          },
        },
      },
    }),
  ],
};


module.exports = config;