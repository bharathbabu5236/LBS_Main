# Poppins Font Standardization

This document outlines the implementation of Poppins as the standardized font across the Live Best Services application.

## Changes Made

### 1. Dependencies Added
- `@expo-google-fonts/poppins` - Provides Poppins font variants for native platforms

### 2. Configuration Updates

#### Tamagui Configuration (`tamagui.config.ts`)
- Created a comprehensive Poppins font configuration with all weight variants
- Updated both `heading` and `body` font tokens to use Poppins
- Includes proper font face mapping for native platforms

#### Font Loading (`src/utils/fonts.ts`)
- Platform-aware font loading (Google Fonts for web, Expo Font for native)
- Handles font loading promises properly for both platforms

#### Layout Updates (`app/_layout.tsx`)
- Added font loading logic with splash screen management
- Imports global CSS for web platform
- Ensures fonts are loaded before app initialization

### 3. Web Support

#### Global CSS (`web/global.css`)
- Imports Poppins from Google Fonts CDN
- Sets Poppins as default font family with proper fallbacks
- Ensures all text elements use Poppins consistently

#### Type Declarations (`types/css.d.ts`)
- Adds TypeScript support for CSS imports

### 4. Components Updated

#### FooterLbs Component
- Replaced hardcoded `fontFamily: 'Poppins'` with Tamagui font tokens
- Now uses `fontFamily="$body"` for consistency
- Maintains all existing styling while using the standardized approach

### 5. Font Constants (`src/constants/Fonts.ts`)
- Comprehensive font weight, size, and line height constants
- Pre-defined text styles for common use cases
- Helper functions for consistent font usage

## Usage

### Using Font Tokens (Recommended)
```tsx
import { Text } from 'tamagui';

// Using Tamagui font tokens
<Text fontFamily="$body" fontWeight="500">Regular text</Text>
<Text fontFamily="$heading" fontWeight="700">Heading text</Text>
```

### Using Font Constants
```tsx
import { textStyles, FONT_WEIGHTS } from '@/constants/Fonts';

// Using predefined styles
<Text style={textStyles.h1}>Main Heading</Text>
<Text style={textStyles.body}>Body text</Text>

// Custom styling with constants
<Text style={{
  fontFamily: getFontFamily(),
  fontWeight: FONT_WEIGHTS.semibold,
  fontSize: FONT_SIZES.lg
}}>
  Custom text
</Text>
```

## Font Weights Available
- Light (300)
- Regular (400)
- Medium (500)
- SemiBold (600)
- Bold (700)
- ExtraBold (800)
- Black (900)

## Platform Support
- **Web**: Uses Google Fonts CDN with CSS imports
- **iOS/Android**: Uses Expo Google Fonts package with proper font loading

## Benefits
1. **Consistency**: All text across the app now uses Poppins
2. **Performance**: Optimized font loading for each platform
3. **Maintainability**: Centralized font configuration via Tamagui tokens
4. **Flexibility**: Easy to change fonts in the future by updating the config
5. **Type Safety**: Full TypeScript support for font properties

## Future Considerations
- If you need to change the primary font, update the `tamagui.config.ts` file
- Add new font weights by updating both the Tamagui config and constants
- Consider adding font preloading for better web performance
