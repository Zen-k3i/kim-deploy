"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface KeyDriver {
  title: string;
  description: string;
}

interface KeyDriversReportProps {
  drivers: KeyDriver[];
  title?: string;
}

export function KeyDriversReport({
  drivers,
  title,
}: KeyDriversReportProps) {
  return (
    <Card className="w-full h-full">
      <CardHeader>
        <div>
          <CardTitle>{title || "Key Drivers"}</CardTitle>
          <CardDescription className="mt-1 text-xs">
            Factors that influence the forecast the most
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {drivers.map((driver, index) => (
            <div key={index}>
              <h4 className="text-base font-semibold mb-1">{driver.title}</h4>
              <p className="text-xs text-muted-foreground">
                {driver.description}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

