"use client";

import * as React from "react";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DatePickerComponentProps {
  type: "start_date" | "end_date";
  value?: Date;
  onValueChange?: (date: Date | undefined) => void;
  reportType?: "daily" | "monthly" | "yearly" | "custom";
  disabled?: boolean;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const YEARS = [2023, 2024, 2025];

export function DatePickerComponent({
  type,
  value,
  onValueChange,
  reportType = "daily",
  disabled = false,
}: DatePickerComponentProps) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(value);

  // Update local state when prop value changes
  React.useEffect(() => {
    setDate(value);
  }, [value]);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    if (onValueChange) {
      onValueChange(selectedDate);
    }
    setOpen(false);
  };

  // Handle month selection for Daily type
  const handleMonthSelect = (monthIndex: number) => {
    // Get the year from the current date, or default to current year
    const selectedYear = date?.getFullYear() ?? new Date().getFullYear();

    // For start_date, use first day of the month
    // For end_date, use last day of the month (same month)
    if (type === "start_date") {
      const selectedDate = new Date(selectedYear, monthIndex, 1);
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    } else {
      // For end_date, use the last day of the selected month
      // Ensure it's the same month as start if start is already selected
      const selectedDate = new Date(selectedYear, monthIndex + 1, 0); // Last day of month
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    }
  };

  // Handle year selection for Daily type
  const handleYearSelectForDaily = (year: number) => {
    // Get the month from the current date, or default to 0 (January)
    const selectedMonth = date?.getMonth() ?? 0;

    // For start_date, use first day of the month
    // For end_date, use last day of the month
    if (type === "start_date") {
      const selectedDate = new Date(year, selectedMonth, 1);
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    } else {
      const selectedDate = new Date(year, selectedMonth + 1, 0); // Last day of month
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    }
  };

  // Handle year selection for Monthly type
  const handleYearSelect = (year: number) => {
    if (type === "start_date") {
      // Start of the year (January 1st)
      const selectedDate = new Date(year, 0, 1);
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    } else {
      // End of the year (December 31st)
      const selectedDate = new Date(year, 11, 31);
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    }
  };

  // Handle year selection for Yearly type
  const handleYearlyYearSelect = (year: number) => {
    const selectedDate = new Date(year, 0, 1);
    setDate(selectedDate);
    if (onValueChange) {
      onValueChange(selectedDate);
    }
  };

  // Handle month selection for Custom type
  const handleMonthSelectForCustom = (monthIndex: number) => {
    // Get the year from the current date, or default to current year
    const selectedYear = date?.getFullYear() ?? new Date().getFullYear();

    // For start_date, use first day of the month
    // For end_date, use last day of the month
    if (type === "start_date") {
      const selectedDate = new Date(selectedYear, monthIndex, 1);
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    } else {
      // For end_date, use the last day of the selected month
      const selectedDate = new Date(selectedYear, monthIndex + 1, 0); // Last day of month
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    }
  };

  // Handle year selection for Custom type
  const handleYearSelectForCustom = (year: number) => {
    // Get the month from the current date, or default to 0 (January)
    const selectedMonth = date?.getMonth() ?? 0;

    // For start_date, use first day of the month
    // For end_date, use last day of the month
    if (type === "start_date") {
      const selectedDate = new Date(year, selectedMonth, 1);
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    } else {
      const selectedDate = new Date(year, selectedMonth + 1, 0); // Last day of month
      setDate(selectedDate);
      if (onValueChange) {
        onValueChange(selectedDate);
      }
    }
  };

  // Format display text based on report type
  const getDisplayText = (date: Date | undefined): string => {
    if (!date) {
      return type === "start_date" ? "Start Date" : "End Date";
    }

    const year = date.getFullYear();
    const month = date.toLocaleDateString("en-US", { month: "long" });
    const monthShort = date.toLocaleDateString("en-US", { month: "short" });
    const day = date.getDate();

    switch (reportType) {
      case "yearly":
        return `${year}`;
      case "monthly":
        return `${year}`;
      case "daily":
        return `${month} ${year}`;
      case "custom":
        return `${month} ${year}`;
      default:
        return `${monthShort} ${day}, ${year}`;
    }
  };

  // Render month and year picker for Daily type (single selection)
  if (reportType === "daily") {
    const currentMonth = date?.getMonth() ?? -1;
    const currentYear = date?.getFullYear();
    return (
      <div className="flex flex-col gap-3 w-full">
        <div className="grid grid-cols-2 gap-2">
          <Select
            value={currentMonth >= 0 ? currentMonth.toString() : undefined}
            onValueChange={(value) => handleMonthSelect(parseInt(value))}
            disabled={disabled}
          >
            <SelectTrigger className="w-full justify-between font-normal text-gray-400">
              <SelectValue placeholder="Month" />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((month, index) => (
                <SelectItem key={index} value={index.toString()}>
                  {month}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={currentYear ? currentYear.toString() : undefined}
            onValueChange={(value) => handleYearSelectForDaily(parseInt(value))}
            disabled={disabled}
          >
            <SelectTrigger className="w-full justify-between font-normal text-gray-400">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              {YEARS.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    );
  }

  // Render year picker for Monthly type
  if (reportType === "monthly") {
    const currentYear = date?.getFullYear();
    return (
      <div className="flex flex-col gap-3 w-full">
        <Select
          value={currentYear ? currentYear.toString() : undefined}
          onValueChange={(value) => handleYearSelect(parseInt(value))}
          disabled={disabled}
        >
          <SelectTrigger className="w-full justify-between font-normal text-gray-400">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            {YEARS.map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }

  // Render year picker for Yearly type with range limits
  if (reportType === "yearly") {
    const currentYear = date?.getFullYear();
    return (
      <div className="flex flex-col gap-3 w-full">
        <Select
          value={currentYear ? currentYear.toString() : undefined}
          onValueChange={(value) => handleYearlyYearSelect(parseInt(value))}
          disabled={disabled}
        >
          <SelectTrigger className="w-full justify-between font-normal text-gray-400">
            <SelectValue
              placeholder={type === "start_date" ? "Start Year" : "End Year"}
            />
          </SelectTrigger>
          <SelectContent>
            {YEARS.map((year) => (
              <SelectItem
                key={year}
                value={year.toString()}
                disabled={year === 2025 && type === "end_date"}
              >
                {year}
                {year === 2025 && type === "start_date" && " (6 months)"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {currentYear === 2025 && type === "end_date" && (
          <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded-lg border border-amber-200">
            Note: 2025 only has 6 months of data available. Please select 2023
            or 2024 for end year, or use 2025 only as start year in a
            single-year range.
          </p>
        )}
      </div>
    );
  }

  // Render month and year picker for Custom type
  if (reportType === "custom") {
    const currentMonth = date?.getMonth() ?? -1;
    const currentYear = date?.getFullYear();
    return (
      <div className="flex flex-col gap-3 w-full">
        <div className="grid grid-cols-2 gap-2">
          <Select
            value={currentMonth >= 0 ? currentMonth.toString() : undefined}
            onValueChange={(value) =>
              handleMonthSelectForCustom(parseInt(value))
            }
            disabled={disabled}
          >
            <SelectTrigger className="w-full justify-between font-normal text-gray-400">
              <SelectValue
                placeholder={
                  type === "start_date" ? "Start Month" : "End Month"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((month, index) => (
                <SelectItem key={index} value={index.toString()}>
                  {month}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={currentYear ? currentYear.toString() : undefined}
            onValueChange={(value) =>
              handleYearSelectForCustom(parseInt(value))
            }
            disabled={disabled}
          >
            <SelectTrigger className="w-full justify-between font-normal text-gray-400">
              <SelectValue
                placeholder={type === "start_date" ? "Start Year" : "End Year"}
              />
            </SelectTrigger>
            <SelectContent>
              {YEARS.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    );
  }

  // Default: Render full date picker (fallback, should not be reached)
  return (
    <div className="flex flex-col gap-3 w-full">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="w-full justify-between font-normal text-gray-400"
            disabled={disabled}
          >
            {getDisplayText(date)}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={handleDateSelect}
            defaultMonth={date}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
