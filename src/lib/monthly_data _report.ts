export const Monthly_Data = {
  success: true,
  message: "Report generated successfully",
  data: {
    report_id: "ec2c52e5-383c-4df1-b741-f1460ce35d3e",
    title: "string",
    report_type: "monthly",
    start_date: "2023-01-01",
    end_date: "2023-06-30",
    kpi: {
      total_sales: 12714100720,
      total_purchases: 6682522156.76,
      profit: 6031578563.24,
      profit_margin: 47.44,
    },
    pages: [
      {
        page_id: "71662865-ae71-4895-bd36-18fd8d1c945b",
        page_name: "Monthly Report",
        page_number: 1,
        visuals: [
          {
            visual_id: "kpi-total-sale",
            title: "Total Sale",
            description: "Total revenue from sales",
            chart_type: "kpi",
            layout: {
              x: 0,
              y: 0,
              w: 3,
              h: 2,
            },
            data: [
              {
                label: "Total Sales",
                value: 12714100720,
              },
            ],
          },
          {
            visual_id: "kpi-total-purchase",
            title: "Total Purchase",
            description: "Total spending on purchases",
            chart_type: "kpi",
            layout: {
              x: 3,
              y: 0,
              w: 3,
              h: 2,
            },
            data: [
              {
                label: "Total Purchases",
                value: 6682522156.76,
              },
            ],
          },
          {
            visual_id: "kpi-net-profit",
            title: "Net Profit",
            description: "Net profit (Sales - Purchases)",
            chart_type: "kpi",
            layout: {
              x: 6,
              y: 0,
              w: 3,
              h: 2,
            },
            data: [
              {
                label: "Profit",
                value: 6031578563.24,
              },
            ],
          },
          {
            visual_id: "kpi-net-loss",
            title: "Net Loss",
            description: "Net loss indicator",
            chart_type: "kpi",
            layout: {
              x: 9,
              y: 0,
              w: 3,
              h: 2,
            },
            data: [
              {
                label: "Net Loss",
                value: -17141293878.76,
              },
            ],
          },
          {
            visual_id: "08546e98-9ce4-49ff-bad8-a6d8105068cb",
            title: "Revenue vs Spending",
            description:
              "Line chart showing total revenue vs purchase spending",
            chart_type: "line",
            layout: {
              x: 0,
              y: 2,
              w: 8,
              h: 6,
            },
            data: [
              {
                label: "202301",
                revenue: "1930296018.00",
                spending: "955485757.52",
              },
              {
                label: "202302",
                revenue: "1903548377.00",
                spending: "1127518932.77",
              },
              {
                label: "202303",
                revenue: "2332871787.00",
                spending: "1541341071.10",
              },
              {
                label: "202304",
                revenue: "2159876439.00",
                spending: "1112179763.85",
              },
              {
                label: "202305",
                revenue: "2631932922.00",
                spending: "953715473.68",
              },
              {
                label: "202306",
                revenue: "1755575177.00",
                spending: "992281157.84",
              },
            ],
          },
          {
            visual_id: "description-text",
            title: "Revenue and Spending 2023",
            description: "Monthly report description",
            chart_type: "markdown",
            layout: {
              x: 8,
              y: 2,
              w: 4,
              h: 6,
            },
            markdown_content: "<p>Monthly reports provide a comprehensive view of revenue and spending patterns throughout the year 2023.</p>",
          },
          {
            visual_id: "3e70040d-0b36-4801-9e80-59a6568dd8af",
            title: "Top 10 Suppliers with Institute by Outstanding (Unpaid)",
            description: "Shows top suppliers with unpaid outstanding balances",
            chart_type: "table",
            layout: {
              x: 0,
              y: 8,
              w: 12,
              h: 11,
            },
            data: [
              {
                supplier: "㈜LG유플러스",
                outstanding: 28050084313,
              },
              {
                supplier: "웹케시㈜",
                outstanding: 4173789676,
              },
              {
                supplier: "㈜LG유플러스",
                outstanding: -2592438143,
              },
              {
                supplier: "㈜대한안전기술연구원",
                outstanding: -24903539997,
              },
              {
                supplier: "㈜에이디티캡스 서초지점",
                outstanding: -228136348899,
              },
            ],
          },
          {
            visual_id: "3361f822-6411-4a09-9a92-dd8186160019",
            title: "Top 10 Suppliers by Purchase Amount",
            description: "Top 10 suppliers ranked by total purchase spending",
            chart_type: "multiple_bar",
            layout: {
              x: 0,
              y: 19,
              w: 6,
              h: 10,
            },
            data: [
              {
                label: "㈜LG유플러스",
                purchase_amount: 3985325899312.2,
              },
              {
                label: "㈜대한안전기술연구원",
                purchase_amount: 1823896867491,
              },
              {
                label: "㈜에이디티캡스 서초지점",
                purchase_amount: 1143367388218.98,
              },
              {
                label: "㈜LG유플러스",
                purchase_amount: 654953145583,
              },
              {
                label: "웹케시㈜",
                purchase_amount: 74986312338,
              },
            ],
          },
          {
            visual_id: "501ee2d1-3490-4286-8f90-5bb5246e4779",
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
                net_profit: 4759382101,
                net_loss: 0,
              },
              {
                label: "매입",
                net_profit: 2817919323,
                net_loss: 0,
              },
              {
                label: "회사설정매출01",
                net_profit: 2611740360,
                net_loss: 0,
              },
              {
                label: "회사설정매출02",
                net_profit: 2256428509,
                net_loss: 0,
              },
              {
                label: "급여",
                net_profit: 2209984786,
                net_loss: 0,
              },
              {
                label: "지원금수익",
                net_profit: 0,
                net_loss: 32900000,
              },
              {
                label: "국고보조금수익",
                net_profit: 0,
                net_loss: 7329749,
              },
              {
                label: "잡이익",
                net_profit: 0,
                net_loss: 2738610,
              },
              {
                label: "기타수입",
                net_profit: 0,
                net_loss: 1484091,
              },
              {
                label: "이자수익",
                net_profit: 0,
                net_loss: 1442591,
              },
            ],
          },
          {
            visual_id: "ad078dab-e7ab-4601-b4ff-4bc8b225a27e",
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
                amount: 12714100720,
              },
              {
                label: "Purchases",
                amount: -6682522156.76,
              },
              {
                label: "Operational Expenses",
                amount: -22634417411,
              },
              {
                label: "Taxes",
                amount: -538455031,
              },
              {
                label: "Other Income",
                amount: 0,
              },
              {
                label: "Net Profit",
                amount: -17141293878.76,
              },
            ],
          },
          {
            visual_id: "6b120535-be38-46a6-af38-a8dc4f31b853",
            title: "Supply vs Tax",
            description: "Stacked bar showing supply amount and related taxes",
            chart_type: "stacked_bar",
            layout: {
              x: 6,
              y: 19,
              w: 6,
              h: 10,
            },
            data: [
              {
                label: "202301",
                supply: 831700575,
                tax: 79016760,
              },
              {
                label: "202302",
                supply: 898264272,
                tax: 87311067,
              },
              {
                label: "202303",
                supply: 1293569454,
                tax: 123852180,
              },
              {
                label: "202304",
                supply: 910996163,
                tax: 88855191,
              },
              {
                label: "202305",
                supply: 825657622,
                tax: 79490585,
              },
              {
                label: "202306",
                supply: 828318443,
                tax: 79929248,
              },
            ],
          },
          {
            visual_id: "ca994bbb-fcf7-4ba8-aaa9-0e8532e92046",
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
                value: 53.07,
              },
              {
                label: "㈜LG유플러스",
                value: 21.52,
              },
              {
                label: "㈜대한안전기술연구원",
                value: 16.15,
              },
              {
                label: "Others",
                value: 9.26,
              },
            ],
          },
          {
            visual_id: "1efca735-ef1f-451b-9792-c3e3851cb3e4",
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
                value: 39.45,
              },
              {
                label: "Unpaid",
                value: 60.55,
              },
            ],
          },
          {
            visual_id: "0bb506a2-902a-4bd5-aa73-d5c4e86bc867",
            title: "Settlement vs Receivables (Monthly)",
            description:
              "Monthly comparison between settled and outstanding sales",
            chart_type: "multiple_bar_settlement_vs_receivables",
            layout: {
              x: 0,
              y: 29,
              w: 12,
              h: 4,
            },
            data: [
              {
                institute: "㈜에이디티캡스 서초지점",
                revenue: 6747246707,
              },
              {
                institute: "㈜LG유플러스",
                revenue: 2736535931,
              },
              {
                institute: "㈜대한안전기술연구원",
                revenue: 2053006206,
              },
              {
                institute: "㈜LG유플러스",
                revenue: 642421289,
              },
              {
                institute: "웹케시㈜",
                revenue: 534890587,
              },
            ],
          },
        ],
      },
    ],
  },
  status_code: 201,
  timestamp: "2025-10-15T16:54:52.756652",
};
