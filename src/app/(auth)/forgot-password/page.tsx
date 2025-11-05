"use client";

import React from "react";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { AuthBranding2 } from "@/components/auth/AuthBranding2";
import { BackButton } from "@/components/auth/BackButton";

const ForgotPasswordPage = () => {
  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-white">
      <div className="w-full lg:w-1/2 flex flex-col p-8 ">
        <BackButton href="/login" />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md space-y-8">
            <ForgotPasswordForm />
          </div>
        </div>
      </div>
      <AuthBranding2 />
    </div>
  );
};

export default ForgotPasswordPage;
