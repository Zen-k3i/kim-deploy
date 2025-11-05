import { VisualBoardProvider } from "@/contexts/VisualBoardContext";
import ReportHeaderClient from "@/components/custom/report/ReportHeaderClient";
import { getReportByIdService } from "@/services/reportService";
import VisualContainerWrapper from "@/components/custom/report/VisualContainerWrapper";

export default async function ReportLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id: reportId } = await params;
  const response = await getReportByIdService(reportId);
  const reportData = response?.data;

  return (
    <VisualBoardProvider>
      <div className="flex h-[calc(100vh-124px)] bg-primary-background gap-5">
        <div className="flex flex-col flex-1 overflow-hidden min-h-0">
          {reportData && (
            <ReportHeaderClient reportTitle={reportData.title || "Report"} />
          )}
          <main className="flex-1 bg-primary-background overflow-auto min-h-0">
            {children}
          </main>
        </div>
        <div className="w-content h-full overflow-auto flex-shrink-0">
          <VisualContainerWrapper />
        </div>
      </div>
    </VisualBoardProvider>
  );
}
