import { config as defaultConfig } from '@tamagui/config'
import { createTamagui, createFont } from '@tamagui/core'

// Create Poppins font configuration
const poppinsFont = createFont({
  family: 'Poppins, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  size: {
    1: 11,
    2: 12,
    3: 13,
    4: 14,
    5: 16,
    6: 18,
    7: 20,
    8: 22,
    9: 30,
    10: 42,
    11: 52,
    12: 62,
    13: 72,
    14: 92,
    15: 114,
    16: 124,
  },
  lineHeight: {
    1: 17,
    2: 22,
    3: 25,
    4: 26,
    5: 30,
    6: 32,
    7: 34,
    8: 36,
    9: 42,
    10: 52,
    11: 62,
    12: 72,
    13: 82,
    14: 102,
    15: 124,
    16: 134,
  },
  weight: {
    1: '300',  // Light
    2: '400',  // Regular
    3: '500',  // Medium
    4: '600',  // SemiBold
    5: '700',  // Bold
    6: '800',  // ExtraBold
    7: '900',  // Black
  },
  letterSpacing: {
    1: 0,
    2: -0.005,
    3: 0,
    4: -0.009,
    5: -0.01,
    6: -0.025,
    7: -0.034,
    8: -0.04,
    9: -0.05,
    10: -0.05,
    11: -0.055,
    12: -0.06,
    13: -0.065,
    14: -0.07,
    15: -0.075,
    16: -0.08,
  },
  face: {
    300: { normal: 'Poppins_300Light' },
    400: { normal: 'Poppins_400Regular' },
    500: { normal: 'Poppins_500Medium' },
    600: { normal: 'Poppins_600SemiBold' },
    700: { normal: 'Poppins_700Bold' },
    800: { normal: 'Poppins_800ExtraBold' },
    900: { normal: 'Poppins_900Black' },
  },
})

// Enhanced configuration with responsive breakpoints and Poppins font
const config = createTamagui({
  ...defaultConfig,
  fonts: {
    ...defaultConfig.fonts,
    heading: poppinsFont,
    body: poppinsFont,
  },
  breakpoints: {
    sm: { maxWidth: 767 },
    md: { minWidth: 768, maxWidth: 1023 },
    lg: { minWidth: 1024, maxWidth: 1439 },
    xl: { minWidth: 1440 }
  },
  media: {
    sm: { maxWidth: 767 },
    md: { minWidth: 768, maxWidth: 1023 },
    lg: { minWidth: 1024, maxWidth: 1439 },
    xl: { minWidth: 1440 },
    gtSm: { minWidth: 768 },
    gtMd: { minWidth: 1024 },
    gtLg: { minWidth: 1440 }
  }
})

export type Conf = typeof config
declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf { }
}

export default config
