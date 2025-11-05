"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  LayoutGrid,
  BarChart3,
  LineChart,
  PieChart,
  FileText,
  Trash2,
} from "lucide-react";
import { MinimalTiptap } from "@/components/ui/shadcn-io/minimal-tiptap";
import { Visual, MarkdownVisual } from "@/types/visual";
import { useVisualBoard } from "@/contexts/VisualBoardContext";
import { useSavedVisuals } from "@/contexts/SavedVisualsContext";
import { DeleteConfirmDialog } from "@/components/ui/delete-confirm-dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { z } from "zod";

const VisualContainer = () => {
  const {
    allVisuals,
    boardVisuals,
    reportId,
    removeVisualFromBoard,
    setAllVisuals,
  } = useVisualBoard();
  const { savedVisuals, removeSavedVisual } = useSavedVisuals();
  const [activeTab, setActiveTab] = useState("default");
  const [isExpanded, setIsExpanded] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editorContent, setEditorContent] = useState("");
  const [markdownTitle, setMarkdownTitle] = useState("");
  const [markdownDescription, setMarkdownDescription] = useState("");
  const [editingVisualId, setEditingVisualId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [visualToDelete, setVisualToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [markdownTitleError, setMarkdownTitleError] = useState<string>("");

  const markdownSchema = z.object({
    title: z.string().trim().min(1, "Title is required"),
  });

  // Get IDs of visuals currently on the board
  const visualsOnBoard = boardVisuals.map((v) => v.id);

  // Helper function to extract timestamp from visual ID for sorting
  const getVisualTimestamp = (visualId: string): number => {
    // Try to extract timestamp from ID patterns like "markdown-1234567890" or "forecast-1234567890"
    const timestampMatch = visualId.match(/-(\d+)$/);
    if (timestampMatch) {
      return parseInt(timestampMatch[1]);
    }
    // For IDs without timestamp, use 0 to push them to the end
    return 0;
  };

  // Filter visuals: Default (from API, not markdown) vs Saved (Markdown type or user-created)
  const availableDefaultVisuals = allVisuals
    .filter(
      (visual) =>
        !visualsOnBoard.includes(visual.id) &&
        visual.type !== "Markdown" &&
        visual.isDefault
    )
    .sort((a, b) => getVisualTimestamp(b.id) - getVisualTimestamp(a.id));

  // Merge report-specific saved visuals with global saved visuals
  // Report-specific saved visuals (markdowns created in the report)
  const reportSavedVisuals = allVisuals.filter(
    (visual) =>
      !visualsOnBoard.includes(visual.id) &&
      (visual.type === "Markdown" || !visual.isDefault) &&
      !visual.id.startsWith("forecast-") // Exclude forecast visuals from report visuals
  );

  // Global saved visuals from forecast page
  const globalSavedVisuals = savedVisuals.filter(
    (visual) => !visualsOnBoard.includes(visual.id)
  );

  // Combine both sources and remove duplicates
  const availableSavedVisuals = [
    ...reportSavedVisuals,
    ...globalSavedVisuals.filter(
      (gv) => !reportSavedVisuals.some((rv) => rv.id === gv.id)
    ),
  ].sort((a, b) => getVisualTimestamp(b.id) - getVisualTimestamp(a.id));

  const handleDragStart = (event: React.DragEvent, visual: Visual) => {
    event.dataTransfer.setData("visual", JSON.stringify(visual));
    event.dataTransfer.effectAllowed = "copy";
  };

  const handleAddMarkdown = () => {
    // Reset form and open editor
    setMarkdownTitle("");
    setMarkdownDescription("");
    setEditorContent("");
    setEditingVisualId(null);
    setMarkdownTitleError("");
    setShowEditor(true);
  };

  const handleSaveMarkdown = async () => {
    if (!reportId) {
      console.error("Report ID is required");
      alert("Report ID is missing. Please reload the page.");
      return;
    }

    const validation = markdownSchema.safeParse({ title: markdownTitle });
    if (!validation.success) {
      const firstError = validation.error.issues[0]?.message || "Invalid input";
      setMarkdownTitleError(firstError);
      return;
    }

    setIsCreating(true);
    try {
      // Generate a unique ID for the markdown visual
      const visualId = `markdown-${Date.now()}`;

      // Create a visual from the frontend and add to allVisuals
      const newMarkdown: Visual = {
        id: visualId,
        type: "Markdown",
        title: markdownTitle,
        description: markdownDescription,
        content: editorContent,
        position: { x: 0, y: 0, w: 200, h: 40 },
        isDefault: false,
      };

      // Add to allVisuals so it appears in the Saved tab
      setAllVisuals([...allVisuals, newMarkdown]);

      console.log("Markdown visual created (frontend only):", newMarkdown);

      // Reset form
      setShowEditor(false);
      setMarkdownTitle("");
      setMarkdownDescription("");
      setEditorContent("");
      setEditingVisualId(null);
      setMarkdownTitleError("");
    } catch (error) {
      console.error("Failed to create markdown visual:", error);
      alert("Failed to create markdown visual. Please try again.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteVisual = (visualId: string) => {
    setVisualToDelete(visualId);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteVisual = async () => {
    if (!visualToDelete) {
      console.error("Visual ID is missing", {
        visualToDelete,
      });
      alert("Missing required information. Please try again.");
      return;
    }

    setIsDeleting(true);
    try {
      console.log("Deleting visual (frontend only):", {
        visualId: visualToDelete,
      });

      // Remove from board if it's currently on the board
      removeVisualFromBoard(visualToDelete);

      // Check if it's a global saved visual (from forecast or chat) or report-specific visual
      const isInSavedVisuals = savedVisuals.some(
        (v) => v.id === visualToDelete
      );
      const isForecastVisual = visualToDelete.startsWith("forecast-");
      const isChatVisual = visualToDelete.startsWith("chat-visual-");

      if (isInSavedVisuals || isForecastVisual || isChatVisual) {
        // Remove from global saved visuals (forecast or chat)
        removeSavedVisual(visualToDelete);
      }

      // Also remove from report-specific visuals (allVisuals) if it exists there
      setAllVisuals((prev) => prev.filter((v) => v.id !== visualToDelete));

      // Close dialog and reset
      setShowDeleteConfirm(false);
      setVisualToDelete(null);
    } catch (error) {
      console.error("Failed to delete visual:", error);
      alert(
        `Failed to delete visual: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
      setShowDeleteConfirm(false);
      setVisualToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const cancelDeleteVisual = () => {
    setShowDeleteConfirm(false);
    setVisualToDelete(null);
  };

  const getVisualIcon = (type: Visual["type"]) => {
    switch (type) {
      case "ChartLineMultiple":
        return LineChart;
      case "ChartBar":
      case "ChartBarMultipleUsage":
      case "ChartBarStacked":
      case "ChartBarMultipleSettlementVsReceivables":
      case "ChartWaterfall":
        return BarChart3;
      case "ChartPie":
      case "ChartPieDonut":
        return PieChart;
      case "TableTopSupplier":
      case "TableTopInstitute":
        return FileText;
      case "Markdown":
        return FileText;
      default:
        return LayoutGrid;
    }
  };

  return (
    <div
      className={`bg-white flex flex-col rounded-lg transition-all duration-300 ease-in-out ${
        isExpanded ? "w-80 h-full" : "w-24 h-content"
      }`}
    >
      {/* Collapsed state - show small box */}
      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className="h-full rounded-lg hover:bg-gray-50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 p-4"
        >
          <LayoutGrid size={24} className="text-indigo-600" />
          <span className="text-xs font-medium text-gray-700 whitespace-nowrap">
            Visuals
          </span>
        </button>
      )}

      {/* Expanded state - show full container */}
      {isExpanded && (
        <div className="h-full flex flex-col animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between p-5">
            <h3 className="text-base font-medium text-gray-800">Visuals</h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Tabs Container */}
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="flex-1 flex flex-col overflow-hidden items-center justify-center px-5"
          >
            <TabsList className="w-full justify-center bg-gray-100 h-auto p-1 rounded-md m-2">
              <TabsTrigger
                value="default"
                className="flex-1 px-5 py-3 text-sm font-medium transition-colors cursor-pointer rounded-md border-none data-[state=active]:bg-white data-[state=active]:shadow-none text-gray-800"
              >
                Default
              </TabsTrigger>
              <TabsTrigger
                value="saved"
                className="flex-1 px-5 py-3 text-sm font-medium transition-colors cursor-pointer rounded-md border-none data-[state=active]:bg-white data-[state=active]:shadow-none text-gray-800"
              >
                Saved
              </TabsTrigger>
            </TabsList>

            {/* Content */}
            <div className="flex-1 flex flex-col overflow-hidden w-full">
              {/* Add Markdown Button - Only show in Saved tab */}
              {activeTab === "saved" && (
                <div className="pb-3 shrink-0">
                  <button
                    onClick={handleAddMarkdown}
                    className="w-full py-2 px-4 border border-indigo-600 text-indigo-600 rounded-full hover:bg-indigo-50 transition-colors text-sm font-medium cursor-pointer"
                  >
                    Add markdown
                  </button>
                </div>
              )}

              <div className="flex-1 overflow-y-auto pb-5 w-full ">
                <TabsContent value="default" className="mt-0">
                  {/* Tab Content */}
                  <div className="mt-3 space-y-3">
                    {availableDefaultVisuals.length === 0 ? (
                      <div className="text-center text-gray-400 text-sm py-8">
                        <p>All visuals are on the board</p>
                        <p className="text-xs mt-2">
                          Remove visuals from board to see them here
                        </p>
                      </div>
                    ) : (
                      availableDefaultVisuals.map((visual) => {
                        const Icon = getVisualIcon(visual.type);
                        return (
                          <div
                            key={visual.id}
                            className="border border-gray-200 rounded-lg p-3 hover:border-indigo-500 hover:bg-indigo-50 transition-all cursor-move flex items-center gap-3"
                            draggable={true}
                            onDragStart={(e) => handleDragStart(e, visual)}
                          >
                            <div className="bg-indigo-100 p-2 rounded">
                              <Icon size={20} className="text-indigo-600" />
                            </div>
                            <div className="flex-1">
                              <span className="text-sm font-medium text-gray-700 block">
                                {"title" in visual ? visual.title : visual.type}
                              </span>
                              <span className="text-xs text-gray-500">
                                {visual.position.w}x{visual.position.h}
                              </span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="saved" className="mt-0">
                  {/* Tab Content */}
                  <div className="mt-3 space-y-3">
                    {availableSavedVisuals.length === 0 ? (
                      <div className="text-center text-gray-400 text-sm py-8">
                        <p>No saved visuals yet</p>
                        <p className="text-xs mt-2">
                          Click &ldquo;Add markdown&rdquo; to create one
                        </p>
                      </div>
                    ) : (
                      availableSavedVisuals.map((visual) => {
                        const Icon = getVisualIcon(visual.type);
                        return (
                          <div
                            key={visual.id}
                            className="border border-gray-200 rounded-lg p-3 hover:border-indigo-500 hover:bg-indigo-50 transition-all cursor-move flex items-center gap-3 relative group"
                            draggable={true}
                            onDragStart={(e) => handleDragStart(e, visual)}
                          >
                            <div className="bg-indigo-100 p-2 rounded">
                              <Icon size={20} className="text-indigo-600" />
                            </div>
                            <div className="flex-1">
                              <span className="text-sm font-medium text-gray-700 block">
                                {visual.title || "Untitled Visual"}
                              </span>
                              <span className="text-xs text-gray-500">
                                {visual.type === "Markdown" &&
                                "content" in visual &&
                                visual.content
                                  ? "Has content"
                                  : "Drag to board"}
                              </span>
                            </div>
                            {/* Delete Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteVisual(visual.id);
                              }}
                              className="absolute top-2 right-2 p-1 rounded hover:bg-red-100 text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                              title="Delete visual"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                </TabsContent>
              </div>
            </div>
          </Tabs>
        </div>
      )}

      {/* Editor Modal Popup */}
      {showEditor && (
        <div className="fixed inset-0 bg-black/30 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col animate-fadeIn">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold text-gray-800">
                Add Markdown
              </h3>
              <button
                onClick={() => setShowEditor(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content - Editor */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Title Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={markdownTitle}
                  onChange={(e) => {
                    const value = e.target.value;
                    setMarkdownTitle(value);
                    if (markdownTitleError && value.trim().length > 0) {
                      setMarkdownTitleError("");
                    }
                  }}
                  placeholder="Enter markdown title"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
                {markdownTitleError && (
                  <p className="mt-1 text-sm text-red-600">{markdownTitleError}</p>
                )}
              </div>

              {/* Description Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={markdownDescription}
                  onChange={(e) => setMarkdownDescription(e.target.value)}
                  placeholder="Enter markdown description (optional)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Markdown Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Markdown Content
                </label>
                <MinimalTiptap
                  content={editorContent}
                  onChange={setEditorContent}
                  placeholder="Write your markdown content here..."
                  className="border-0"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-4 border-t">
              <button
                onClick={() => setShowEditor(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed"
                disabled={isCreating}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveMarkdown}
                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors disabled:bg-indigo-400 disabled:cursor-not-allowed cursor-pointer"
                disabled={isCreating}
              >
                {isCreating ? "Creating..." : "Create Markdown"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            cancelDeleteVisual();
          } else {
            setShowDeleteConfirm(open);
          }
        }}
        onConfirm={confirmDeleteVisual}
        title="Are you sure?"
        description="This action cannot be undone. This will permanently delete your visual and remove your data from our servers."
        confirmText="Continue"
        isLoading={isDeleting}
      />
    </div>
  );
};

export default VisualContainer;
