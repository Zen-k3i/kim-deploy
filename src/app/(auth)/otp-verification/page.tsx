"use client";

import React from "react";
import { OTPForm } from "@/components/auth/OTPForm";
import { AuthBranding2 } from "@/components/auth/AuthBranding2";
import { BackButton } from "@/components/auth/BackButton";

const OTPVerificationPage = () => {
  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-white">
      <div className="w-full lg:w-1/2 flex flex-col p-8 ">
        <BackButton />
        <div className="flex-1 flex items-center justify-center">
          <OTPForm />
        </div>
      </div>
      <AuthBranding2 />
    </div>
  );
};

export default OTPVerificationPage;
