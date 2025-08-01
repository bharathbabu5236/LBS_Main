# Live Best Services (LBS) - Healthcare Platform

A comprehensive healthcare platform built with React Native and Expo, providing seamless access to professional home care services. The platform connects health professionals, care recipients, and corporate clients through an intuitive interface optimized for both web and mobile platforms.

## 🏥 About Live Best Services

Live Best Services empowers individuals to live their best lives with compassionate, personalized care in the comfort of their own homes. Our platform offers:

- **Personalized Care**: Tailored to individual needs
- **Trained Professionals**: Expert, compassionate staff
- **Flexible Scheduling**: Care when you need it
- **Home Comfort**: Care in familiar surroundings

## 🚀 Features

### Core Services
- **Home Care**: Daily activities assistance, personal care, meal preparation, medication reminders
- **Specialized Care**: Support for dementia, Parkinson's, post-surgery recovery
- **Companion Care**: Emotional support, social interaction, mental well-being

### Platform Features
- **Multi-Role Support**: Health Professionals, Care Recipients, Corporate clients
- **Cross-Platform**: Web and mobile applications with platform-specific optimizations
- **Internationalization**: Multi-language support (English, Spanish, Filipino, Hindi, Haitian Creole, Malayalam, Telugu)
- **Professional UI**: Modern, accessible design system with Tamagui
- **File Upload**: Document and media sharing with drag-and-drop support
- **Authentication**: Secure login with OTP verification and social login
- **Social Login**: Google and Facebook integration
- **Responsive Design**: Adaptive layouts for mobile, tablet, and desktop
- **Voice Support**: Integration with @react-native-voice/voice
- **Real-time Updates**: GraphQL subscriptions and Apollo Client

## 🛠 Tech Stack

### Frontend
- **React Native**: Cross-platform mobile development (v0.79.4)
- **React**: Core framework (v19.0.0)
- **Expo**: Development platform and tools (~53.0.12)
- **Expo Router**: File-based routing system (~5.1.0)
- **Tamagui**: Modern UI system for React Native and web (v1.128.1)
- **TypeScript**: Type-safe development (~5.8.3)

### UI & Design
- **Custom Components**: InputLbs, ButtonLbs, DropdownWebLbs, DropdownLbs
- **LBS Colors**: Consistent brand color palette
- **Platform-Specific**: Optimized for web and mobile experiences
- **Responsive Design**: Mobile-first approach with desktop optimization
- **Expo Vector Icons**: Icon library (@expo/vector-icons)
- **React Native SVG**: SVG support for graphics

### State Management & Data
- **React Hooks**: useState, useEffect for local state
- **Apollo Client**: GraphQL state management (v3.13.8)
- **Context API**: Global state management

### Media & File Handling
- **Expo Document Picker**: File selection and upload
- **Expo AV**: Audio/video playback capabilities
- **React Dropzone**: Web file drag-and-drop (v14.3.8)
- **Apollo Upload Client**: File upload with GraphQL

### Internationalization
- **Custom i18n System**: Multi-language support
- **React Native Country Flag**: Country flag components
- **React World Flags**: Additional flag support

### Development Tools
- **Babel**: JavaScript compilation
- **Jest**: Testing framework with Expo preset
- **ESLint & Prettier**: Code quality and formatting

## 📱 Platform Support

### Web Application
- Professional desktop interface
- Optimized for modern browsers
- Responsive design for tablets and large screens
- Advanced hover states and focus management

### Mobile Application  
- Native iOS and Android support
- Touch-optimized interactions
- Platform-specific UI patterns
- Offline capabilities

## 🎨 Design System

### Color Palette
```typescript
export const LBSColors = {
  BlueLBS: '#003B71',      // Primary brand blue
  RedLBS: '#CC4969',       // Primary brand red
  BorderBlue: '#2563EB',   // Standard border color
  White: '#FFFFFF',
  Black: '#000000',
  GrayText: 'rgba(0, 0, 0, 0.7)',
  GrayLight: '#37474F',
  GrayBorder: '#E5E7EB',
  Background: '#F8FAFD',
}
```

### Components
- **InputLbs**: Platform-optimized input fields with responsive design
- **ButtonLbs**: Consistent button styling across platforms with hover states
- **DropdownWebLbs**: Modern dropdown using Tamagui Select with accessibility features
- **DropdownLbs**: Legacy dropdown component (being phased out)
- **LBSButton**: Alternative button implementation
- **DropzoneWrapper_Lbs**: File upload dropzone for web platforms
- **Web Components**: Header, Footer, FeatureCard, ServiceCard, TestimonialCard
- **Platform Detection**: Automatic web/mobile component switching

## 📂 Project Structure

