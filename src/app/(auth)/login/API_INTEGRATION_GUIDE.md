# Login API Integration Guide

## Overview

This guide explains how to integrate the login page with your backend API and handle user authentication with role-based redirects.

## Current Setup

The login page currently uses **fake/demo credentials** for demonstration:

- **Regular User**: `demo@sqlyst.com` / `demo123` → redirects to `/dashboard`
- **Admin User**: `admin@sqlyst.com` / `admin123` → redirects to `/admin`

## Integration Steps

### Step 1: Update the Auth Service

Replace the fake login logic in `src/services/authService.ts`:

```typescript
import { baseUrl } from "@/services/constants";
import { User } from "next-auth";

export const loginService = async (credentials: {
  email: string;
  password: string;
}) => {
  try {
    const res = await fetch(`${baseUrl}/auth/login`, {
      method: "POST",
      body: JSON.stringify(credentials),
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    return data;
  } catch (e) {
    console.log("Error:", e);
    throw e;
  }
};
```

### Step 2: Expected Backend Response

Your backend should return a response with this structure:

```json
{
  "status": 200,
  "payload": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "User Name",
    "role": "admin",
    "isAdmin": true,
    "token": "jwt-token-here"
  }
}
```

### Step 3: User Fields Required

The user object MUST include at least one of these fields for role checking:

- `role`: string (e.g., "admin", "user")
- `isAdmin`: boolean

### Step 4: Authentication Flow

```
1. User enters credentials on login page
2. Form validation (email format, password length)
3. Credentials sent to backend via loginService
4. Backend validates and returns user object with role info
5. NextAuth stores user in session
6. Login page checks user.isAdmin or user.role
7. Redirect:
   - If admin → `/admin`
   - If regular user → `/dashboard`
```

### Step 5: Update Login Page Logic

In `src/app/(auth)/login/page.tsx`, replace the fake login logic:

```typescript
// Replace this block in handleSubmit():
try {
  const trimmedEmail = formData.email.trim();
  const password = formData.password;

  // Call your API
  const response = await loginService({
    email: trimmedEmail,
    password,
  });

  if (response.status !== 200) {
    setErrors({
      general: response.detail || "Invalid email or password",
    });
    return;
  }

  // User object will be available in session via NextAuth
  const user = response.payload;

  // Redirect based on role
  if (user.isAdmin || user.role === "admin") {
    router.push("/admin");
  } else {
    router.push("/dashboard");
  }
} catch (error) {
  console.error("Login error:", error);
  setErrors({
    general: "An error occurred. Please try again later.",
  });
}
```

## Role-Based Access Control

### Protected Routes

Admin routes are protected by middleware in `src/middleware.ts`:

```typescript
matcher: ["/admin/:path*", "/dashboard/:path*", "/profile/:path*"];
```

If a non-admin user tries to access `/admin`, they're automatically redirected to `/dashboard`.

### Admin Page Components

The admin dashboard includes:

- **User Management** - View/create users, manage roles
- **System Status** - Monitor API, database, cache, storage
- **Analytics** - System performance insights
- **Settings** - Configuration and security options

## Helper Functions

Use these helpers in your code:

```typescript
import { isUserAdmin } from "@/lib/auth.helper";

// Check if current user is admin
const isAdmin = isUserAdmin(session?.user);

if (isAdmin) {
  // Show admin-only features
}
```

## Demo Testing

To test the authentication flow with demo credentials:

1. **Regular User Login**:

   - Email: `demo@sqlyst.com`
   - Password: `demo123`
   - Redirect: Dashboard

2. **Admin Login**:
   - Email: `admin@sqlyst.com`
   - Password: `admin123`
   - Redirect: Admin Dashboard

## NextAuth Configuration

User data is stored in the JWT token via callbacks in `src/app/api/auth/[...nextauth].ts`:

```typescript
callbacks: {
  async jwt({ token, user }) {
    return { ...token, ...user };
  },
  async session({ session, token }) {
    session.user = token;
    return session;
  },
}
```

This ensures user role information is always available in the session.

## Security Notes

⚠️ **Important**:

1. **Always validate roles on the backend** - Never trust client-side role checks
2. **Use HTTPS** - Always use HTTPS in production
3. **Validate tokens** - Verify JWT tokens on the backend
4. **Set NEXTAUTH_SECRET** - Configure in `.env.local`:
   ```
   NEXTAUTH_SECRET=your-secret-key-here
   ```

## Troubleshooting

### User not redirecting to admin page

- Check that `user.isAdmin === true` or `user.role === "admin"`
- Verify the user object is being returned from your API
- Check NextAuth callbacks are properly storing the user data

### Middleware not protecting admin routes

- Ensure middleware.ts is in `src/` directory
- Check matcher patterns are correct
- Verify NextAuth session strategy is "jwt"

### Session not persisting

- Check NEXTAUTH_SECRET is set
- Verify callback functions in auth configuration
- Check browser cookies are enabled

## Next Steps

1. ✅ Create backend endpoint at `/auth/login`
2. ✅ Return user object with role information
3. ✅ Test with regular and admin users
4. ✅ Implement additional admin features
5. ✅ Add more role types as needed
