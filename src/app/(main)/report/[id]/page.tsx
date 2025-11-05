import ReportClient from "./ReportClient";
import {
  getAllReportsService,
  getReportByIdService,
} from "@/services/reportService";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id: reportId } = await params;
  const response = await getReportByIdService(reportId);

  // Extract report data from API response
  const reportData = response?.data;
  console.log("Report Response:", reportData);
  if (!reportData) {
    return (
      <div className="bg-white rounded-b-lg w-full p-5 h-full">
        <div className="text-lg text-red-500 border-2 border-dashed border-red-200 rounded-lg p-5 h-full grid place-content-center">
          Failed to load report data
        </div>
      </div>
    );
  }

  return <ReportClient reportData={reportData} />;
};

export default page;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: reportId } = await params;
  const reportResponse = await getReportByIdService(reportId);
  const title = reportResponse?.data?.title || "Report";

  return {
    title,
  };
}
