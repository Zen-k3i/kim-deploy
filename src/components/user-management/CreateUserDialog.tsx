// src/components/user-management/CreateUserDialog.tsx
"use client";

import React, { useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { User } from "./types";
import { generatePassword } from "@/utils/generatePassword";



interface CreateUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: (payload: { user: User; tempPassword: string }) => void;
  mode?: "create" | "update";
  initialUser?: User;
  onSubmit?: (payload: { user: User; tempPassword?: string }) => void;
}

export function CreateUserDialog({
  open,
  onOpenChange,
  onCreated,
  mode = "create",
  initialUser,
  onSubmit,
}: CreateUserDialogProps) {
  const [firstName, setFirstName] = useState(initialUser?.firstName ?? "");
  const [lastName, setLastName] = useState(initialUser?.lastName ?? "");
  const [email, setEmail] = useState(initialUser?.email ?? "");
  const [gender, setGender] = useState<"M" | "F">(initialUser?.gender ?? "F");
  const [photo, setPhoto] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (!initialUser) return;
    setFirstName(initialUser.firstName ?? "");
    setLastName(initialUser.lastName ?? "");
    setEmail(initialUser.email ?? "");
    setGender(initialUser.gender ?? "F");
  }, [initialUser]);

  const fullName = `${firstName || ""} ${lastName || ""}`.trim();
  const initials = useMemo(
    () => `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase(),
    [firstName, lastName]
  );
  const photoUrl = useMemo(() => {
    if (photo) return URL.createObjectURL(photo);

    if (initialUser?.avatarUrl) return initialUser.avatarUrl;

    return gender == "M"
      ? "https://i.pinimg.com/1200x/17/90/41/1790412f23afe5406c67dcc40e5f4972.jpg"
      : "https://i.pinimg.com/736x/24/cf/04/24cf04817e6efd89d3ccae6eb0004140.jpg";
    
  },[photo, initialUser, gender])

  const clear = () => {
    if (mode === "create") {
      setFirstName("");
      setLastName("");
      setEmail("");
      setGender("F");
      setPhoto(null);
    }
  };

  const handleSubmit = async () => {
    if (!firstName || !lastName || !email) return;
    setIsSubmitting(true);

    // Simulate API latency
    await new Promise((r) => setTimeout(r, 600));

    const id = initialUser?.id ?? crypto.randomUUID();
    const tempPassword = mode === "create" ? generatePassword(10) : undefined;

    const user: User = {
      id,
      firstName,
      lastName,
      email,
      gender,
      status: initialUser?.status ?? "active",
      createdAt:
        initialUser?.createdAt ?? new Date().toLocaleDateString("en-GB"),
      avatarUrl: photoUrl,
    };

    if (onSubmit) {
      onSubmit({ user, tempPassword });
    } else if (onCreated && tempPassword) {
      onCreated({ user, tempPassword });
    }
    setIsSubmitting(false);
    onOpenChange(false);
    clear();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) clear();
        onOpenChange(o);
      }}>
      <DialogContent className="sm:max-w-2xl p-8">
        <DialogHeader>
          <DialogTitle className="text-h4 font-extrabold tracking-tight">
            {mode === "create" ? "Create User" : "Update User"}
          </DialogTitle>
        </DialogHeader>

        <div className="grid items-start sm:grid-cols-[160px_minmax(0,1fr)] gap-6">
          <div className="flex flex-col items-center gap-2">
            <p className="text-p2 text-foreground">Photo</p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-full focus:outline-none focus:ring-2 focus:ring-ring border border-white shadow-sm"
              aria-label="Upload photo">
              <Avatar className="h-28 w-28 cursor-pointer">
                {photoUrl ? (
                  <>
                    <AvatarImage src={photoUrl} alt={fullName || "Photo"} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </>
                ) : gender === "M" ? (
                  <AvatarImage
                    src="https://i.pinimg.com/1200x/17/90/41/1790412f23afe5406c67dcc40e5f4972.jpg"
                    alt="Male default avatar"
                  />
                ) : (
                  <AvatarImage
                    src="https://i.pinimg.com/736x/24/cf/04/24cf04817e6efd89d3ccae6eb0004140.jpg"
                    alt="Female default avatar"
                  />
                )}
              </Avatar>
            </button>
            <p className="text-p2 text-light-grey-700">Click to upload photo</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
              className="hidden border border-white shadow-sm rounded-md"
              title="Upload photo"
              placeholder="Upload photo"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">Firstname</Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder={mode === "create" ? "Kou" : "First name"}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Lastname</Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder={mode === "create" ? "Kimheng" : "Last name"}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label>Gender</Label>
              <RadioGroup
                value={gender}
                onValueChange={(v) => setGender(v as "M" | "F")}
                className="flex gap-6">
                <div className="flex items-center gap-2">
                  <RadioGroupItem id="male" value="M" />
                  <Label htmlFor="male" className={cn("cursor-pointer")}>
                    Male
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem id="female" value="F" />
                  <Label htmlFor="female" className={cn("cursor-pointer")}>
                    Female
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="cancel" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !firstName || !lastName || !email}>
            {isSubmitting
              ? mode === "create"
                ? "Creating..."
                : "Updating..."
              : mode === "create"
              ? "Create"
              : "Update"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
