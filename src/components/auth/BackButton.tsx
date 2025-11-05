"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";

interface BackButtonProps {
  href?: string;
}

export const BackButton = ({ href }: BackButtonProps) => {
  const router = useRouter();

  const handleBack = () => {
    if (href) {
      router.push(href);
    } else {
      router.back();
    }
  };

  return (
    <Button
      onClick={handleBack}
      className="inline-flex items-center w-28 justify-center gap-3 px-4 py-2 cursor-pointer"
    >
      <ArrowLeft className="w-5 h-5" />
      Back
    </Button>
  );
};
