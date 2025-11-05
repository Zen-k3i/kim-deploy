import { apiRequest } from "@/lib/apiReques";
import { ReportRequest } from "@/types/chart";

const token: string =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwicm9sZSI6ImFkbWluIiwiZXhwIjoxNzYxODc2NTE1fQ.pqWslelqUTGXxboHFGcHM1uT2sSzFOWLPH6mtso8eac";

// Mock data storage
let mockReports: Array<{
  report_id: string;
  title: string;
  created_at: string;
  report_type?: string;
}> = [
  {
    report_id: "report-1",
    title: "Q4 Sales Analysis",
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    report_id: "report-2",
    title: "Monthly Revenue Report",
    created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    report_type: "monthly",
  },
  {
    report_id: "report-3",
    title: "Quarterly Performance Metrics",
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Import report response JSON and data files
import reportResponseJSON from "@/lib/report/report_response_v2.json";
import { Monthly_Data } from "@/lib/monthly_data _report";
import { Yearly_Data_Report } from "@/lib/yearly_data_report";
import { Daily_Data_Report } from "@/lib/daily_data_report";

export const getAllReportsService = async () => {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    return {
      success: true,
      data: {
        reports: mockReports,
      },
    };
  } catch (error) {
    console.log("error", error);
    return error;
  }
};

export const getReportByIdService = async (id: string) => {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Find the report in mockReports to get its report_type
    const report = mockReports.find((r) => r.report_id === id);

    // Return data based on report type, default to monthly for monthly reports
    let reportData;
    if (report?.report_type === "monthly") {
      reportData = Monthly_Data.data;
    } else if (report?.report_type === "yearly") {
      reportData = Yearly_Data_Report.data;
    } else if (report?.report_type === "daily") {
      reportData = Daily_Data_Report.data;
    } else {
      // Default: return monthly data for monthly reports, yearly for others
      // Check if title contains "monthly" or "Monthly" to determine type
      if (report?.title?.toLowerCase().includes("monthly")) {
        reportData = Monthly_Data.data;
      } else {
        reportData = reportResponseJSON.data;
      }
    }

    // Ensure the returned data always carries the clicked report's metadata
    const reportDataWithMeta = {
      ...(reportData as Record<string, unknown>),
      title:
        report?.title ??
        (reportData as Record<string, unknown>)?.title ??
        "Report",
      report_id: id,
    } as typeof reportData & { title: string; report_id: string };

    return {
      success: true,
      data: reportDataWithMeta,
    };
  } catch (error) {
    console.log("error", error);
    return {
      success: false,
      data: null,
    };
  }
};

export const createReportService = async (report: ReportRequest) => {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const newReport = {
      report_id: `report-${Date.now()}`,
      title: report.title,
      created_at: new Date().toISOString(),
      report_type: report.report_type,
      start_date: report.start_date,
      end_date: report.end_date,
    };

    mockReports.push(newReport);

    return {
      success: true,
      data: newReport,
      message: "Report created successfully",
    };
  } catch (error) {
    console.log("error", error);
    return {
      success: false,
      message: "Failed to create report",
      error,
    };
  }
};

export const createMarkdownVisualService = async (payload: {
  report_id: string;
  title: string;
  description: string;
  markdown_content: string;
}) => {
  try {
    console.log("Creating markdown visual with payload:", payload);
    const data = await apiRequest(
      `/visual/create-markdown`,
      "POST",
      payload,
      token
    );
    console.log("Create markdown API response:", data);
    return data;
  } catch (error) {
    console.error("Create markdown API error:", error);
    throw error;
  }
};

export const deleteVisualService = async (
  report_id: string,
  item_id: string
) => {
  try {
    const endpoint = `/visual/report/${report_id}/delete-visual/${item_id}`;
    console.log("Deleting visual. Endpoint:", endpoint);
    const data = await apiRequest(endpoint, "DELETE", null, token);
    console.log("Delete visual API response:", data);
    return data;
  } catch (error) {
    console.error("Delete visual API error:", error);
    throw error;
  }
};

export const deleteReportService = async (report_id: string) => {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const initialLength = mockReports.length;
    mockReports = mockReports.filter((r) => r.report_id !== report_id);

    if (mockReports.length < initialLength) {
      return {
        success: true,
        message: "Report deleted successfully",
      };
    } else {
      return {
        success: false,
        message: "Report not found",
      };
    }
  } catch (error) {
    console.error("Delete report error:", error);
    return {
      success: false,
      message: "Failed to delete report",
      error,
    };
  }
};