```
LBS/
├── app/                          # Application screens (Expo Router)
│   ├── _layout.tsx              # Root layout with providers
│   ├── index.tsx                # Mobile landing/splash screen
│   ├── index.web.tsx            # Web homepage with marketing content
│   ├── landing.tsx              # Mobile landing page
│   ├── landing.web.tsx          # Web landing page (alternative)
│   ├── login.tsx                # Mobile login
│   ├── login.web.tsx            # Web login with responsive design
│   ├── signup.tsx               # Mobile signup
│   ├── signup.web.tsx           # Web signup with dropdown integration
│   ├── otpverify.tsx            # OTP verification screen
│   ├── fileupload.tsx           # File upload functionality
│   └── testdashedborder.tsx     # UI testing component
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── ButtonLbs.tsx        # Platform-aware button component
│   │   ├── InputLbs.tsx         # Platform-optimized input component
│   │   ├── DropdownLbs.tsx      # Legacy dropdown component
│   │   ├── DropdownWebLbs.tsx   # Modern Tamagui-based dropdown
│   │   ├── LBSButton.tsx        # Alternative button component
│   │   ├── DropzoneWrapper_Lbs.tsx # File dropzone wrapper
│   │   └── web/                 # Web-specific components
│   │       ├── HeaderLbs.tsx    # Web header with language selector
│   │       ├── LandingHeaderLbs.tsx # Landing page header
│   │       ├── FooterLbs.tsx    # Web footer
│   │       ├── FeatureCardLbs.tsx # Feature showcase cards
│   │       ├── ServiceCardLbs.tsx # Service offering cards
│   │       ├── TestimonialCardLbs.tsx # Customer testimonials
│   │       ├── Feedbacklbs.tsx  # Feedback components
│   │       └── SeparatorLbsHomepage.tsx # Homepage separators
│   ├── constants/
│   │   ├── Colors.ts            # Brand colors and design tokens
│   │   └── languages.js         # Language configuration
│   ├── locales/                 # Internationalization files
│   │   ├── SignIn/              # Login screen translations
│   │   │   ├── en.json          # English translations
│   │   │   ├── hi.json          # Hindi translations
│   │   │   ├── te.json          # Telugu translations
│   │   │   ├── ml.json          # Malayalam translations
│   │   │   ├── es-MX.json       # Spanish (Mexico)
│   │   │   ├── es-JM.json       # Spanish (Jamaica)
│   │   │   ├── fil.json         # Filipino translations
│   │   │   └── ht.json          # Haitian Creole
│   │   └── SignUp/              # Signup screen translations
│   │       └── [same structure as SignIn]
│   ├── localization/
│   │   └── i18n.js              # i18n configuration and utilities
│   ├── utils/
│   │   └── responsive.ts        # Responsive design utilities
│   ├── apollo/
│   │   └── client.ts            # GraphQL Apollo client setup
│   └── assets/                  # Images, fonts, icons
│       ├── images/              # Application images
│       │   ├── social_media/    # Social login icons
│       │   ├── homepage_icons/  # Homepage feature icons
│       │   ├── professional/    # Professional service images
│       │   └── footer/          # Footer images and testimonials
│       ├── fonts/
│       │   └── SpaceMono-Regular.ttf
│       └── flags/               # Country flag images
│           ├── india.png
│           └── usa.png
├── types/                       # TypeScript type definitions
│   └── images.d.ts              # Image type declarations
├── clear/                       # Development logs
│   └── _logs/                   # Debug log files
├── tamagui.config.ts            # Tamagui configuration
├── babel.config.js              # Babel configuration
├── tsconfig.json                # TypeScript configuration
├── expo-env.d.ts                # Expo type definitions
├── app.json                     # Expo app configuration
├── azure-pipelines.yml          # CI/CD pipeline configuration
└── package.json                 # Dependencies and scripts
```

## 🌐 Getting Started

### Prerequisites
- Node.js (v20.19.2 or compatible)
- npm (v10.8.2 or compatible) or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)
- Modern web browser (for web development)

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd LBS
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on specific platforms**
   ```bash
   # Web
   expo start --web
   # or
   npm run web
   
   # iOS (requires iOS Simulator)
   expo start --ios
   # or  
   npm run ios
   
   # Android (requires Android Studio/Emulator)
   expo start --android
   # or
   npm run android
   
   # All platforms
   expo start
   # or
   npm start
   ```

### Environment Setup

Create necessary environment files:
```bash
# .env.local (create in project root)
EXPO_PUBLIC_API_URL=your_api_url
EXPO_PUBLIC_GRAPHQL_ENDPOINT=your_graphql_endpoint

# Optional: For development
EXPO_PUBLIC_ENV=development
```

### Development Commands
```bash
# Start development server with options
expo start --clear          # Clear cache and start
expo start --tunnel          # Start with tunnel for external devices
expo start --offline         # Start in offline mode

# Build commands
expo run:ios                 # Build and run on iOS
expo run:android             # Build and run on Android
expo run:web                 # Build and run web version

# Testing
npm test                     # Run Jest tests
npm run test:watch           # Run tests in watch mode
```

