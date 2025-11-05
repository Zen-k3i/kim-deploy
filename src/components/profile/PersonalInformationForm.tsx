"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserPen } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { personalInformationSchema } from "@/lib/zod/personalInformationSchama";
import { z } from "zod";
import { toastConfig } from "../toast/toastConfig";

interface PersonalInformationFormProps {
  firstName: string;
  lastName: string;
  gender: "male" | "female" | "other";
  onSave?: (data: z.infer<typeof personalInformationSchema>) => void;
}

export function PersonalInformationForm({
  firstName: initialFirstName,
  lastName: initialLastName,
  gender: initialGender,
  onSave,
}: PersonalInformationFormProps) {
  // Track if component has mounted to prevent hydration mismatch with Radix Select
  const [isMounted, setIsMounted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    getValues,
    formState: { errors },
  } = useForm<z.infer<typeof personalInformationSchema>>({
    resolver: zodResolver(personalInformationSchema),
    defaultValues: {
      firstName: initialFirstName,
      lastName: initialLastName,
      gender: initialGender as "male" | "female" | "other",
    },
  });

  // Watch gender value for the Select component
  const genderValue = watch("gender") || initialGender;

  // Sync form when props change (only when not editing and component first mounts)
  useEffect(() => {
    if (!isEditing) {
      reset({
        firstName: initialFirstName,
        lastName: initialLastName,
        gender: initialGender as "male" | "female" | "other",
      });
    }
  }, [initialFirstName, initialLastName, initialGender, reset, isEditing]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    reset();
    setIsEditing(false);
  };

  const handleSave = async (
    data?: z.infer<typeof personalInformationSchema>
  ) => {
    try {
      setIsSaving(true);
      const valuesToSave = data || getValues();
      const validated = personalInformationSchema.parse(valuesToSave);
      toastConfig.success(
        "Your personal information has been updated successfully!"
      );
      // Call the onSave callback to update parent state
      if (onSave) {
        await onSave(validated);
      }
      setIsEditing(false);
    } catch (error) {
      // Validation failed - error messages will be shown by react-hook-form
      // Don't close edit mode if validation fails
    } finally {
      setIsSaving(false);
    }
  };

  // Handle Enter key press to save (but not Shift+Enter which should create new line in textareas)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter" && !e.shiftKey && isEditing) {
      const target = e.target as HTMLElement;
      // Don't trigger if inside a textarea
      if (target.tagName !== "TEXTAREA") {
        e.preventDefault();
        handleSubmit(handleSave)();
      }
    }
  };

  return (
    <Card className="bg-white shadow-none border-0 px-4">
      <CardContent>
        <div className="flex justify-between items-center pb-5 border-b border-gray-200">
          <h3 className="text-h5 font-semibold text-foreground dark:text-gray-100">
            Personal Information
          </h3>
        </div>

        <form onSubmit={handleSubmit(handleSave)} onKeyDown={handleKeyDown}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            {/* First Name */}
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="firstName"
                className="text-sm font-medium text-foreground">
                First Name
              </Label>
              <Input
                id="firstName"
                {...register("firstName")}
                disabled={!isEditing || isSaving}
                className="text-foreground bg-white border-gray-300 disabled:cursor-not-allowed h-10"
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="lastName"
                className="text-sm font-medium text-foreground">
                Last Name
              </Label>
              <Input
                id="lastName"
                {...register("lastName")}
                disabled={!isEditing || isSaving}
                className="text-foreground bg-white border-gray-300 disabled:cursor-not-allowed h-10"
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            {/* Gender - spans full width */}
            <div className="flex flex-col gap-2 w-full cursor-pointer">
              <Label
                htmlFor="gender"
                className="text-sm font-medium text-foreground">
                Gender
              </Label>
              <Select
                value={genderValue}
                onValueChange={(value) => {
                  setValue("gender", value as "male" | "female" | "other", {
                    shouldValidate: true,
                  });
                }}
                disabled={!isEditing || isSaving}>
                <SelectTrigger
                  className="text-foreground cursor-pointer w-full bg-white border-gray-300 disabled:cursor-not-allowed !h-10"
                  disabled={!isEditing || isSaving}>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent className="w-full cursor-pointer">
                  <SelectItem className="cursor-pointer" value="male">
                    Male
                  </SelectItem>
                  <SelectItem className="cursor-pointer" value="female">
                    Female
                  </SelectItem>
                  <SelectItem className="cursor-pointer" value="other">
                    Other
                  </SelectItem>
                </SelectContent>
              </Select>
              {errors.gender && (
                <p className="text-red-500 text-sm">{errors.gender.message}</p>
              )}
            </div>

            <div className="flex justify-end items-end">
              {!isEditing && (
                <Button
                  variant="outline"
                  size="default"
                  onClick={handleEdit}
                  disabled={isSaving}>
                  <UserPen size={16} />
                  Edit
                </Button>
              )}
              {isEditing && (
                <div className="flex justify-end gap-3">
                  <Button
                    variant="cancel"
                    onClick={handleCancel}
                    size="default"
                    disabled={isSaving}>
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    type="submit"
                    size="default"
                    disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
