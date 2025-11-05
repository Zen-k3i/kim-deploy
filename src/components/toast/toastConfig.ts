import { toast } from "sonner";
import React from "react";

// Define ToastOptions type based on sonner's toast function parameters
type ToastOptions = Parameters<typeof toast.success>[1];

// Reusable toast style configurations
export const toastStyles = {
  success: {
    className: "bg-green-50 border-green-200 text-c2 !text-green-900",
    style: {
      borderLeft: "4px solid #10b981",
    },
  },
  error: {
    className: "bg-red-50 border-red-200 text-c2 !text-red-900",
    style: {
      borderLeft: "4px solid #ef4444",
    },
  },
  info: {
    className: "bg-blue-50 border-blue-200 text-c2 !text-blue-900",
    style: {
      borderLeft: "4px solid #3b82f6",
    },
  },
  warning: {
    className: "bg-yellow-50 border-yellow-200 text-c2 !text-yellow-900",
    style: {
      borderLeft: "4px solid #f59e0b",
    },
  },
};

// Reusable toast configurations
export const toastConfig = {
  success: (message: string, options?: ToastOptions) => {
    return toast.success(message, {
      ...toastStyles.success,
      duration: 3000,
      ...options,
    });
  },

  error: (message: string, options?: ToastOptions) => {
    return toast.error(message, {
      ...toastStyles.error,
      duration: 4000,
      ...options,
    });
  },

  info: (message: string, options?: ToastOptions) => {
    return toast.info(message, {
      ...toastStyles.info,
      duration: 3000,
      ...options,
    });
  },

  warning: (message: string, options?: ToastOptions) => {
    const descriptionNode = options?.description
      ? React.createElement(
          "span",
          { className: "text-foreground" },
          options.description as React.ReactNode
        )
      : undefined;

    return toast.warning(message, {
      ...toastStyles.warning,
      duration: 3500,
      ...options,
      // Ensure description uses foreground color regardless of container text color
      description: descriptionNode,
    });
  },
};
