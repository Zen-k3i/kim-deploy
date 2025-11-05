"use server";
import {
  createReportService,
  getAllReportsService,
} from "@/services/reportService";
import { ReportRequest } from "@/types/chart";
import { revalidateTag } from "next/cache";

export const createReportAction = async (report: ReportRequest) => {
  console.log("report", report);
  try {
    const response = await createReportService(report);
    revalidateTag("all-reports");
    console.log("response", response);
    return { success: true, data: response };
  } catch (error) {
    console.error("Error creating report:", error);
    return { success: false, error };
  }
};
