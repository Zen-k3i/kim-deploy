"use client";

import React from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ErrorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  onDone: () => void;
}

export function ErrorDialog({
  open,
  onOpenChange,
  title,
  description,
  onDone,
}: ErrorDialogProps) {
  const handleDone = () => {
    onDone();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <div className="flex flex-col items-center text-center space-y-6 py-6">
          {/* Error Icon */}
          <div className="flex items-center justify-center h-16 w-16 rounded-full border-2 border-red-500 bg-red-50">
            <X className="h-8 w-8 text-red-500" />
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
            className="w-full bg-red-500 hover:bg-red-600 text-white"
            variant="default">
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
