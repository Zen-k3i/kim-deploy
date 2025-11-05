import { KPICardSingle, KPIType } from "../../charts/KPICardSingle";
import { Visual } from "@/types/visual";

interface KPICardWrapperProps {
  visual: Visual;
}

export function KPICardWrapper({ visual }: KPICardWrapperProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const apiVisual = visual.apiVisual as any;
  const kpiValue = apiVisual?.data?.[0]?.value || 0;

  // Determine KPI type and title from the visual
  let kpiType: KPIType = "total_sale";
  let title = visual.title || "KPI";

  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes("sale")) {
    kpiType = "total_sale";
    title = "Total Sale";
  } else if (lowerTitle.includes("purchase")) {
    kpiType = "total_purchase";
    title = "Total Purchase";
  } else if (lowerTitle.includes("margin")) {
    // Profit margin - display as percentage
    kpiType = "total_sale";
    title = "Profit Margin";
  } else if (lowerTitle.includes("loss")) {
    kpiType = "net_loss";
    title = "Net Loss";
  } else if (lowerTitle.includes("profit") && !lowerTitle.includes("margin")) {
    kpiType = kpiValue < 0 ? "net_loss" : "net_profit";
    title = kpiValue < 0 ? "Net Loss" : "Net Profit";
  }

  return (
    <KPICardSingle
      type={kpiType}
      value={kpiValue}
      title={title}
      isPercentage={lowerTitle.includes("margin")}
    />
  );
}

