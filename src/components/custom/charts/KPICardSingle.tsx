import React from "react";
import {
  SaxTrendUpLinear,
  SaxShoppingCartLinear,
  SaxEmptyWalletLinear,
  SaxTrendDownLinear,
} from "@meysam213/iconsax-react";
import { formatKRWShort } from "@/lib/utils";

export type KPIType =
  | "net_profit"
  | "total_purchase"
  | "total_sale"
  | "net_loss";

interface KPICardSingleProps {
  type: KPIType;
  value: number;
  title: string;
  isPercentage?: boolean;
}

const iconMap = {
  net_profit: SaxTrendUpLinear,
  total_purchase: SaxShoppingCartLinear,
  total_sale: SaxEmptyWalletLinear,
  net_loss: SaxTrendDownLinear,
};

const colorMap = {
  net_profit: {
    bg: "bg-green-50",
    icon: "text-green-600",
    text: "text-green-900",
  },
  total_purchase: {
    bg: "bg-purple-50",
    icon: "text-purple-600",
    text: "text-purple-900",
  },
  total_sale: {
    bg: "bg-indigo-50",
    icon: "text-indigo-600",
    text: "text-indigo-900",
  },
  net_loss: {
    bg: "bg-red-50",
    icon: "text-red-500",
    text: "text-red-500",
  },
};

export function KPICardSingle({
  type,
  value,
  title,
  isPercentage = false,
}: KPICardSingleProps) {
  const Icon = iconMap[type];
  const colors = colorMap[type];
  const isNegative = value < 0;

  return (
    <div className="w-full h-full bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col">
      <div className="p-4 flex-1 flex flex-col">
        {/* Title + Value grouped, icon alongside */}
        <div className="flex items-center gap-8 justify-center h-full">
          <div className={`${colors.bg} p-2 rounded-xl text-2xl`}>
            <Icon className={`${colors.icon}`} width={40} height={40} />
          </div>
          <div className="min-w-0 flex flex-col gap-1">
            <p className="text-xs text-gray-500 font-medium truncate">
              {title}
            </p>
            <p
              className={`text-xl font-bold ${
                isNegative ? "text-red-600" : colors.text
              } truncate`}
            >
              {isPercentage
                ? `${Math.abs(value).toFixed(2)}%`
                : `${isNegative ? "-" : ""}${formatKRWShort(Math.abs(value))}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
