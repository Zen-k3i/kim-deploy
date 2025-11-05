"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Visual } from "@/types/visual";

interface SavedVisualsContextType {
  savedVisuals: Visual[];
  addSavedVisual: (visual: Visual) => void;
  removeSavedVisual: (visualId: string) => void;
  isVisualSaved: (visualId: string) => boolean;
}

const SavedVisualsContext = createContext<SavedVisualsContextType | undefined>(
  undefined
);

const STORAGE_KEY = "saved-visuals";

export function SavedVisualsProvider({ children }: { children: ReactNode }) {
  const [savedVisuals, setSavedVisuals] = useState<Visual[]>([]);

  // Load saved visuals from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSavedVisuals(Array.isArray(parsed) ? parsed : []);
      }
    } catch (error) {
      console.error("Failed to load saved visuals from localStorage:", error);
    }
  }, []);

  // Save to localStorage whenever savedVisuals changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedVisuals));
    } catch (error) {
      console.error("Failed to save visuals to localStorage:", error);
    }
  }, [savedVisuals]);

  const addSavedVisual = (visual: Visual) => {
    setSavedVisuals((prev) => {
      // Check if visual already exists by id
      if (prev.some((v) => v.id === visual.id)) {
        return prev; // Already exists
      }
      return [...prev, visual];
    });
  };

  const removeSavedVisual = (visualId: string) => {
    setSavedVisuals((prev) => prev.filter((v) => v.id !== visualId));
  };

  const isVisualSaved = (visualId: string) => {
    return savedVisuals.some((v) => v.id === visualId);
  };

  return (
    <SavedVisualsContext.Provider
      value={{
        savedVisuals,
        addSavedVisual,
        removeSavedVisual,
        isVisualSaved,
      }}
    >
      {children}
    </SavedVisualsContext.Provider>
  );
}

export function useSavedVisuals() {
  const context = useContext(SavedVisualsContext);
  if (context === undefined) {
    throw new Error(
      "useSavedVisuals must be used within a SavedVisualsProvider"
    );
  }
  return context;
}
