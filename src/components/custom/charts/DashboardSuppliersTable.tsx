"use client";

import React from "react";
import { formatDashboardValueWithCurrency } from "@/utils/formatValue";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const tableData = [
  {
    institute: "테스트기업4",
    totalSales: 90000,
    paidAmount: 55000,
    unpaidAmount: 35000,
  },
  {
    institute: "테스트기업2",
    totalSales: 116600,
    paidAmount: 95000,
    unpaidAmount: 21600,
  },
  {
    institute: "테스트기업3",
    totalSales: 18800,
    paidAmount: 10000,
    unpaidAmount: 8800,
  },
  {
    institute: "테스트기업3",
    totalSales: 5700,
    paidAmount: 3200,
    unpaidAmount: 2500,
  },
  {
    institute: "테스트기업1",
    totalSales: 3400,
    paidAmount: 2500,
    unpaidAmount: 900,
  },
];

const DashboardSuppliersTable = React.memo(function DashboardSuppliersTable() {
  // Sort data by unpaidAmount (outstanding balance) in descending order
  const sortedData = React.useMemo(() => {
    return [...tableData].sort((a, b) => b.totalSales - a.totalSales);
  }, []);

  return (
    <Card className="w-full shadow-none border-0 flex gap-3">
      <CardHeader>
        <CardTitle className="text-primary-900 text-center">Top 10 Suppliers by Outstanding Balance in 2023</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="w-full overflow-x-auto scrollbar-hide">
          <table className="w-full min-w-[720px] table-auto md:text-[13px] lg:text-p2">
            <thead>
              <tr>
                  <th>No</th>
                  <th>Institute</th>
                  <th className="text-center">Total Sales</th>
                  <th className="text-right">Paid Amount</th>
                  <th className="text-right">Unpaid Amount</th>
              </tr>

              </thead>
              <tbody>
                {sortedData.map((row, index) => (

                  <tr key={`${row.institute}-${index}`}>
                  <td className="text-foreground whitespace-nowrap">{index + 1}</td>
                  <td className="text-foreground font-medium whitespace-nowrap">{row.institute}</td>
                  <td className="text-center text-foreground whitespace-nowrap">
                    {formatDashboardValueWithCurrency(row.totalSales * 1000000)}
                  </td>
                  <td className="text-right text-foreground whitespace-nowrap">
                    {formatDashboardValueWithCurrency(row.paidAmount * 1000000)}
                  </td>
                  <td className="text-right text-foreground whitespace-nowrap">
                    {formatDashboardValueWithCurrency(row.unpaidAmount * 1000000)}
                  </td>
                  </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
});

export default DashboardSuppliersTable;

