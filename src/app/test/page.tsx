"use client";

import React, { useState, useEffect } from "react";
import { ChartBarMultipleSettlementVsReceivables } from "@/components/custom/charts/ChartBarMultipleSettlementVsReceivables";
import { ChartPieDonut } from "@/components/custom/charts/ChartPieDonut";
import { ChartBar } from "@/components/custom/charts/ChartBar";
import { ChartBarMultipleUsage } from "@/components/custom/charts/ChartBarMultipleUsage";
import { ChartLineMultiple } from "@/components/custom/charts/ChartLineMultiple";
import { ChartBarStacked } from "@/components/custom/charts/ChartBarStacked";
import { TableTopSupplier } from "@/components/custom/charts/TableTopSupplier";
import { TableTopInstitute } from "@/components/custom/charts/TableTopInstitute";
import { ChartPie } from "@/components/custom/charts/ChartPie";
import KPICard from "@/components/custom/charts/KPICard";
import { ChartWaterfall } from "@/components/custom/charts/ChartWaterfall";
import { Daily_Data_Report } from "@/lib/daily_data_report";
import { Monthly_Data } from "@/lib/monthly_data _report";
import { Yearly_Data_Report } from "@/lib/yearly_data_report";
// import { PopupFilterComponent } from "@/components/shared/PopupFilterComponent";

interface FilterData {
  reportType: string;
  startDate: Date | undefined;
  endDate: Date | undefined;
}

export default function Page() {
  // const data = Daily_Data_Report?.data || [];
  // const data = Monthly_Data?.data || [];
  const data = Yearly_Data_Report?.data || [];
  const [filterData, setFilterData] = useState<FilterData | undefined>(
    undefined
  );
  const handleFilterSubmit = (data: FilterData) => {
    console.log("filterData", data);
    setFilterData(data);
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6">
        {/* <ChartBarMultipleSettlementVsReceivables data={data} />
        <ChartPie data={data} />
        <ChartPieDonut data={data} />
        <ChartBarMultipleUsage data={data} />
        <ChartLineMultiple data={data} />
        <ChartBarStacked data={data} />
        <TableTopSupplier data={data} />
        <TableTopInstitute data={data} />
        <KPICard data={data} /> */}
        <h1>Hello</h1>
      </div>
      {/* {
        <PopupFilterComponent
          onFilterSubmit={(data) => handleFilterSubmit(data as FilterData)}
        />
      } */}
    </div>
  );
}
