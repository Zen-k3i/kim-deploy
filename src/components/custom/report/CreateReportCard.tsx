"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { SelectTypeReport } from "@/components/shared/SelectTypeReport";
import { DatePickerComponent } from "@/components/shared/DatePickerComponent";
import { generateReportSchema } from "@/lib/zod/generateReportSchema";
import { z } from "zod";
import { createReportAction } from "@/actions/user/reportAction";
import { ReportRequest } from "@/types/chart";
import { formatDateByReportType } from "@/lib/utils";
import { useRouter } from "next/navigation";

type FormData = z.infer<typeof generateReportSchema>;

const DEFAULT_FORM_VALUES: FormData = {
  title: "",
  report_type: "",
  start_date: undefined,
  end_date: undefined,
};

const REPORT_TYPE_DESCRIPTIONS = {
  daily: "Daily reports: Select a month and year (e.g., January 2024)",
  monthly: "Monthly reports: Select a year (e.g., 2024)",
  yearly: "Yearly reports: Select at least 2 years",
} as const;

interface CreateReportCardProps {
  onFilterSubmit?: (data: FormData) => void;
}

export function CreateReportCard({ onFilterSubmit }: CreateReportCardProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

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

  const resetForm = () => reset(DEFAULT_FORM_VALUES);
  const closeDialog = () => setOpen(false);

  const getReportTypeDescription = (): string | null => {
    if (!watchedReportType) return null;
    return REPORT_TYPE_DESCRIPTIONS[
      watchedReportType as keyof typeof REPORT_TYPE_DESCRIPTIONS
    ];
  };

  const handleFormSubmit = async (data: FormData) => {
    try {
      const reportType = data.report_type as "daily" | "monthly" | "yearly";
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

      const response = await createReportAction(reportRequest);

      if (response?.success) {
        if (onFilterSubmit) {
          await onFilterSubmit(data);
        }
        resetForm();
        closeDialog();
        const newId = response.data?.data?.report_id;
        if (newId) {
          router.push(`/report/${newId}`);
          router.refresh();
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleCancel = () => {
    resetForm();
    closeDialog();
  };

  const triggerContent = (
    <div className="bg-white rounded-lg border-3 border-dashed border-indigo-300 p-6 flex flex-col items-center justify-center space-y-4 hover:border-indigo-400 hover:from-indigo-200 hover:via-purple-200/90 hover:to-pink-100 transition-all duration-300 group cursor-pointer h-64">
      <div className="bg-white">
        <Image
          src="/figma-designs/add-circle-icon.svg"
          alt="New Report"
          width={50}
          height={50}
        />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 cursor-pointer">
        Create new report
      </h3>
      <Button>Generate Report</Button>
      {/* <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200">
        Generate Report
      </Button> */}
    </div>
  );

  if (!mounted) {
    return triggerContent;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{triggerContent}</DialogTrigger>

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
                    reportType={watchedReportType as "yearly"}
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
                    reportType={watchedReportType as "yearly"}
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

          <DialogFooter className="gap-2 pt-4 grid grid-cols-2">
            <Button
              type="button"
              variant="cancel"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Generating..." : "Generate Report"}
            </Button>
            {/* <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 min-w-[120px] bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200"
            >
              {isSubmitting ? "Generating..." : "Generate Report"}
            </Button> */}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
