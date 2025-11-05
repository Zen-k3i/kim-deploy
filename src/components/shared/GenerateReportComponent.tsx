"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { SelectTypeReport } from "./SelectTypeReport";
import { DatePickerComponent } from "./DatePickerComponent";
import { generateReportSchema } from "@/lib/zod/generateReportSchema";
import { z } from "zod";
import { createReportAction } from "@/actions/user/reportAction";
import { useRouter } from "next/navigation";
import { ReportRequest } from "@/types/chart";
import { formatDateByReportType } from "@/lib/utils";

type FormData = z.infer<typeof generateReportSchema>;

interface GenerateReportComponentProps {
  onFilterSubmit?: (data: FormData) => void;
  triggerText?: string;
  disabled?: boolean;
  className?: string;
  customTrigger?: React.ReactNode;
}

// Constants
const DEFAULT_FORM_VALUES: FormData = {
  title: "",
  report_type: "",
  start_date: undefined,
  end_date: undefined,
};

const REPORT_TYPE_DESCRIPTIONS = {
  daily: "Daily reports: Select a month and year (e.g., January 2024)",
  monthly: "Monthly reports: Select a year (e.g., 2024)",
  yearly:
    "Yearly reports: Select year range (2023-2025, minimum 2 years. Note: 2025 has only 6 months of data)",
  custom:
    "Custom reports: Select start month/year and end month/year (e.g., January 2023 to December 2024)",
} as const;

export function GenerateReportComponent({
  onFilterSubmit,
  triggerText = "Generate Report",
  disabled = false,
  className = "",
  customTrigger,
}: GenerateReportComponentProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(generateReportSchema),
    defaultValues: DEFAULT_FORM_VALUES,
  });

  const watchedReportType = watch("report_type");
  const watchedStartDate = watch("start_date");
  const watchedEndDate = watch("end_date");

  // Helper functions
  const resetForm = () => reset(DEFAULT_FORM_VALUES);
  const closeDialog = () => setOpen(false);

  const getReportTypeDescription = (): string | null => {
    if (!watchedReportType) return null;
    return REPORT_TYPE_DESCRIPTIONS[
      watchedReportType as keyof typeof REPORT_TYPE_DESCRIPTIONS
    ];
  };

  // Event handlers
  const handleFormSubmit = async (data: FormData) => {
    try {
      console.log("Form submitted with data:", data);

      // Format dates based on report type
      const reportType = data.report_type as
        | "daily"
        | "monthly"
        | "yearly"
        | "custom";
      const reportRequest: ReportRequest = {
        title: data.title,
        report_type: data.report_type,
        start_date: data.start_date
          ? formatDateByReportType(data.start_date, reportType)
          : "",
        end_date: data.end_date
          ? formatDateByReportType(data.end_date, reportType)
          : "",
      };

      console.log("Formatted report request:", reportRequest);

      // Create report via server action
      const response = await createReportAction(reportRequest);

      if (response?.success) {
        // Call the callback function if provided
        if (onFilterSubmit) {
          await onFilterSubmit(data);
        }

        // Reset form and close dialog
        resetForm();
        closeDialog();
        // Redirect to the newly created report page
        const newId = response.data?.data?.report_id;
        if (newId) {
          router.push(`/report/${newId}`);
          router.refresh();
        }
      } else {
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleCancel = () => {
    resetForm();
    closeDialog();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {customTrigger ? (
        <DialogTrigger asChild>{customTrigger}</DialogTrigger>
      ) : (
        <DialogTrigger asChild>
          <Button
            disabled={disabled}
            className={`bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-200 ${className}`}
          >
            {triggerText}
          </Button>
        </DialogTrigger>
      )}

      <DialogContent className="w-full max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Generate Report
          </DialogTitle>
          <DialogDescription className="text-base">
            Configure your report criteria and date range
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          {/* Report Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-semibold">
              Report Title
            </Label>
            <Input
              id="title"
              {...register("title")}
              placeholder="Enter report title"
              className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {errors.title && (
              <p className="text-sm text-red-500 mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Report Type Selection */}
          <div className="space-y-2">
            <Label htmlFor="report-type" className="text-sm font-semibold">
              Report Type
            </Label>
            <SelectTypeReport
              value={watchedReportType}
              onValueChange={(value) => setValue("report_type", value)}
            />
            {errors.report_type && (
              <p className="text-sm text-red-500 mt-1">
                {errors.report_type.message}
              </p>
            )}
          </div>

          {/* Date Range Selection */}
          <div className="space-y-3">
            <Label htmlFor="date-range" className="text-sm font-semibold">
              Date Range
            </Label>

            {/* Dynamic description based on report type */}
            {getReportTypeDescription() && (
              <p className="text-xs text-blue-700 bg-blue-50 p-3 rounded-lg border border-blue-200">
                {getReportTypeDescription()}
              </p>
            )}

            {/* For daily and monthly types, show only one date picker */}
            {watchedReportType === "daily" ? (
              <div className="space-y-1">
                <DatePickerComponent
                  type="start_date"
                  value={watchedStartDate}
                  onValueChange={(value) => {
                    setValue("start_date", value);
                    // For daily type, automatically set end_date to last day of the same month
                    if (value) {
                      const year = value.getFullYear();
                      const month = value.getMonth();
                      const lastDay = new Date(year, month + 1, 0); // Last day of month
                      setValue("end_date", lastDay);
                    }
                  }}
                  reportType="daily"
                  disabled={!watchedReportType}
                />
                {(errors.start_date || errors.end_date) && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.start_date?.message || errors.end_date?.message}
                  </p>
                )}
              </div>
            ) : watchedReportType === "monthly" ? (
              <div className="space-y-1">
                <DatePickerComponent
                  type="start_date"
                  value={watchedStartDate}
                  onValueChange={(value) => {
                    // For monthly type, automatically set end_date to last day of the same year
                    if (value) {
                      const year = value.getFullYear();
                      const startDate = new Date(year, 0, 1); // January 1st
                      const endDate = new Date(year, 11, 31); // December 31st
                      setValue("start_date", startDate);
                      setValue("end_date", endDate);
                    }
                  }}
                  reportType="monthly"
                  disabled={!watchedReportType}
                />
                {(errors.start_date || errors.end_date) && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.start_date?.message || errors.end_date?.message}
                  </p>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <DatePickerComponent
                    type="start_date"
                    value={watchedStartDate}
                    onValueChange={(value) => setValue("start_date", value)}
                    reportType={
                      watchedReportType as "monthly" | "yearly" | "custom"
                    }
                    disabled={!watchedReportType}
                  />
                  {errors.start_date && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.start_date.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <DatePickerComponent
                    type="end_date"
                    value={watchedEndDate}
                    onValueChange={(value) => setValue("end_date", value)}
                    reportType={
                      watchedReportType as "monthly" | "yearly" | "custom"
                    }
                    disabled={!watchedReportType}
                  />
                  {errors.end_date && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.end_date.message}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSubmitting}
              className="flex-1 rounded-lg border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 min-w-[120px] bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200"
            >
              {isSubmitting ? "Generating..." : "Generate Report"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
