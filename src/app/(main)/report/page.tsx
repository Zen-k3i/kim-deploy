"use client";
import React, { useState } from "react";
import { ReportCard } from "@/components/custom/report/ReportCard";
import { DeleteConfirmDialog } from "@/components/ui/delete-confirm-dialog";
import { CreateReportCard } from "@/components/custom/report/CreateReportCard";
import { EmptyReportState } from "@/components/custom/report/EmptyReportState";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface Report {
  report_id: string;
  title: string;
  created_at: string;
}

// Initial mock reports
const initialReports: Report[] = [
  {
    report_id: "report-1",
    title: "Q4 Sales Analysis",
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    report_id: "report-2",
    title: "Monthly Revenue Report",
    created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    report_id: "report-3",
    title: "Quarterly Performance Metrics",
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export default function Page() {
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [reportToDelete, setReportToDelete] = useState<string | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [reportToEdit, setReportToEdit] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState<string>("");

  // Handle new report creation - append to state
  const handleReportCreated = (formData: {
    title: string;
    report_type: string;
    start_date?: Date;
    end_date?: Date;
  }) => {
    const newReport: Report = {
      report_id: `report-${Date.now()}`,
      title: formData.title,
      created_at: new Date().toISOString(),
    };
    setReports((prevReports) => [...prevReports, newReport]);
  };

  const handleDeleteClick = (e: React.MouseEvent, reportId: string) => {
    e.preventDefault(); // Prevent navigation to report detail
    e.stopPropagation(); // Stop event bubbling
    setReportToDelete(reportId);
    setShowDeleteConfirm(true);
  };

  const handleEditClick = (e: React.MouseEvent, reportId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const found = reports.find((r) => r.report_id === reportId);
    setReportToEdit(reportId);
    setEditTitle(found?.title || "");
    setShowEditDialog(true);
  };

  const confirmDelete = () => {
    if (!reportToDelete) return;

    // Remove the deleted report from state
    setReports((prevReports) =>
      prevReports.filter((r) => r.report_id !== reportToDelete)
    );
    setShowDeleteConfirm(false);
    setReportToDelete(null);
  };

  const confirmEdit = () => {
    if (!reportToEdit) return;
    const title = editTitle.trim();
    if (!title) return;
    setReports((prev) =>
      prev.map((r) => (r.report_id === reportToEdit ? { ...r, title } : r))
    );
    setShowEditDialog(false);
    setReportToEdit(null);
    setEditTitle("");
  };

  return (
    <div className="bg-white rounded-lg p-5 h-full">
      {/* Header Section */}
      <div className="mb-5">
        <h1 className="text-xl font-semibold text-gray-900">Personal Space</h1>
        <p className="text-gray-500 mt-1">All your reports in one place</p>
      </div>

      {reports.length === 0 ? (
        // Empty State
        <div className="flex min-h-[calc(100vh-242px)] items-center justify-center">
          <EmptyReportState onFilterSubmit={handleReportCreated} />
        </div>
      ) : (
        // Reports Grid
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 border-3 border-dashed bg-white p-5 rounded-lg min-h-[calc(100vh-242px)]">
          {/* Create New Report Card */}
          <CreateReportCard onFilterSubmit={handleReportCreated} />

          {/* Existing Reports */}
          {reports.map((report, key) => (
            <ReportCard
              key={key}
              report={report}
              onDeleteClick={(e) => handleDeleteClick(e, report.report_id)}
              onEditClick={(e) => handleEditClick(e, report.report_id)}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        onConfirm={confirmDelete}
        title="Are you absolutely sure?"
        description="This action cannot be undone. This will permanently delete your report and remove your data from our servers."
        confirmText="Delete"
      />

      {/* Edit report title dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit report title</DialogTitle>
          </DialogHeader>
          <div className="pt-2">
            <input
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  confirmEdit();
                }
              }}
              placeholder="Report title"
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmEdit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
