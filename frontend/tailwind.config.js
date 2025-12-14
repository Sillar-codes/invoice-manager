/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/**/*.{js,ts,jsx,tsx,mdx}',
    './src/layout/**/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        'dark-base-0': '#1E1E1E',
        'dark-base-1': '#1D1D1F',
        'dark-base-2': '#797979',
        'dark-base-3': '#262628',
        'dark-base-4': '#272729',
        'dark-base-5': '#28282A',
        'base-red': '#E24744',
        'dark-base-6': '#ECECEC',
        'dark-base-7': '#151606',
        'white-base-1': '#FBFBFB',
        'dark-base-8': '#151606',
        'white-base-2': '#F1F1F1',
        'white-base-3': '#D3D3D3',
        'white-base-4': '#C7C7C7',
        'white-base-5': '#F3F3F3',
        'green-base-1': '#15B52E',
        'blue-base-1': '#3C95FF',
        'red-base-1': '#E24744',
        'orange-base-1': '#FF7D1D',
        'bo-base-1': '#7F63F1',
        'dark-base-9': '#19191B',
        'dark-base-10': '#F1F1F1',
        'blue-base-2': '#06C',
        grey: '#999AA3',
        ash: {
          50: '#fbfbfb', // Very light ash
          100: '#f3f3f3', // Pale ash
          200: '#f1f1f1', // Light ash
          300: '#ececec', // Soft ash
          400: '#eeeeee', // Cool ash
          500: '#d3d3d3', // Medium ash
          550: '#d6d6d6', // Soft medium ash
          600: '#c7c7c7', // Light stone ash
          650: '#c2c2c2', // Soft stone ash
          700: '#797979', // Muted medium ash
          750: '#414141', // Charcoal ash
          800: '#3a3a3a', // Dark ash
          850: '#19191b', // Dark charcoal ash
          900: '#151606', // Dark olive-like ash
          950: '#08090a' // Jet black ash
        }
      },
      flexBasis: {
        50: '50px',
        60: '60px',
        90: '90px',
        100: '100px',
        140: '140px',
        160: '160px',
        200: '200px',
        250: '250px'
      },
      spacing: {
        'p-3': '3px',
        4.5: '18px',
        'p-30': '30px',
        'p-50': '50px',
        18: '72px',
        'p-73': '73px',
        '10px': '10px',
        50: '50px',
        25: '100px',
        30: '120px',
        70: '280px',
        100: '400px',
        120: '480px',
        35: '140px',
        '6px': '6px',
        'p-500': '500px',
        'p-540': '540px',
        'p-548': '548px',
        'p-570': '570px',
        'p-600': '600px',
        'calc-100vh-126px': 'calc(100vh - 126px)'
      },
      padding: {
        15: '60px',
        200: '200px',
        '2p': '2px',
        '6p': '6px',
        '20p': '20px',
        '5p': '5px',
        '10p': '10px'
      },
      fontSize: {
        6: '8px',
        4: '4px',
        '2xs': '10px',
        '6p': '6px',
        20: '20px',
        10: '10px',
        8: '32px',
        70: '70px',
        48: '48px',
        28: '28px',
        16: '16px',
        14: '14px',
        12: '12px',
        24: '24px',
        32: '32px',
        50: '50px',
        56: '56px',
        20: '20px'
      },
      borderRadius: {
        4: '4px',
        18: '18px',
        8: '8px',
        12: '12px'
      },
      gap: {
        10: '10px',
        40: '40px',
        '2p': '2px'
      },
      height: {
        30: '30px',
        64: '64px',
        72: '72px',
        360: '360px',
        290: '290px',
        240: '240px',
        200: '200px',
        280: '280px',
        118: '118px',
        128: '128px',
        300: '300px',
        400: '400px',
        'calc-100vh-126px': 'calc(100vh - 126px)',
        'calc-100vh-162px': 'calc(100vh - 162px)',
        'calc-100vh-74px': 'calc(100vh - 74px)',
        '20p': '20px',
        '24p': '24px'
      },
      width: {
        300: '300px',
        240: '240px',
        200: '200px',
        180: '180px',
        140: '140px',
        120: '120px',
        288: '288px',
        84: '84px',
        64: '64px',
        30: '30px',
        '45%': '45%',
        '11.5%': '11.5%',
        '15%': '15%',
        '13.5%': '13.5%',
        '18%': '18%',
        '80%': '80%',
        '20%': '20%',
        '10p': '10px ',
        '21p': '21px ',
        '20p': '20px',
        '2p': '2px',
        '143p': '143px',
        '170p': '170px',
        '24p': '24px',
        '320p': '320px'
      },
      maxWidth: {
        670: '670px',
        336: '336px',
        500: '500px',
        504: '504px',
        320: '320px',
        490: '490px',
        350: '350px',
        300: '300px'
      },
      minWidth: {
        250: '260px'
      },
      letterSpacing: {
        'base-wide': '0.015em'
      },
      lineHeight: {
        20: '80px',
        56: '56px',
        32: '32px',
        30: '30px',
        5: '20px'
      },
      boxShadow: {
        1: '0 4px 8px 0 rgba(12, 12, 13, 0.05)',
        2: '0 4px 16px 0 rgba(12, 12, 13, 0.08)',
        3: '12px 12px 0 rgba(12, 12, 13, 0.08)',
        4: '0 4px 32px rgba(12, 12, 13, 0.06)'
      },
      rotate: {
        15: '15deg'
      },
      animation: {
        'gradient-shift': 'gradient-shift 3s ease infinite'
      },
      keyframes: {
        'gradient-shift': {
          '0%': {
            backgroundPosition: '0% 50%'
          },
          '50%': {
            backgroundPosition: '100% 50%'
          },
          '100%': {
            backgroundPosition: '0% 50%'
          }
        }
      },
      backgroundColor: {
        'custom-gradient': 'linear-gradient(234deg, #3CAADD 0%, #8CD6F9 50%, #3CAADD 100%)',
        'custom-bg': 'linear-gradient(180deg, rgba(255, 255, 255, 0.00) 0%, #EEE 100%)',
        'custom-green': 'rgba(21, 181, 46, 0.08)',
        'custom-blue': 'rgba(59, 149, 255, 0.08)',
        'custom-red': ' rgba(226, 71, 68, 0.08)',
        'custom-orange': 'rgba(255, 125, 29, 0.08)',
        'custom-purple': 'rgba(127, 99, 241, 0.08)',
        'custom-white': 'rgba(29,29,31,0.32)',
        'custom-bg-dark': 'linear-gradient(180deg, #1E1E1E 18.07%, rgba(30, 30, 30, 0.00) 76.02%)',
        'custom-bg-rare': 'rgba(0, 102, 204, 0.1)'
      }
    },
    screens: {
      small: '400px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      midtablet: '1100px',
      xl: '1280px',
      '2xl': '1536px',
      '2sm': '500px',
      '2md': '820px',
      '2lg': '1150px'
    }
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: ['light', 'dark'],
    darkTheme: 'dark',
    base: false,
    preferColorScheme: false
  }
}
