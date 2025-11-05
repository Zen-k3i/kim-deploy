/**
 * Authentication Helper
 *
 * This file contains authentication utilities and API integration helpers.
 * When you're ready to connect to a real API, replace the fake login logic
 * in the login page with these functions.
 */

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  data?: {
    user: {
      id: string;
      email: string;
      name: string;
      role?: string;
    };
    token: string;
    refreshToken?: string;
  };
  error?: {
    message: string;
    code?: string;
  };
}

/**
 * API Login Function - Replace the fake login with this
 *
 * Usage in login page:
 * ```typescript
 * import { loginUser } from '@/lib/auth.helper';
 *
 * // In handleSubmit:
 * const result = await loginUser({
 *   email: trimmedEmail,
 *   password
 * });
 *
 * if (result.success) {
 *   // Store token, update auth state, redirect
 *   localStorage.setItem('token', result.data.token);
 *   router.push('/dashboard');
 * } else {
 *   setErrors({ general: result.error?.message });
 * }
 * ```
 */
export async function loginUser(
  credentials: LoginCredentials
): Promise<LoginResponse> {
  try {
    // Replace with your actual API endpoint
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: {
          message: data.message || "Login failed",
          code: data.code,
        },
      };
    }

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      error: {
        message: "Network error. Please check your connection.",
      },
    };
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  const token = localStorage.getItem("token");
  return !!token;
}

/**
 * Get stored auth token
 */
export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

/**
 * Store auth token
 */
export function setAuthToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("token", token);
}

/**
 * Clear auth token (logout)
 */
export function clearAuthToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
}

/**
 * Logout function
 */
export async function logoutUser(): Promise<void> {
  try {
    // Optional: Call logout endpoint to invalidate token on server
    // await fetch('/api/auth/logout', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${getAuthToken()}`,
    //   },
    // });

    clearAuthToken();
  } catch (error) {
    console.error("Logout error:", error);
    // Clear token anyway
    clearAuthToken();
  }
}

/**
 * Validate JWT token format (basic check)
 */
export function isValidJWT(token: string): boolean {
  if (!token) return false;
  const parts = token.split(".");
  return parts.length === 3;
}

/**
 * Decode JWT payload (without verification - for display purposes only)
 * WARNING: Never trust this data for authorization decisions on the frontend
 */
export function decodeJWTPayload(token: string): Record<string, unknown> | null {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("JWT decode error:", error);
    return null;
  }
}

/**
 * Check if token is expired
 */
export function isTokenExpired(token: string): boolean {
  const payload = decodeJWTPayload(token);
  if (!payload || !payload.exp) return true;

  const currentTime = Math.floor(Date.now() / 1000);
  const exp = typeof payload.exp === "number" ? payload.exp : 0;
  return exp < currentTime;
}

/**
 * Check if user is admin (from session or token)
 * This is a helper function to be used on the client side
 */
export function isUserAdmin(user?: { isAdmin?: boolean; role?: string }): boolean {
  if (!user) return false;
  return user.isAdmin === true || user.role === "admin";
}
