"use client";

import React from "react";
import { LoginForm } from "@/components/auth/LoginForm";
import { AuthBrandingLogin } from "@/components/auth/AuthBrandingLogin";

const LoginPage = () => {
  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-white">
      {/* Left Side - Branding */}
      <AuthBrandingLogin />

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
