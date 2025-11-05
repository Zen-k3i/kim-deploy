"use client";

import React from "react";
import { ChangePasswordForm } from "@/components/auth/ChangePasswordForm";
import { AuthBranding2 } from "@/components/auth/AuthBranding2";
import { BackButton } from "@/components/auth/BackButton";

const ChangePasswordPage = () => {
  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-white">
      <div className="w-full lg:w-1/2 flex flex-col p-8 bg-white">
        <BackButton />
        <div className="flex-1 flex items-center justify-center">
          <ChangePasswordForm />
        </div>
      </div>
      <AuthBranding2 />
    </div>
  );
};

export default ChangePasswordPage;
