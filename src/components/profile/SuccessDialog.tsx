"use client";

import React from "react";
import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SuccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  onDone: () => void;
}

export function SuccessDialog({
  open,
  onOpenChange,
  title,
  description,
  onDone,
}: SuccessDialogProps) {
  const handleDone = () => {
    onDone();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <div className="flex flex-col items-center text-center space-y-6 py-6">
          {/* Success Icon */}
          <div className="flex items-center justify-center h-16 w-16 rounded-full border-2 border-green-500 bg-green-50">
            <Check className="h-8 w-8 text-green-500" />
          </div>

          {/* Title */}
          <DialogHeader className="space-y-0">
            <DialogTitle className="text-xl font-bold text-gray-900">
              {title}
            </DialogTitle>
          </DialogHeader>

          {/* Description */}
          <p className="text-sm text-gray-600 max-w-sm">{description}</p>

          {/* Done Button */}
          <Button
            onClick={handleDone}
            className="w-full bg-green-500 hover:bg-green-600 text-white"
            variant="default">
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
