"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, PlusCircleIcon } from "lucide-react";

interface KeyDriver {
  title: string;
  description: string;
}

interface KeyDriversProps {
  drivers: KeyDriver[];
  isStored: boolean;
  onStore: () => void;
}

export function KeyDrivers({ drivers, isStored, onStore }: KeyDriversProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>Key Drivers</CardTitle>
          <CardDescription className="mt-1 text-xs">
            Factors that influence the forecast the most
          </CardDescription>
        </div>
        {isStored ? (
          <Button
            size="sm"
            variant="secondary"
            className="text-white cursor-default"
          >
            <CheckCircle2 className="mr-1 h-4 w-4" />
            Stored
          </Button>
        ) : (
          <Button
            size="sm"
            className="rounded-lg bg-primary-500 shadow-sm hover:bg-primary-500/90"
            onClick={onStore}
          >
            <PlusCircleIcon size={16} /> Store Visual
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {drivers.map((driver, index) => (
            <div
              key={index}
              className="space-y-2 p-2 px-4 border border-gray-200 rounded-lg"
            >
              <h4 className="text-base font-semibold">{driver.title}</h4>
              <p className="text-xs text-gray-400">{driver.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
