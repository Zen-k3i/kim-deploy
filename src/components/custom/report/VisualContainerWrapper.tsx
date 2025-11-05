"use client";

import dynamic from "next/dynamic";
import VisualContainer from "./VisualContainer";

// Dynamically import VisualContainer with SSR disabled to prevent hydration mismatch
// This is needed because VisualContainer uses Radix UI components that generate random IDs
const VisualContainerClient = dynamic(() => Promise.resolve(VisualContainer), {
  ssr: false,
});

export default function VisualContainerWrapper() {
  return <VisualContainerClient />;
}
