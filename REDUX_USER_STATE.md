# Redux User State Management

This document explains how to use the Redux user state management system throughout the application.

## Overview

The user state management system stores the user information (including userId) from the login response and makes it available throughout the entire application using Redux and AsyncStorage for persistence.

## Files Created/Modified

### Redux Setup
- `src/store/slices/userSlice.ts` - User state slice with actions
- `src/store/index.ts` - Updated store configuration
- `src/hooks/useAuth.ts` - Authentication hook with Redux integration
- `src/hooks/useUser.ts` - Simple selector hook for user data

### Components
- `src/components/common/UserProfile.tsx` - Example component showing usage

## Usage

### 1. Authentication (Login)

```tsx
import { useAuth } from '@/hooks/useAuth';

const LoginComponent = () => {
  const { login, loading, isAuthenticated, userId } = useAuth();

  const handleLogin = async () => {
    const result = await login(email, password);
    if (result.success) {
      // User is now logged in and userId is stored in Redux
      console.log('Logged in user ID:', result.data?.userId);
    }
  };

  return (
    // Your login form JSX
  );
};
```

### 2. Accessing User Data in Any Component

```tsx
import { useUser } from '@/hooks/useUser';

const AnyComponent = () => {
  const { userId, isAuthenticated, message, statusCode } = useUser();

  if (!isAuthenticated) {
    return <Text>Please log in</Text>;
  }

  return (
    <View>
      <Text>Welcome! Your user ID is: {userId}</Text>
      <Text>Status: {message}</Text>
    </View>
  );
};
```

### 3. Logout

```tsx
import { useAuth } from '@/hooks/useAuth';

const LogoutButton = () => {
  const { logout, isAuthenticated } = useAuth();

  const handleLogout = async () => {
    await logout(); // Clears Redux state and AsyncStorage
  };

  if (!isAuthenticated) return null;

  return <Button onPress={handleLogout}>Logout</Button>;
};
```

### 4. Protected Routes/Components

```tsx
import { useUser } from '@/hooks/useUser';

const ProtectedComponent = () => {
  const { isAuthenticated, userId } = useUser();

  if (!isAuthenticated) {
    // Redirect to login or show login prompt
    return <LoginPrompt />;
  }

  // Component content for authenticated users
  return (
    <View>
      <Text>Protected content for user: {userId}</Text>
    </View>
  );
};
```

## State Structure

The user state contains:
- `userId: string | null` - The user ID from login response
- `isAuthenticated: boolean` - Whether user is logged in
- `message: string | null` - Message from login response
- `statusCode: number | null` - Status code from login response

## Persistence

The user state is automatically persisted to AsyncStorage and restored when the app restarts. This means:
- Users stay logged in between app sessions
- The userId is always available once logged in
- Manual logout clears both Redux state and AsyncStorage

## Available Actions

- `setUser({ userId, message, statusCode })` - Set user data after login
- `clearUser()` - Clear user data (logout)
- `updateUserMessage(message)` - Update the message
- `restoreUser(userState)` - Restore user state from storage

## Integration with GraphQL

The login mutation response automatically populates the Redux store:

```typescript
// From login mutation response:
{
  login: {
    message: "Login successful",
    statusCode: 200,
    userId: "user123"
  }
}

// Automatically stored in Redux as:
{
  user: {
    userId: "user123",
    isAuthenticated: true,
    message: "Login successful",
    statusCode: 200
  }
}
```

## Best Practices

1. **Use `useUser()` for simple data access** - When you only need to read user data
2. **Use `useAuth()` for authentication actions** - When you need login/logout functionality
3. **Check authentication state** - Always check `isAuthenticated` before showing protected content
4. **Handle loading states** - Use the `loading` state from `useAuth()` during login
5. **Graceful degradation** - Handle cases where user is not authenticated

## Example: Complete Login Flow

```tsx
// login.web.tsx (already implemented)
import { useAuth } from '@/hooks/useAuth';

const LoginScreen = () => {
  const { login, loading, isAuthenticated } = useAuth();
  
  const handleLogin = async () => {
    const result = await login(email, password);
    if (result.success) {
      // User data is now in Redux store
      router.push('/dashboard');
    }
  };
  
  // Component implementation...
};
```

```tsx
// dashboard.tsx (example)
import { useUser } from '@/hooks/useUser';

const Dashboard = () => {
  const { userId, isAuthenticated } = useUser();
  
  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }
  
  return (
    <View>
      <Text>Welcome back! User ID: {userId}</Text>
      {/* Dashboard content */}
    </View>
  );
};
```
