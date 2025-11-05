export const Daily_Data_Report = {
  success: true,
  message: "Report generated successfully",
  data: {
    report_id: "69a79491-253b-46cb-b677-648497c400fe",
    title: "string",
    report_type: "daily",
    start_date: "2023-01-01",
    end_date: "2023-01-31",
    kpi: {
      total_sales: 1930296018,
      total_purchases: 955485757.52,
      profit: 974810260.48,
      profit_margin: 50.5,
    },
    pages: [
      {
        page_id: "4c03327b-c2e2-45de-8d8b-2f7effe752fe",
        page_name: "Daily Report",
        page_number: 1,
        visuals: [
          {
            visual_id: "b19a66e2-53c7-44e5-aaa1-dcf1dcc7fb60",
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
                label: "20230101",
                revenue: "28740970.00",
                spending: "2092922.00",
              },
              {
                label: "20230102",
                revenue: "178362470.00",
                spending: "11063359.00",
              },
              {
                label: "20230103",
                revenue: "3423490.00",
                spending: "7805019.00",
              },
              {
                label: "20230104",
                revenue: "5815800.00",
                spending: "195508464.00",
              },
              {
                label: "20230105",
                revenue: "143053172.00",
                spending: "13798190.00",
              },
              {
                label: "20230106",
                revenue: "97396617.00",
                spending: "3945908.00",
              },
              {
                label: "20230107",
                revenue: "61288.00",
                spending: "1407189.00",
              },
              {
                label: "20230108",
                revenue: "164092.00",
                spending: "180902.00",
              },
              {
                label: "20230109",
                revenue: "34733950.00",
                spending: "9958239.00",
              },
              {
                label: "20230110",
                revenue: "66077191.00",
                spending: "722170.00",
              },
              {
                label: "20230111",
                revenue: "62897963.00",
                spending: "33257578.72",
              },
              {
                label: "20230112",
                revenue: "8596639.00",
                spending: "5672778.00",
              },
              {
                label: "20230113",
                revenue: "78485210.00",
                spending: "391970.00",
              },
              {
                label: "20230114",
                revenue: "1927800.00",
                spending: "1501480.00",
              },
              {
                label: "20230115",
                revenue: "39811678.00",
                spending: "750670.00",
              },
              {
                label: "20230116",
                revenue: "100645750.00",
                spending: "8212905.00",
              },
              {
                label: "20230117",
                revenue: "13968886.00",
                spending: "14807512.00",
              },
              {
                label: "20230118",
                revenue: "33833667.00",
                spending: "5871062.00",
              },
              {
                label: "20230119",
                revenue: "43067037.00",
                spending: "68767890.90",
              },
              {
                label: "20230120",
                revenue: "44584617.00",
                spending: "24999963.00",
              },
              {
                label: "20230121",
                revenue: "130632.00",
                spending: "5057500.00",
              },
              {
                label: "20230122",
                revenue: "64695.00",
                spending: "261700.00",
              },
              {
                label: "20230123",
                revenue: "32160839.00",
                spending: "7231.90",
              },
              {
                label: "20230124",
                revenue: "12264619.00",
                spending: "-1115102.00",
              },
              {
                label: "20230125",
                revenue: "92696368.00",
                spending: "258293541.00",
              },
              {
                label: "20230126",
                revenue: "183986001.00",
                spending: "10114913.00",
              },
              {
                label: "20230127",
                revenue: "77714923.00",
                spending: "29218710.00",
              },
              {
                label: "20230128",
                revenue: "620276.00",
                spending: "948750.00",
              },
              {
                label: "20230129",
                revenue: "255677.00",
                spending: "2391001.00",
              },
              {
                label: "20230130",
                revenue: "238561389.00",
                spending: "31990119.00",
              },
              {
                label: "20230131",
                revenue: "306192312.00",
                spending: "207601222.00",
              },
            ],
          },
          {
            visual_id: "56b64170-e8e3-4fbb-aff2-1b88f0cfc9d7",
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
                purchase_amount: 726800092704.4,
              },
              {
                label: "㈜대한안전기술연구원",
                purchase_amount: 208272431277,
              },
              {
                label: "㈜에이디티캡스 서초지점",
                purchase_amount: 163432458543.96,
              },
              {
                label: "㈜LG유플러스",
                purchase_amount: 8457603311,
              },
              {
                label: "웹케시㈜",
                purchase_amount: 6844989730,
              },
            ],
          },
          {
            visual_id: "55459a70-a952-449a-9307-a3ec17f58cac",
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
                label: "Settled",
                amount: 277184254020,
              },
              {
                label: "Receivables",
                amount: -275253958002,
              },
            ],
          },
          {
            visual_id: "744b328b-c332-4a01-b93d-fa8bf1d3a2b8",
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
                net_profit: 1000651641,
                net_loss: 0,
              },
              {
                label: "회사설정매출01",
                net_profit: 462291250,
                net_loss: 0,
              },
              {
                label: "매입",
                net_profit: 450304310,
                net_loss: 0,
              },
              {
                label: "급여",
                net_profit: 357850211,
                net_loss: 0,
              },
              {
                label: "회사설정매출02",
                net_profit: 163113356,
                net_loss: 0,
              },
              {
                label: "지원금수익",
                net_profit: 0,
                net_loss: 11300000,
              },
              {
                label: "잡이익",
                net_profit: 0,
                net_loss: 1983000,
              },
              {
                label: "이자수익",
                net_profit: 0,
                net_loss: 217322,
              },
              {
                label: "매입할인",
                net_profit: 0,
                net_loss: 202209,
              },
            ],
          },
          {
            visual_id: "753edeb4-bd09-43d3-b6d4-e6d40e78d85f",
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
                amount: 1930296018,
              },
              {
                label: "Purchases",
                amount: -955485757.52,
              },
              {
                label: "Operational Expenses",
                amount: -3880962798,
              },
              {
                label: "Taxes",
                amount: -79016760,
              },
              {
                label: "Other Income",
                amount: 0,
              },
              {
                label: "Net Profit",
                amount: -2985169297.52,
              },
            ],
          },
          {
            visual_id: "6cd6a1ee-9c26-44d1-8db8-3f2e2e1e3044",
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
                label: "20230101",
                supply: 1902657,
                tax: 190265,
              },
              {
                label: "20230102",
                supply: 9740548,
                tax: 966811,
              },
              {
                label: "20230103",
                supply: 6531533,
                tax: 556586,
              },
              {
                label: "20230104",
                supply: 177272244,
                tax: 17727220,
              },
              {
                label: "20230105",
                supply: 12995446,
                tax: 369544,
              },
              {
                label: "20230106",
                supply: 3149005,
                tax: 314903,
              },
              {
                label: "20230107",
                supply: 893627,
                tax: 89362,
              },
              {
                label: "20230108",
                supply: 164458,
                tax: 16444,
              },
              {
                label: "20230109",
                supply: 8351809,
                tax: 819730,
              },
              {
                label: "20230110",
                supply: -668300,
                tax: -66830,
              },
              {
                label: "20230111",
                supply: 29726747,
                tax: 2806732,
              },
              {
                label: "20230112",
                supply: 4435491,
                tax: 443287,
              },
              {
                label: "20230113",
                supply: -58747,
                tax: -25883,
              },
              {
                label: "20230114",
                supply: 912981,
                tax: 91299,
              },
              {
                label: "20230115",
                supply: 682427,
                tax: 68243,
              },
              {
                label: "20230116",
                supply: 7272553,
                tax: 300152,
              },
              {
                label: "20230117",
                supply: 13030065,
                tax: 1224447,
              },
              {
                label: "20230118",
                supply: 5103246,
                tax: 410316,
              },
              {
                label: "20230119",
                supply: 61679193,
                tax: 6167898,
              },
              {
                label: "20230120",
                supply: 22512437,
                tax: 2246626,
              },
              {
                label: "20230121",
                supply: 4371727,
                tax: 437173,
              },
              {
                label: "20230122",
                supply: 243819,
                tax: 17881,
              },
              {
                label: "20230123",
                supply: 6576,
                tax: 656,
              },
              {
                label: "20230124",
                supply: -1375457,
                tax: -137545,
              },
              {
                label: "20230125",
                supply: 227157723,
                tax: 22637584,
              },
              {
                label: "20230126",
                supply: 6155850,
                tax: 615583,
              },
              {
                label: "20230127",
                supply: 26220838,
                tax: 2612072,
              },
              {
                label: "20230128",
                supply: 623772,
                tax: 62378,
              },
              {
                label: "20230129",
                supply: 2173637,
                tax: 217364,
              },
              {
                label: "20230130",
                supply: 24001146,
                tax: 2229974,
              },
              {
                label: "20230131",
                supply: 176491524,
                tax: 15606488,
              },
            ],
          },
          {
            visual_id: "31fc15fd-e5ca-4912-a48a-de906605e4b6",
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
                value: 37.46,
              },
              {
                label: "㈜LG유플러스",
                value: 30.73,
              },
              {
                label: "㈜대한안전기술연구원",
                value: 17.65,
              },
              {
                label: "Others",
                value: 14.16,
              },
            ],
          },
          {
            visual_id: "979b299c-bdca-45d8-a19a-f46f6e479312",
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
                value: 49.72,
              },
              {
                label: "Unpaid",
                value: 50.28,
              },
            ],
          },
          {
            visual_id: "53d7357f-56cc-4347-acbf-74ca749c97e0",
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
                outstanding: 11561209323,
              },
              {
                supplier: "웹케시㈜",
                outstanding: 592188907,
              },
              {
                supplier: "㈜LG유플러스",
                outstanding: -5953230132,
              },
              {
                supplier: "㈜대한안전기술연구원",
                outstanding: -79553726701,
              },
              {
                supplier: "㈜에이디티캡스 서초지점",
                outstanding: -998655232364,
              },
            ],
          },
          {
            visual_id: "75f0dd69-39cb-420c-b4c5-53eea09ff04e",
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
                revenue: 723100296,
              },
              {
                institute: "㈜LG유플러스",
                revenue: 593139816,
              },
              {
                institute: "㈜대한안전기술연구원",
                revenue: 340669687,
              },
              {
                institute: "㈜LG유플러스",
                revenue: 177866905,
              },
              {
                institute: "웹케시㈜",
                revenue: 95519314,
              },
            ],
          },
        ],
      },
    ],
  },
  status_code: 201,
  timestamp: "2025-10-15T17:05:35.217970",
};
