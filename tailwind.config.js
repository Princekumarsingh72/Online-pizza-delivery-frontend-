
/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Include all necessary file types
  ],
  
  // Dark mode configuration, you can toggle between class-based or media-based dark mode.
  darkMode: 'class', 
  
  theme: {
    extend: {
      // Custom colors for primary color palette
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
          950: "#172554",
        },
      },
      
      // Extend with custom font families
      fontFamily: {
        body: [
          'Inter', 
          'ui-sans-serif', 
          'system-ui', 
          '-apple-system', 
          'Segoe UI', 
          'Roboto', 
          'Helvetica Neue', 
          'Arial', 
          'Noto Sans', 
          'sans-serif', 
          'Apple Color Emoji', 
          'Segoe UI Emoji', 
          'Segoe UI Symbol', 
          'Noto Color Emoji'
        ],
        sans: [
          'Inter', 
          'ui-sans-serif', 
          'system-ui', 
          '-apple-system', 
          'Segoe UI', 
          'Roboto', 
          'Helvetica Neue', 
          'Arial', 
          'Noto Sans', 
          'sans-serif', 
          'Apple Color Emoji', 
          'Segoe UI Emoji', 
          'Segoe UI Symbol', 
          'Noto Color Emoji'
        ],
      },

      // Custom spacing for margins, paddings, etc.
      spacing: {
        '72': '18rem',  // Adds 18rem spacing
        '84': '21rem',  // Adds 21rem spacing
        '96': '24rem',  // Adds 24rem spacing
      },

      // Custom screens (for responsive design)
      screens: {
        'xs': '480px',  // Custom screen size for small devices
        'sm': '640px',  // Small screens (default)
        'md': '768px',  // Medium screens
        'lg': '1024px', // Large screens
        'xl': '1280px', // Extra large screens
        '2xl': '1536px', // 2x Extra large screens
      },

      // Border radius for consistent rounded corners
      borderRadius: {
        '4xl': '2rem',  // Add custom rounded corners
        '5xl': '2.5rem',
      },

      // Add custom box shadows
      boxShadow: {
        'outline': '0 0 0 3px rgba(59, 130, 246, 0.5)', // Add a primary color outline shadow
        'inner-lg': 'inset 0 2px 4px rgba(0, 0, 0, 0.1)', // Larger inner shadow
      },
    },
  },

  // Tailwind plugins (extend or customize further)
  plugins: [],
}
