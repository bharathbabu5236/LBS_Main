# Role-Based Navigation Implementation

## Overview
Implemented automatic navigation based on selected user role in the edit profile screens. After a user successfully updates their profile with a selected role, the application will automatically navigate them to the appropriate role-specific information screen.

## Navigation Rules
- **RN / Registered Nurse** → Navigate to `/(onboarding)/RNLicenseInfo`
- **CNA / Certified Nursing Assistant** → Navigate to `/(onboarding)/CNAInfo`
- **LPN/LVN / Licensed Practical Nurse / Licensed Vocational Nurse** → Navigate to `/(onboarding)/LpnLvnInfo`
- **APRN / Advanced Practice Registered Nurse** → Navigate to `/(onboarding)/APRNInfo`

## Files Modified

### 1. `app/(onboarding)/editprofile.web.tsx`
- Added Redux dispatch import: `useAppDispatch`
- Added user slice action import: `setUserRole`
- Added `navigateBasedOnRole()` helper function
- Updated GraphQL mutation success handler to call navigation function
- Added role normalization for flexible matching
- **Fixed date format issue**: Added date validation and formatting for GraphQL LocalDate

### 2. `app/(onboarding)/editprofile.tsx`
- Added Redux dispatch import: `useAppDispatch`
- Added user slice action import: `setUserRole`
- Added `navigateBasedOnRole()` helper function
- Updated `handleUpdateProfile()` to call navigation function after success
- Added role normalization for flexible matching
- **Fixed date format issue**: Added date validation and formatting for GraphQL LocalDate

### 3. `src/utils/dateUtils.ts` (New File)
- Created centralized date utility functions
- Handles conversion from DD/MM/YYYY and MM/DD/YYYY to YYYY-MM-DD format
- Provides validation for GraphQL LocalDate compatibility
- Includes helper functions for date validation and formatting

## Date Format Fix

### Problem
GraphQL server expects `dateOfBirth` field as `LocalDate` type, but the form was sending strings in DD/MM/YYYY format, causing parsing errors.

### Solution
- Created `formatDateForGraphQL()` function to convert dates to YYYY-MM-DD format
- Added `isValidDateForGraphQL()` for client-side validation
- Enhanced user experience with real-time validation feedback
- Supports multiple input formats: DD/MM/YYYY, MM/DD/YYYY, YYYY-MM-DD

### Date Utility Functions
```typescript
// Convert to GraphQL-compatible format
formatDateForGraphQL("26/02/1990") // Returns "1990-02-26"

// Validate date format
isValidDateForGraphQL("26/02/1990") // Returns true

// Display formatting
formatDateForDisplay("1990-02-26") // Returns "26/02/1990"
```

## Features

### Role Normalization
The navigation function normalizes role names to handle various formats:
- Case-insensitive matching
- Supports both abbreviated and full names
- Handles variations like "LPN/LVN", "LPN", "LVN"

### Redux Integration
- Updates user role in Redux state before navigation
- Maintains consistency between form data and global state
- Enables other components to access the selected role

### Fallback Handling
- Unknown or unselected roles remain on the current page
- Logs unknown roles for debugging
- Graceful degradation for edge cases

## Usage Flow

1. User fills out edit profile form
2. User selects a role from the dropdown
3. User clicks "Update Profile"
4. Profile is successfully updated via GraphQL mutation
5. System automatically:
   - Updates user role in Redux state
   - Navigates to appropriate role-specific screen

## Example Implementation

```tsx
// Helper function in both mobile and web versions
const navigateBasedOnRole = (selectedRole: string) => {
  // Update user role in Redux state
  if (selectedRole && selectedRole !== 'Select A Role') {
    dispatch(setUserRole(selectedRole));
  }

  // Normalize role name and navigate
  const normalizedRole = selectedRole?.toUpperCase().trim();
  
  switch (normalizedRole) {
    case 'RN':
    case 'REGISTERED NURSE':
      router.push('/(onboarding)/RNLicenseInfo');
      break;
    // ... other cases
  }
};
```

## Dependencies
- **Redux**: For state management
- **Expo Router**: For navigation
- **Apollo Client**: For GraphQL mutations (web version)
- **React Native Alert**: For user feedback

## Error Handling
- Form validation ensures role is selected
- GraphQL mutation errors are handled gracefully
- Unknown roles are logged but don't crash the app
- Navigation only occurs after successful profile update

## Future Enhancements
- Add loading states during navigation
- Implement role-specific validation
- Add analytics tracking for role selections
- Support for role changes with confirmation dialogs
