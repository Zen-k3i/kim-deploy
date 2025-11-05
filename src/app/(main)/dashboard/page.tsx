"use client";

import React from "react";
import DashboardKPICards from "@/components/custom/charts/DashboardKPICard";
import DashboardSalesPurchasesChart from "@/components/custom/charts/DashboardSalesPurchasesChart";
import DashboardRevenueDonut from "@/components/custom/charts/DashboardRevenueDonut";
import DashboardProfitLossBar from "@/components/custom/charts/DashboardProfitLossBar";
import WaterfallChartDemo from "@/components/custom/charts/WaterfallChartDemo";
import DashboardForecastChart from "@/components/custom/charts/DashboardForecastChart";
import DashboardNetProfitLoss from "@/components/custom/charts/DashboardNetProfitLoss";
import DashboardSuppliersTable from "@/components/custom/charts/DashboardSuppliersTable";

export default function DashboardPage() {
  return (
    <div 
      className="space-y-5" 
      style={{ 
        contain: "layout style",
      }}
    >
        {/* Top section: Left (KPI + Sales/Purchases) 60-65%, Right (Donut) 35-40% */}
        <div 
          className="grid gap-5 xl:grid-cols-[65%_35%] items-stretch"
          style={{ contain: "layout style" }}
        >
          <div className="flex flex-col gap-5">
            <DashboardKPICards />
            <DashboardSalesPurchasesChart />
          </div>
          <div className="flex items-stretch pe-5">
            <DashboardRevenueDonut />
          </div>
        </div>

        {/* Three Charts Row */}
        <div 
          className="grid gap-5 grid-cols-1 xl:grid-cols-2 items-stretch"
          style={{ contain: "layout style" }}>
          <DashboardProfitLossBar />
          <WaterfallChartDemo />
        </div>

      {/* Bottom Two Charts Row */}
      <div 
        className="grid gap-5 grid-cols-1 xl:grid-cols-2"
        style={{ contain: "layout style" }}>
        <DashboardNetProfitLoss />
        <DashboardForecastChart />
      </div>
      <div className="mt-5">
        <DashboardSuppliersTable />
      </div>
    </div>
  );
}
