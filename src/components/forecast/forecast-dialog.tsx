"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { X, AlertCircle, Loader2 } from "lucide-react";

interface ForecastDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGenerate: (type: string, months: number) => void;
}

const VALID_MONTHS = [3, 6, 9, 12];

export function ForecastDialog({
  open,
  onOpenChange,
  onGenerate,
}: ForecastDialogProps) {
  const [forecastType, setForecastType] = useState("sale");
  const [months, setMonths] = useState(3);
  const [showValidationError, setShowValidationError] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleMonthChange = (value: number[]) => {
    const newValue = value[0];
    setMonths(newValue);
    setShowValidationError(false);
  };

  const handleReset = () => {
    setForecastType("sale");
    setMonths(3);
    setShowValidationError(false);
  };

  const handleGenerate = async () => {
    // Check if the current value is valid
    if (!VALID_MONTHS.includes(months)) {
      setShowValidationError(true);
      return;
    }

    // Valid value, proceed with generation
    try {
      setIsGenerating(true);
      const wait = new Promise((resolve) => setTimeout(resolve, 600));
      await Promise.all([
        Promise.resolve(onGenerate(forecastType, months)),
        wait,
      ]);
      onOpenChange(false);
    } finally {
      setIsGenerating(false);
      setShowValidationError(false);
    }
  };

  const getMonthLabel = (value: number) => {
    if (value === 0 || value === 1) return `${value} Month`;
    return `${value} Months`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">Forecast</DialogTitle>
          <button
            onClick={() => onOpenChange(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Type of Forecast */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Type of Forecast</Label>
            <RadioGroup value={forecastType} onValueChange={setForecastType}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sale" id="sale" />
                <Label htmlFor="sale" className="font-normal cursor-pointer">
                  Sale Forecast
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="purchase" id="purchase" />
                <Label
                  htmlFor="purchase"
                  className="font-normal cursor-pointer"
                >
                  Purchase Forecast
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Range of Months */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Range of Months</Label>
            <div className="space-y-4">
              <div className="text-sm font-medium">{getMonthLabel(months)}</div>
              <div className="space-y-2">
                <Slider
                  value={[months]}
                  onValueChange={handleMonthChange}
                  min={3}
                  max={12}
                  step={3}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-sm text-muted-foreground px-1.5">
                  <span>3</span>
                  <span>6</span>
                  <span>9</span>
                  <span>12</span>
                </div>
              </div>
              {showValidationError && (
                <div className="flex items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>Please select 3, 6, 9, or 12 months to continue</span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="outline"
              onClick={handleReset}
              disabled={isGenerating}
            >
              Reset
            </Button>
            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="bg-[#407BFF] hover:bg-[#407BFF]/90 disabled:opacity-70"
            >
              {isGenerating ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Generating...
                </span>
              ) : (
                "Generate"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
