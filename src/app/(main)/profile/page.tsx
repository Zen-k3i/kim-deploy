"use client";

import React, { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProfileSummaryCard } from "@/components/profile/ProfileSummaryCard";
import { PersonalInformationForm } from "@/components/profile/PersonalInformationForm";
import { SecuritySettings } from "@/components/profile/SecuritySettings";
import { ChangeRecoveryEmailDialog } from "@/components/profile/ChangeRecoveryEmailDialog";
import { ChangePasswordDialog } from "@/components/profile/ChangePasswordDialog";
import { OTPVerificationDialog } from "@/components/profile/OTPVerificationDialog";
import { SuccessDialog } from "@/components/profile/SuccessDialog";
import { ErrorDialog } from "@/components/profile/ErrorDialog";
import { UserCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import userResponse from "@/lib/user.json";
import adminResponse from "@/lib/admin.json";

// Helper to format joined date (e.g., "October 2025")
function formatJoinedSince(isoDate?: string) {
  if (!isoDate) return "";
  try {
    const d = new Date(isoDate);
    return d.toLocaleString(undefined, { month: "long", year: "numeric" });
  } catch {
    return "";
  }
}

function normalizeGender(input?: string): "male" | "female" | "other" {
  const g = (input || "").toLowerCase();
  if (g === "male" || g === "m") return "male";
  if (g === "female" || g === "f") return "female";
  return "other";
}

const DEFAULT_AVATAR = "/profile/default_profile.png";

function mapJsonToProfile(
  data:
    | {
        first_name?: string;
        last_name?: string;
        email?: string;
        gender?: string;
        profile_image_url?: string;
        created_at?: string;
        isAdmin?: boolean;
      }
    | undefined,
  isAdminAuth?: boolean
) {
  return {
    firstName:
      data?.first_name && data.first_name.trim() ? data.first_name : "User",
    lastName: data?.last_name && data.last_name.trim() ? data.last_name : "",
    email: data?.email && data.email.trim() ? data.email : "",
    role: data?.isAdmin ?? isAdminAuth ? "Admin" : "User",
    joinedSince: formatJoinedSince(data?.created_at),
    gender: normalizeGender(data?.gender),
    avatarUrl:
      data?.profile_image_url && data.profile_image_url.trim()
        ? data.profile_image_url
        : DEFAULT_AVATAR,
    recoveryEmail: data?.email && data.email.trim() ? data.email : "",
    passwordLastChanged: "",
  };
}

function ProfilePageContent() {
  const { isAdmin } = useAuth();
  // Profile state - shared between ProfileSummaryCard and PersonalInformationForm
  // Choose dataset by role (admin uses admin.json, else user.json)
  const selected = (
    isAdmin ? (adminResponse as unknown) : (userResponse as unknown)
  ) as {
    success?: boolean;
    data?: {
      first_name?: string;
      last_name?: string;
      email?: string;
      gender?: string;
      profile_image_url?: string;
      created_at?: string;
      updated_at?: string;
      isAdmin?: boolean;
    };
  };
  const user = selected?.data;

  const [profileData, setProfileData] = useState(() =>
    mapJsonToProfile(user, isAdmin)
  );
  const [avatarVersion, setAvatarVersion] = useState(0);

  // Dialog states
  const [showChangePasswordDialog, setShowChangePasswordDialog] =
    useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [formData, setFormData] = useState<Record<string, unknown> | null>(
    null
  );
  const [errorMessage, setErrorMessage] = useState({
    title: "",
    description: "",
  });

  const handleChangePassword = () => {
    setShowChangePasswordDialog(true);
  };

  const [successMessage, setSuccessMessage] = useState({
    title: "",
    description: "",
  });

  const handlePasswordChangeSuccess = () => {
    setShowChangePasswordDialog(false);
    // Update password last changed date
    setProfileData((prev) => ({
      ...prev,
      passwordLastChanged: "Just now",
    }));

    setSuccessMessage({
      title: "Reset Successfully!",
      description: "You have successfully reset your password.",
    });
    setShowSuccessDialog(true);
  };

  const handlePasswordChangeError = (title: string, description: string) => {
    setShowChangePasswordDialog(false);
    setErrorMessage({ title, description });
    setShowErrorDialog(true);
  };

  const handleErrorClose = () => {
    setShowErrorDialog(false);
    setErrorMessage({ title: "", description: "" });
    // Re-open the password dialog to let user try again
    setShowChangePasswordDialog(true);
  };

  // URL-driven step state
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const step = searchParams.get("step"); // currentPassword | change-email | otp | null
  const openChange = step === "currentPassword" || step === "change-email";
  const openOTP = step === "otp";

  const setStep = (next: string | null) => {
    const p = new URLSearchParams(searchParams ?? undefined);
    if (next) p.set("step", next);
    else p.delete("step");
    const qs = p.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const handleChangeEmail = () => {
    setStep("currentPassword");
  };

  const handleDialogBack = () => {
    if (step === "currentPassword") setStep(null);
    else if (step === "change-email") setStep("currentPassword");
  };

  const handleDialogNext = (data: Record<string, unknown>) => {
    if (step === "currentPassword") {
      setFormData(data);
      setStep("change-email");
    } else if (step === "change-email") {
      const email = typeof data.newEmail === "string" ? data.newEmail : "";
      setNewEmail(email);
      setStep("otp");
    }
  };

  const handleDialogClose = () => {
    setFormData(null);
    setStep(null);
  };

  const handleOTPVerify = async (otp: string) => {
    // Simulate API call for OTP verification
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate network delay

      // Simulate verification - for demo, accept any 6-digit code
      // In production, verify against actual API response
      if (otp.length === 6) {
        // Update both recovery email and main email in profile data
        if (newEmail) {
          setProfileData((prev) => ({
            ...prev,
            email: newEmail,
            recoveryEmail: newEmail,
          }));
        }

        // If verification succeeds, close OTP dialog and show success
        setStep(null);
        setSuccessMessage({
          title: "Email Changed Successfully!",
          description: "You have successfully changed your recovery email.",
        });
        setShowSuccessDialog(true);
      } else {
        throw new Error("Invalid OTP");
      }
    } catch (error) {
      // Handle verification error - show error dialog
      setErrorMessage({
        title: "Verification Failed",
        description: "The OTP code is invalid. Please try again.",
      });
      setShowErrorDialog(true);
      // Throw error so OTP dialog can handle it
      throw error;
    }
  };

  const handleOTPResend = async () => {
    // Simulate API call to resend OTP
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate network delay
      console.log("OTP resent successfully");
      // Optionally show a toast/notification that OTP was sent
    } catch (error) {
      console.error("Failed to resend OTP:", error);
      throw error; // Let the dialog handle the error
    }
  };

  const handleOTPBack = () => {
    setStep("change-email");
  };

  const handleSuccessDone = () => {
    setShowSuccessDialog(false);
    setFormData(null);
    setNewEmail("");
    setSuccessMessage({ title: "", description: "" });
  };

  // Recompute full profile when role changes (switch datasets)
  useEffect(() => {
    const nextSelected = (
      isAdmin ? (adminResponse as unknown) : (userResponse as unknown)
    ) as {
      data?: {
        first_name?: string;
        last_name?: string;
        email?: string;
        gender?: string;
        profile_image_url?: string;
        created_at?: string;
        isAdmin?: boolean;
      };
    };
    const nextUser = nextSelected?.data;
    setProfileData(mapJsonToProfile(nextUser, isAdmin));
  }, [isAdmin]);

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex items-center gap-4">
        {/* page description */}
        <div>
          <h4 className="text-s1 font-bold text-muted-foreground">
            Your profile space for your account Information{" "}
          </h4>
          <p className="text-p2 text-card-foreground mt-1 max-w-2xl">
            Manage your personal information, account settings, and preferences
            all in one place.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Profile Summary Card */}
        <ProfileSummaryCard
          firstName={profileData.firstName}
          lastName={profileData.lastName}
          email={profileData.email}
          role={profileData.role}
          joinedSince={profileData.joinedSince}
          avatarUrl={profileData.avatarUrl}
          avatarVersion={avatarVersion}
          onAvatarUpload={(file) => {
            // Use a Data URL for maximum compatibility with Next/Image
            const reader = new FileReader();
            reader.onload = () => {
              const dataUrl =
                typeof reader.result === "string" ? reader.result : "";
              if (!dataUrl) return;
              setProfileData((prev) => ({ ...prev, avatarUrl: dataUrl }));
              setAvatarVersion((v) => v + 1);
              try {
                const payload = {
                  firstName: profileData.firstName,
                  lastName: profileData.lastName,
                  avatarUrl: dataUrl,
                  updatedAt: Date.now(),
                };
                localStorage.setItem("profile.data", JSON.stringify(payload));
                window.dispatchEvent(
                  new CustomEvent("profile:updated", { detail: payload })
                );
              } catch {}
            };
            reader.readAsDataURL(file);
            // NOTE: In a real app, upload the file to the server here and
            // replace the objectUrl with the returned CDN URL. Revoke after use.
          }}
        />

        {/* Personal Information */}
        <PersonalInformationForm
          firstName={profileData.firstName}
          lastName={profileData.lastName}
          gender={profileData.gender as "male" | "female" | "other"}
          onSave={(data) => {
            setProfileData((prev) => ({
              ...prev,
              firstName: data.firstName,
              lastName: data.lastName,
              gender: data.gender as "male" | "female" | "other",
            }));
            try {
              const payload = {
                firstName: data.firstName,
                lastName: data.lastName,
                avatarUrl: profileData.avatarUrl,
                updatedAt: Date.now(),
              };
              localStorage.setItem("profile.data", JSON.stringify(payload));
              window.dispatchEvent(
                new CustomEvent("profile:updated", { detail: payload })
              );
            } catch {}
          }}
        />

        {/* Security Settings */}
        <SecuritySettings
          recoveryEmail={profileData.recoveryEmail}
          passwordLastChanged={profileData.passwordLastChanged}
          onChangePassword={handleChangePassword}
          onChangeEmail={handleChangeEmail}
        />
      </div>

      {/* Change Recovery Email Dialog */}
      <ChangeRecoveryEmailDialog
        open={openChange}
        onOpenChange={(o) => setStep(o ? step ?? "currentPassword" : null)}
        onNext={handleDialogNext}
        onClose={handleDialogClose}
      />

      {/* OTP Verification Dialog */}
      <OTPVerificationDialog
        open={openOTP}
        onOpenChange={(o) => setStep(o ? "otp" : null)}
        email={newEmail || profileData.email}
        onVerify={handleOTPVerify}
        onResend={handleOTPResend}
        onBack={handleOTPBack}
      />

      {/* Change Password Dialog */}
      <ChangePasswordDialog
        open={showChangePasswordDialog}
        onOpenChange={setShowChangePasswordDialog}
        onSuccess={handlePasswordChangeSuccess}
        onError={handlePasswordChangeError}
      />

      {/* Error Dialog */}
      <ErrorDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        title={errorMessage.title}
        description={errorMessage.description}
        onDone={() => {
          handleErrorClose();
          // Reset OTP dialog state if it was a verification error
          if (errorMessage.title === "Verification Failed") {
            setStep(null);
          }
        }}
      />
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProfilePageContent />
    </Suspense>
  );
}
