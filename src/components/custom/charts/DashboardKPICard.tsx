"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import {
  SaxShoppingCartLinear,
  SaxEmptyWalletLinear,
  SaxEmptyWalletAddLinear,
  SaxEmptyWalletChangeLinear,
  SaxTrendUpLinear,
  SaxWalletMinusLinear,
} from "@meysam213/iconsax-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string;
  change: string; // e.g. +0.65% or -0.65%
}

function KPICard({ title, value, change }: KPICardProps) {
  const isNegative = change?.trim().startsWith("-");
  const isActive = title === "Net Profit";

  const IconByTitle: Record<string, React.ReactNode> = {
    "Net Profit": <SaxWalletMinusLinear className="w-6 h-6" />,
    "Total Purchases": <SaxShoppingCartLinear className="w-6 h-6" />,
    "Total Sales": <SaxEmptyWalletLinear className="w-6 h-6" />,
    "Outstanding Receivables": <SaxEmptyWalletAddLinear className="w-6 h-6" />,
    "Outstanding Payables": <SaxEmptyWalletChangeLinear className="w-6 h-6" />,
    "Profit Margin": <SaxTrendUpLinear className="w-6 h-6" />,
  };

  return (
    <Card
      className={cn(
        "rounded-2xl shadow-none border-0",
        // p-5 requested, with slight bump on md for larger screens
        "py-4 px-5 min-h-[140px] w-full h-full",
        isActive ? cn("bg-primary-500", "text-white") : "bg-white"
      )}
    >
      <div className="relative flex flex-col gap-5 min-w-0">
        {/* Metrics badge - always at top right */}
        <span
          className={cn(
            "absolute top-2 right-0.5 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
            isActive
              ? isNegative
                ? "bg-danger text-white"
                : "bg-green text-white"
              : isNegative
              ? "text-danger"
              : "text-green"
          )}
        >
          {/* <TrendingUp className="h-3.5 w-3.5" /> */}
          {change}
        </span>

        {/* Icon */}
        <div
          className={cn(
            "flex items-center justify-center rounded-2xl sm:rounded-xl",
            "h-11 w-11",
            isActive ? "bg-light-grey-50" : "bg-slate"
          )}
        >
          <div className="text-primary-900">{IconByTitle[title]}</div>
        </div>

        {/* Title and Value (always under the icon) */}
        <div className="min-w-0">
          <p
            className={cn(
              "font-medium",
              "text-sm",
              isActive ? "text-white/90" : "text-tab-color"
            )}
          >
            {title}
          </p>
          <p
            className={cn(
              "mt-1 font-bold break-words text-h5",
              // "text-h6 xs:text-h5 md:text-h4",
              isActive ? "!text-white" : "!text-primary-900"
            )}
          >
            {value}
          </p>
        </div>
      </div>
    </Card>
  );
}

const DashboardKPICards = React.memo(function DashboardKPICards() {
  const kpiData: KPICardProps[] = [
    {
      title: "Net Profit",
      value: "₩ 89,270M",
      change: "+0.65%",
    },
    {
      title: "Total Purchases",
      value: "₩ 145,230M",
      change: "-1.25%",
    },
    {
      title: "Total Sales",
      value: "₩ 234,500M",
      change: "+2.08%",
    },
    {
      title: "Outstanding Receivables",
      value: "₩ 56,100M",
      change: "+0.42%",
    },
    {
      title: "Outstanding Payables",
      value: "₩ 48,750M",
      change: "-0.37%",
    },
    {
      title: "Profit Margin",
      value: "32.1%",
      change: "-0.15%",
    },
  ];

  return (
    <div
      className={cn(
        // Grid layout: responsive columns
        // Default: 1 column on mobile
        // md: 2 columns on medium screens
        // xl: 3 columns on xl and larger screens
        "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5",
        "w-full"
      )}
      style={{ contain: "layout style" }}
    >
      {kpiData.map((kpi, index) => (
        <div key={index} className="w-full h-full flex">
          <KPICard {...kpi} />
        </div>
      ))}
    </div>
  );
});

export default DashboardKPICards;
