# Apollo GraphQL Client Setup

This document describes the Apollo GraphQL client implementation for the LBS application.

## Overview

The Apollo Client is configured to communicate with the Live Best backend GraphQL endpoint for user authentication and data management.

## Files Structure

```
src/
├── apollo/
│   ├── client.ts           # Apollo Client configuration
│   ├── operations.ts       # GraphQL mutations and queries
│   └── utils.ts           # Utility functions for Apollo
└── hooks/
    └── useSignup.ts       # Custom hook for signup functionality
```

## Configuration

### Apollo Client (`src/apollo/client.ts`)

- **Endpoint**: `https://livebest-backend-app-hrhrdrc2ggebgzf4.centralus-01.azurewebsites.net/graphql/`
- **Cache**: InMemoryCache for optimal performance
- **Auth**: Bearer token authentication (ready for implementation)
- **Timeout**: 3 seconds to prevent long waits

### GraphQL Operations (`src/apollo/operations.ts`)

#### Signup Mutation
```graphql
mutation Signup($input: SignupInput!) {
  signup(input: $input) {
    id
    email
    firstName
    lastName
    phoneNumber
    userType
    createdAt
    message
  }
}
```

#### Input Types
- `SignupInput`: Contains email, firstName, lastName, phoneNumber, password, userType
- `LoginInput`: Contains email and password
- User types: `PATIENT`, `HCP`, `CORPORATE`

## Usage

### Signup Implementation

```tsx
import { useSignup } from '../hooks/useSignup';

const { signup, loading, error } = useSignup();

const handleSignup = async () => {
  try {
    const result = await signup({
      email: 'user@example.com',
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: '+1234567890',
      password: 'securePassword',
      userType: 'PATIENT'
    });
    
    if (result.data?.signup) {
      // Handle success
      console.log('User created:', result.data.signup);
    }
  } catch (error) {
    // Handle error
    console.error('Signup failed:', error);
  }
};
```

### Integration with Components

The signup functionality is integrated into `app/signup.web.tsx`:

1. **Form Fields**: Full name, middle name, last name, DOB, phone, email, password
2. **User Type Selection**: Dropdown with PATIENT, HCP, CORPORATE options
3. **Terms & Conditions**: Toggle switch for agreement
4. **Loading States**: Button shows "Creating Account..." when loading
5. **Error Handling**: Display errors in UI with styled error messages

## Provider Setup

The Apollo Provider is configured in `app/_layout.tsx`:

```tsx
<Provider store={store}>
  <ApolloProvider client={apolloClient}>
    <TamaguiProvider config={config} defaultTheme="light">
      {/* Your app components */}
    </TamaguiProvider>
  </ApolloProvider>
</Provider>
```

## Features

### Error Handling
- Network error handling with timeouts
- GraphQL error parsing and display
- User-friendly error messages

### Loading States
- Button disabled during requests
- Loading text feedback
- Prevents duplicate submissions

### Type Safety
- Full TypeScript support
- Proper interface definitions
- Type-safe GraphQL operations

### Future Enhancements

1. **Authentication Token Storage**: Implement secure token storage
2. **Refresh Token Logic**: Automatic token refresh
3. **Offline Support**: Queue mutations when offline
4. **Caching Strategies**: Implement smart caching policies
5. **Subscription Support**: Real-time updates via GraphQL subscriptions

## Testing

Use the `testApolloConnection` utility to verify GraphQL endpoint connectivity:

```tsx
import { testApolloConnection } from '../apollo/utils';

const isConnected = await testApolloConnection();
```

## Environment Variables

Consider using environment variables for the GraphQL endpoint:

```javascript
const GRAPHQL_ENDPOINT = process.env.EXPO_PUBLIC_GRAPHQL_ENDPOINT || 
  'https://livebest-backend-app-hrhrdrc2ggebgzf4.centralus-01.azurewebsites.net/graphql/';
```

## Security Considerations

1. **HTTPS Only**: Ensure all communications use HTTPS
2. **Token Security**: Store authentication tokens securely
3. **Input Validation**: Validate all inputs before sending to server
4. **Error Logging**: Log errors securely without exposing sensitive data
