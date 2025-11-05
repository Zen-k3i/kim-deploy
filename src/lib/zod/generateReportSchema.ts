import { z } from "zod";

export const generateReportSchema = z
  .object({
    title: z.string().min(1, "Please enter a title"),
    report_type: z.string().min(1, "Please select a report type"),
    start_date: z.date().optional(),
    end_date: z.date().optional(),
  })
  .refine(
    (data) => {
      if (!data.start_date || !data.end_date) return true;
      return data.end_date >= data.start_date;
    },
    {
      message: "End date must be after or equal to start date",
      path: ["end_date"],
    }
  )
  .refine(
    (data) => {
      if (!data.start_date || !data.end_date) return true;

      // Daily reports: Must be within the same month
      if (data.report_type === "daily") {
        const startMonth = data.start_date.getMonth();
        const startYear = data.start_date.getFullYear();
        const endMonth = data.end_date.getMonth();
        const endYear = data.end_date.getFullYear();
        
        // Must be in the same month and year
        return startMonth === endMonth && startYear === endYear;
      }

      return true;
    },
    {
      message: "Daily reports must be within the same month",
      path: ["end_date"],
    }
  )
  .refine(
    (data) => {
      if (!data.start_date || !data.end_date) return true;

      // Monthly reports: Must be within the same year (year selection only)
      if (data.report_type === "monthly") {
        const startYear = data.start_date.getFullYear();
        const endYear = data.end_date.getFullYear();
        
        // Both dates should be within the same year
        return startYear === endYear;
      }

      return true;
    },
    {
      message: "Monthly reports must be within the same year",
      path: ["end_date"],
    }
  )
  .refine(
    (data) => {
      if (!data.start_date || !data.end_date) return true;

      // Yearly reports: Must be at least 2 years apart, within 2023-2025 range
      if (data.report_type === "yearly") {
        const startYear = data.start_date.getFullYear();
        const endYear = data.end_date.getFullYear();
        
        // Check year range
        if (startYear < 2023 || startYear > 2025 || endYear < 2023 || endYear > 2025) {
          return false;
        }
        
        // Check that end year is not 2025 if start year is less than 2024
        // Because 2025 only has 6 months, we can't have a range from 2023 to 2025
        if (endYear === 2025 && startYear < 2024) {
          return false; // Can't have range ending in 2025 because it only has 6 months
        }
        
        // Must be at least 1 year difference (2 years means endYear - startYear >= 1)
        // For example: 2023 to 2024 is 1 year difference, which is acceptable for "2 years up"
        return endYear - startYear >= 1;
      }

      return true;
    },
    {
      message: "Yearly reports require year range between 2023-2025 (minimum 2 years, note: 2025 has only 6 months of data)",
      path: ["end_date"],
    }
  )
  .refine(
    (data) => {
      if (!data.start_date || !data.end_date) return true;

      // Custom reports: No specific restrictions, just that end >= start
      if (data.report_type === "custom") {
        return true;
      }

      return true;
    },
    {
      message: "",
      path: ["end_date"],
    }
  );
