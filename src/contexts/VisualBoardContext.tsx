"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Visual } from "@/types/visual";

interface VisualBoardContextType {
  allVisuals: Visual[];
  boardVisuals: Visual[];
  reportId: string | null;
  setReportId: (id: string) => void;
  setAllVisuals: React.Dispatch<React.SetStateAction<Visual[]>>;
  setBoardVisuals: React.Dispatch<React.SetStateAction<Visual[]>>;
  addVisualToBoard: (visual: Visual) => void;
  removeVisualFromBoard: (visualId: string) => void;
}

const VisualBoardContext = createContext<VisualBoardContextType | undefined>(
  undefined
);

export function VisualBoardProvider({ children }: { children: ReactNode }) {
  const [allVisuals, setAllVisuals] = useState<Visual[]>([]);
  const [boardVisuals, setBoardVisuals] = useState<Visual[]>([]);
  const [reportId, setReportId] = useState<string | null>(null);

  const addVisualToBoard = (visual: Visual) => {
    setBoardVisuals((prev) => [...prev, visual]);
  };

  const removeVisualFromBoard = (visualId: string) => {
    setBoardVisuals((prev) => prev.filter((v) => v.id !== visualId));
  };

  return (
    <VisualBoardContext.Provider
      value={{
        allVisuals,
        boardVisuals,
        reportId,
        setReportId,
        setAllVisuals,
        setBoardVisuals,
        addVisualToBoard,
        removeVisualFromBoard,
      }}
    >
      {children}
    </VisualBoardContext.Provider>
  );
}

export function useVisualBoard() {
  const context = useContext(VisualBoardContext);
  if (context === undefined) {
    throw new Error("useVisualBoard must be used within a VisualBoardProvider");
  }
  return context;
}
