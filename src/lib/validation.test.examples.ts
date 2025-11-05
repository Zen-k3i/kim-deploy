/**
 * Validation Test Examples
 *
 * This file contains example inputs to test the login form validations.
 * You can use these in your browser console or for automated testing.
 */

export const ValidationTestCases = {
  // ✅ VALID INPUTS
  valid: {
    normalEmail: "user@example.com",
    emailWithSubdomain: "admin@mail.company.com",
    emailWithNumbers: "user123@test.com",
    validPassword: "password123",
    longPassword: "a".repeat(127), // Max allowed - 1
  },

  // ❌ INVALID EMAILS
  invalidEmails: {
    empty: "",
    noAtSign: "userexample.com",
    noUsername: "@example.com",
    noDomain: "user@",
    noTLD: "user@example",
    multipleAtSigns: "user@@example.com",
    withSpaces: "user @example.com",
    tooLong: "a".repeat(250) + "@test.com", // Exceeds 254 chars
    specialCharsInvalid: "user name@example.com",
  },

  // ❌ INVALID PASSWORDS
  invalidPasswords: {
    empty: "",
    tooShort: "12345", // Less than 6 chars
    tooLong: "a".repeat(129), // Exceeds 128 chars
  },

  // 🔄 EDGE CASES WITH SPACES
  spaceCases: {
    emailWithLeadingSpace: "  user@example.com",
    emailWithTrailingSpace: "user@example.com  ",
    emailWithBothSpaces: "  user@example.com  ",
    emailWithInternalSpaces: "user @example.com", // Should be invalid
    passwordWithSpaces: "pass word", // Spaces in password are OK
  },

  // 🌍 UNICODE AND SPECIAL CHARACTERS
  unicodeCases: {
    emojiEmail: "user😀@example.com", // Technically invalid
    accentedEmail: "user@café.com", // Some systems allow
    chineseEmail: "用户@example.com", // Internationalized email
  },

  // 📊 CHARACTER LIMIT TESTING
  limitTests: {
    emailAtLimit: "a".repeat(240) + "@example.com", // Exactly 254 chars
    emailOverLimit: "a".repeat(241) + "@example.com", // Exceeds 254 chars
    passwordAtMinLimit: "123456", // Exactly 6 chars
    passwordAtMaxLimit: "a".repeat(128), // Exactly 128 chars
    passwordOverMaxLimit: "a".repeat(129), // Exceeds 128 chars
  },
};

/**
 * Test runner helper
 *
 * Usage in browser console:
 * ```javascript
 * import { testValidation } from '@/lib/validation.test.examples';
 * testValidation('user@example.com', 'password123');
 * ```
 */
export function testValidation(email: string, password: string) {
  const MAX_EMAIL_LENGTH = 254;
  const MAX_PASSWORD_LENGTH = 128;
  const MIN_PASSWORD_LENGTH = 6;

  const results = {
    email: {
      value: email,
      length: email.length,
      trimmedLength: email.trim().length,
      isValid: true,
      errors: [] as string[],
    },
    password: {
      value: password,
      length: password.length,
      isValid: true,
      errors: [] as string[],
    },
  };

  // Email validation
  if (!email) {
    results.email.isValid = false;
    results.email.errors.push("Email is required");
  }

  const trimmedEmail = email.trim();
  if (trimmedEmail.length > MAX_EMAIL_LENGTH) {
    results.email.isValid = false;
    results.email.errors.push(
      `Email exceeds ${MAX_EMAIL_LENGTH} characters (${trimmedEmail.length})`
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(trimmedEmail)) {
    results.email.isValid = false;
    results.email.errors.push("Invalid email format");
  }

  // Password validation
  if (!password) {
    results.password.isValid = false;
    results.password.errors.push("Password is required");
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    results.password.isValid = false;
    results.password.errors.push(
      `Password too short (minimum ${MIN_PASSWORD_LENGTH}, got ${password.length})`
    );
  }

  if (password.length > MAX_PASSWORD_LENGTH) {
    results.password.isValid = false;
    results.password.errors.push(
      `Password too long (maximum ${MAX_PASSWORD_LENGTH}, got ${password.length})`
    );
  }

  return results;
}

/**
 * Batch test multiple cases
 */
export function runBatchTests() {
  const testCases = [
    { email: "user@example.com", password: "password123", expected: "valid" },
    { email: "", password: "password123", expected: "invalid" },
    { email: "user@example.com", password: "12345", expected: "invalid" },
    {
      email: "  user@example.com  ",
      password: "password123",
      expected: "valid",
    },
    { email: "invalid-email", password: "password123", expected: "invalid" },
  ];

  console.log("Running validation tests...\n");

  testCases.forEach((testCase, index) => {
    const result = testValidation(testCase.email, testCase.password);
    const passed =
      (testCase.expected === "valid" &&
        result.email.isValid &&
        result.password.isValid) ||
      (testCase.expected === "invalid" &&
        (!result.email.isValid || !result.password.isValid));

    console.log(
      `Test ${index + 1}: ${passed ? "✅ PASS" : "❌ FAIL"} (expected: ${
        testCase.expected
      })`
    );
    console.log(
      "  Email:",
      testCase.email,
      "→",
      result.email.isValid ? "✓" : "✗"
    );
    if (result.email.errors.length > 0) {
      console.log("    Errors:", result.email.errors);
    }
    console.log(
      "  Password:",
      testCase.password,
      "→",
      result.password.isValid ? "✓" : "✗"
    );
    if (result.password.errors.length > 0) {
      console.log("    Errors:", result.password.errors);
    }
    console.log("");
  });
}

/**
 * Visual overflow test data
 * Use this to test if the UI handles long inputs properly
 */
export const OverflowTestData = {
  longEmail: "a".repeat(260) + "@example.com",
  longPassword: "p".repeat(140),
  multilineAttempt: "user\n@example.com",
  tabAttempt: "user\t@example.com",
};

/**
 * Example usage:
 *
 * // In browser console:
 * import { ValidationTestCases, testValidation, runBatchTests } from '@/lib/validation.test.examples';
 *
 * // Test single input
 * testValidation('test@example.com', 'password123');
 *
 * // Run all batch tests
 * runBatchTests();
 *
 * // Test specific case
 * testValidation(ValidationTestCases.invalidEmails.tooLong, 'password123');
 */

