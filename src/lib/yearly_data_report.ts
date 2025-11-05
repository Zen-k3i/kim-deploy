export const Yearly_Data_Report = {
  success: true,
  message: "Report generated successfully",
  data: {
    report_id: "6d1acbd4-0e07-4bc1-a648-a6a93f6362c3",
    title: "string",
    report_type: "yearly",
    start_date: "2023-01-01",
    end_date: "2024-12-31",
    kpi: {
      total_sales: 59333848497,
      total_purchases: 31040477578.76,
      profit: 28293370918.24,
      profit_margin: 47.69,
    },
    pages: [
      {
        page_id: "3a9bc7b3-76bd-46b8-8163-ae88e6dbf969",
        page_name: "Yearly Report",
        page_number: 1,
        visuals: [
          {
            visual_id: "0d82c564-0a82-4a1b-bed6-1a634d38aece",
            title: "Revenue vs Spending",
            description:
              "Line chart showing total revenue vs purchase spending",
            chart_type: "line",
            layout: {
              x: 0,
              y: 0,
              w: 12,
              h: 4,
            },
            data: [
              {
                label: "2023",
                revenue: "27811734011.00",
                spending: "14963737699.76",
              },
              {
                label: "2024",
                revenue: "31522114486.00",
                spending: "16076739879.00",
              },
            ],
          },
          {
            visual_id: "81a262ab-a924-4366-a7dd-6ae194ae7b5d",
            title: "Top 10 Suppliers by Purchase Amount",
            description: "Top 10 suppliers ranked by total purchase spending",
            chart_type: "multiple_bar",
            layout: {
              x: 0,
              y: 4,
              w: 12,
              h: 4,
            },
            data: [
              {
                label: "㈜LG유플러스",
                purchase_amount: 17942303250796.2,
              },
              {
                label: "㈜대한안전기술연구원",
                purchase_amount: 8998065404793,
              },
              {
                label: "㈜에이디티캡스 서초지점",
                purchase_amount: 5253813299614.98,
              },
              {
                label: "㈜LG유플러스",
                purchase_amount: 3240106229855,
              },
              {
                label: "웹케시㈜",
                purchase_amount: 319973359892,
              },
            ],
          },
          {
            visual_id: "48c4230a-a626-4762-8b62-8927672c94de",
            title: "Settlement vs Receivables",
            description: "Comparison between settled and outstanding sales",
            chart_type: "multiple_bar_settlement_vs_receivables",
            layout: {
              x: 0,
              y: 8,
              w: 12,
              h: 4,
            },
            data: [
              {
                label: "2023",
                settled: "13524440181569",
                receivables: "-13465106333072",
              },
              {
                label: "2024",
                settled: "13524440181569",
                receivables: "-13465106333072",
              },
            ],
          },
          {
            visual_id: "e11a9dcd-d142-4cfc-bb49-f999bfce6e8f",
            title: "Top 5 Usage: Net Profit vs Net Loss",
            description: "Top 5 usages ranked by profit/loss performance",
            chart_type: "multiple_bar_top_5_usage_profit_loss",
            layout: {
              x: 0,
              y: 12,
              w: 12,
              h: 4,
            },
            data: [
              {
                label: "매출",
                net_profit: 22530399863,
                net_loss: 0,
              },
              {
                label: "회사설정매출02",
                net_profit: 13939068725,
                net_loss: 0,
              },
              {
                label: "매입",
                net_profit: 12872601514,
                net_loss: 0,
              },
              {
                label: "회사설정매출01",
                net_profit: 11894353652,
                net_loss: 0,
              },
              {
                label: "회사설정매입01",
                net_profit: 11370033438,
                net_loss: 0,
              },
              {
                label: "기타수입",
                net_profit: 0,
                net_loss: 365692873,
              },
              {
                label: "지원금수익",
                net_profit: 0,
                net_loss: 120900000,
              },
              {
                label: "이자수익",
                net_profit: 0,
                net_loss: 26879169,
              },
              {
                label: "국고보조금수익",
                net_profit: 0,
                net_loss: 11490843,
              },
              {
                label: "잡이익",
                net_profit: 0,
                net_loss: 10123645,
              },
            ],
          },
          {
            visual_id: "5986a285-f191-4b11-9b38-a217e6f2f859",
            title: "Revenue to Net Profit Waterfall",
            description:
              "Shows how total revenue flows through purchases, expenses, taxes to net profit",
            chart_type: "waterfall",
            layout: {
              x: 0,
              y: 24,
              w: 12,
              h: 6,
            },
            data: [
              {
                label: "Revenue",
                amount: 59333848497,
              },
              {
                label: "Purchases",
                amount: -31040477578.76,
              },
              {
                label: "Operational Expenses",
                amount: -104912841020,
              },
              {
                label: "Taxes",
                amount: -2576736416,
              },
              {
                label: "Other Income",
                amount: 0,
              },
              {
                label: "Net Profit",
                amount: -79196206517.76,
              },
            ],
          },
          {
            visual_id: "b32d04fb-2625-40f1-9f43-d8580a896d30",
            title: "Supply vs Tax",
            description: "Stacked bar showing supply amount and related taxes",
            chart_type: "stacked_bar",
            layout: {
              x: 0,
              y: 16,
              w: 12,
              h: 4,
            },
            data: [
              {
                label: "2023",
                supply: 12789517465,
                tax: 1212711051,
              },
              {
                label: "2024",
                supply: 14142604749,
                tax: 1364025365,
              },
            ],
          },
          {
            visual_id: "2f07bf90-d1a9-4948-b245-48baaa44549c",
            title: "Customer Sales Distribution",
            description:
              "Percentage share of sales by top customers and others",
            chart_type: "pie",
            layout: {
              x: 0,
              y: 20,
              w: 6,
              h: 4,
            },
            data: [
              {
                label: "㈜에이디티캡스 서초지점",
                value: 53.84,
              },
              {
                label: "㈜LG유플러스",
                value: 19.28,
              },
              {
                label: "㈜대한안전기술연구원",
                value: 18.46,
              },
              {
                label: "Others",
                value: 8.42,
              },
            ],
          },
          {
            visual_id: "4da9e267-3d5c-454b-8ffb-60192012cafc",
            title: "Payment Status (Paid vs Unpaid)",
            description: "Percentage of paid vs unpaid purchases",
            chart_type: "donut",
            layout: {
              x: 6,
              y: 20,
              w: 6,
              h: 4,
            },
            data: [
              {
                label: "Paid",
                value: 44.17,
              },
              {
                label: "Unpaid",
                value: 55.83,
              },
            ],
          },
          {
            visual_id: "a105e110-1176-4e5c-ba2e-0ed4dbb8636a",
            title: "Top 10 Suppliers with Institute by Outstanding (Unpaid)",
            description: "Shows top suppliers with unpaid outstanding balances",
            chart_type: "table",
            layout: {
              x: 0,
              y: 30,
              w: 12,
              h: 5,
            },
            data: [
              {
                supplier: "㈜LG유플러스",
                outstanding: 174967318525,
              },
              {
                supplier: "웹케시㈜",
                outstanding: 24201584581,
              },
              {
                supplier: "㈜LG유플러스",
                outstanding: -9507481804,
              },
              {
                supplier: "㈜대한안전기술연구원",
                outstanding: -203339303099,
              },
              {
                supplier: "㈜에이디티캡스 서초지점",
                outstanding: -1418654682117,
              },
            ],
          },
          {
            visual_id: "578ac2b8-e0cf-436a-87a4-f080002f9c77",
            title: "Top Institute by Revenue",
            description: "Institutes ranked by total sales revenue",
            chart_type: "table",
            layout: {
              x: 0,
              y: 29,
              w: 12,
              h: 5,
            },
            data: [
              {
                institute: "㈜에이디티캡스 서초지점",
                revenue: 31946293608,
              },
              {
                institute: "㈜LG유플러스",
                revenue: 11439049759,
              },
              {
                institute: "㈜대한안전기술연구원",
                revenue: 10952835051,
              },
              {
                institute: "㈜LG유플러스",
                revenue: 2570839715,
              },
              {
                institute: "웹케시㈜",
                revenue: 2424830364,
              },
            ],
          },
        ],
      },
    ],
  },
  status_code: 201,
  timestamp: "2025-10-15T17:07:37.312742",
};
