"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { AuthBranding2 } from "@/components/auth/AuthBranding2";

const PasswordResetSuccessPage = () => {
  const router = useRouter();

  const handleBackToDashboard = () => {
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-white">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col p-8  items-center justify-center">
        <div className="w-full max-w-md space-y-8 text-center">
          {/* Header */}
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
              Password Reset Complete!
            </h1>
          </div>
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-[#33D7A3] border-2 border-[#8CF0CF] rounded-full flex items-center justify-center shadow-lg">
              <Check className="w-16 h-16 text-white" />
            </div>
          </div>

          {/* Message */}
          <div className="space-y-4">
            <p className="text-gray-600 text-base leading-relaxed">
              Your password has been reset successfully. You can now sign in{" "}
              <span className="font-semibold">with your new password.</span>
            </p>
          </div>

          {/* Back to Login Button */}
          <Button
            onClick={handleBackToDashboard}
            className="w-full h-12 hover:shadow-lg cursor-pointer"
          >
            Go to Dashboard
          </Button>
        </div>
      </div>

      {/* Right Side - Branding (Hidden on mobile) */}
      <AuthBranding2 />
    </div>
  );
};

export default PasswordResetSuccessPage;
