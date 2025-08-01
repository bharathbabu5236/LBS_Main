// Test script for OTP verification mutation
// This is a demonstration of how the mutation works

const testOtpVerification = {
  // Example mutation structure as requested
  mutation: `
    mutation VerifyOtp($email: String, $phoneNumber: String, $otp: String!) {
      verifyOtp(email: $email, phoneNumber: $phoneNumber, otp: $otp) {
        success
        message
        token
        user {
          id
          email
          firstName
          lastName
          phoneNumber
          userType
          createdAt
        }
      }
    }
  `,
  
  // Example variables for the mutation
  variables: {
    email: "user@example.com",
    phoneNumber: "+1234567890", 
    otp: "123456"
  },
  
  // Expected response structure
  expectedResponse: {
    data: {
      verifyOtp: {
        success: true,
        message: "OTP verified successfully",
        token: "jwt_token_here",
        user: {
          id: "user_id",
          email: "user@example.com",
          firstName: "John",
          lastName: "Doe",
          phoneNumber: "+1234567890",
          userType: "PATIENT",
          createdAt: "2025-07-18T10:00:00Z"
        }
      }
    }
  }
};

const testResendOtp = {
  // Resend OTP mutation structure
  mutation: `
    mutation ResendOtp($email: String, $phoneNumber: String) {
      resendOtp(email: $email, phoneNumber: $phoneNumber) {
        success
        message
        otp
      }
    }
  `,
  
  // Example variables for resend mutation
  variables: {
    email: "user@example.com",
    phoneNumber: "+1234567890"
  },
  
  // Expected response structure
  expectedResponse: {
    data: {
      resendOtp: {
        success: true,
        message: "OTP has been resent successfully",
        otp: "654321" // This might not be returned in production for security
      }
    }
  }
};

console.log('OTP Verification Mutation Test Structure:', JSON.stringify(testOtpVerification, null, 2));
console.log('\nResend OTP Mutation Test Structure:', JSON.stringify(testResendOtp, null, 2));

module.exports = {
  testOtpVerification,
  testResendOtp
};