## 🔧 Development

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Platform-specific optimizations

### Component Development
```typescript
// Example: Creating a new platform-aware component
import { Platform } from 'react-native'
import { YStack, Text } from 'tamagui'
import { LBSColors } from '../constants/Colors'

export const MyComponent = () => {
  const isWeb = Platform.OS === 'web'
  
  return (
    <YStack
      backgroundColor={LBSColors.Background}
      padding={isWeb ? "$4" : "$3"}
      borderRadius={isWeb ? "$3" : "$2"}
    >
      <Text color={LBSColors.BlueLBS}>
        Platform: {Platform.OS}
      </Text>
    </YStack>
  )
}
```

### Using LBS Components
```typescript
import { InputLbs } from '../components/InputLbs'
import { ButtonLbs } from '../components/ButtonLbs'
import { DropdownWebLbs } from '../components/DropdownWebLbs'

// Input with validation
<InputLbs
  placeholder="Enter email"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
  autoCapitalize="none"
/>

// Button with loading state
<ButtonLbs
  title="Submit"
  onPress={handleSubmit}
  backgroundColor={LBSColors.BlueLBS}
  loading={isSubmitting}
/>

// Dropdown for selections
<DropdownWebLbs
  options={roleOptions}
  selectedValue={selectedRole}
  onValueChange={setSelectedRole}
  placeholder="Select Role"
/>
```

### Internationalization
```typescript
import { t } from '../localization/i18n'

// Usage in components
<Text>{t('welcome_message')}</Text>
```

## 🚀 Deployment

### Web Deployment
```bash
# Build for production
expo export --platform web

# Or using Expo build service
eas build --platform web

# Deploy to static hosting (Netlify, Vercel, etc.)
npm run build:web && npm run deploy
```

### Mobile App Deployment
```bash
# Using EAS Build (recommended)
eas build --platform ios --profile production
eas build --platform android --profile production

# Submit to app stores
eas submit --platform ios
eas submit --platform android

# Legacy Expo build (deprecated)
expo build:ios --type app-store
expo build:android --type app-bundle
```

### Environment-Specific Builds
```bash
# Development builds
eas build --platform all --profile development

# Preview builds for testing
eas build --platform all --profile preview

# Production builds
eas build --platform all --profile production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


### Coding Guidelines
- Follow TypeScript best practices and strict type checking
- Use LBS design system colors and components consistently
- Implement platform-specific optimizations using `Platform.OS`
- Add proper internationalization support with the `t()` function
- Write comprehensive tests for components and utilities
- Follow Expo and React Native best practices
- Use semantic commit messages (feat:, fix:, docs:, etc.)
- Ensure responsive design for all screen sizes
- Optimize performance for both web and mobile platforms
- Document component props and usage examples

### Code Quality
- ESLint configuration for code quality
- Prettier for consistent code formatting
- TypeScript strict mode enabled
- Component-level testing with Jest
- Platform-specific testing strategies

## 🏗 Architecture Overview

### Application Structure
- **Expo Router**: File-based routing with automatic screen registration
- **Tamagui Provider**: Universal design system wrapping the entire app
- **Apollo Client**: GraphQL client for API communication and state management
- **Platform Detection**: Automatic component selection based on platform
- **Responsive Design**: Breakpoint-based layouts for optimal user experience

### Key Design Patterns
- **Platform-Specific Components**: Separate implementations for web/mobile
- **Design System**: Centralized colors, spacing, and component library
- **Internationalization**: Dynamic language switching with persistent storage
- **File Upload**: Progressive enhancement with web drag-and-drop support
- **Form Validation**: Consistent validation patterns across all screens

## 🔧 Troubleshooting

### Common Issues

#### Metro/Expo Start Issues
```bash
# Clear cache and restart
expo start --clear

# Reset Metro bundler
npx expo start --clear --reset-cache

# Clean node modules
rm -rf node_modules && npm install
```

#### Platform-Specific Issues
```bash
# iOS Simulator not opening
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer

# Android issues
expo start --android --clear

# Web build issues
expo start --web --clear
```

#### Dependencies Issues
```bash
# Update Expo SDK
npx expo upgrade

# Check for dependency conflicts
npm ls --depth=0

# Install peer dependencies
npx expo install --fix
```

### Development Tips
- Use `expo doctor` to check for common configuration issues
- Check `expo-env.d.ts` for TypeScript configuration
- Verify `tamagui.config.ts` for design system setup
- Use platform-specific file extensions (`.web.tsx`, `.native.tsx`) when needed
- Test on multiple devices and screen sizes regularly
```

## 📄 License

This project is proprietary software owned by Live Best Services.

## 📞 Support

For support and inquiries:
- Website: [Live Best Services](https://livebestservices.com)
- Email: support@livebestservices.com
- Documentation: [Internal Documentation](link-to-docs)

---

**Live Best Services** - Empowering individuals to live their best lives with compassionate, personalized care.