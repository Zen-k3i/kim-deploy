export const multiple_line_chart_data: MultipleLineChartDataTypes = {
  visual_id: "348eb0ba-ddbb-4877-92ef-8d7821007488",
  title: "Revenue vs Spending",
  description: "Line chart showing total revenue vs purchase spending",
  chart_type: "multiple_line",
  x_label: "Period",
  y_label: "Amount",
  layout: {
    h: 4,
    w: 12,
    x: 0,
    y: 0,
  },
  data: [
    {
      label: "20230201",
      revenue: 280109955.0,
      spending: 138465583.0,
    },
    {
      label: "20230202",
      revenue: 280109955.0,
      spending: 138465583.0,
    },
    {
      label: "20230203",
      revenue: 280109955.0,
      spending: 138465583.0,
    },
    {
      label: "20230204",
      revenue: 280109955.0,
      spending: 138465583.0,
    },
  ],
};

export interface MultipleLineChartDataTypes {
  visual_id: string;
  title: string;
  description: string;
  chart_type: string;
  x_label: string;
  y_label: string;
  layout: {
    h: number;
    w: number;
    x: number;
    y: number;
  };
  data: {
    label: string;
    revenue: number;
    spending: number;
  }[];
}

export const top_10_suppliers_by_purchase_amount_bar_chart_data: BarChartDataTypes =
  {
    visual_id: "aa10ff85-f26b-4710-8b68-1c612acb9f10",
    title: "Top 10 Suppliers by Purchase Amount",
    description: "Top 10 suppliers ranked by total purchase spending",
    chart_type: "bar",
    x_label: "Supplier",
    y_label: "Amount",
    layout: {
      h: 4,
      w: 12,
      x: 0,
      y: 4,
    },
    data: [
      {
        label: "㈜LG유플러스",
        purchase_amount: 569960481407.44,
      },
      {
        label: "㈜대한안전기술연구원",
        purchase_amount: 290583426240,
      },
      {
        label: "㈜LG유플러스",
        purchase_amount: 209512033789,
      },
      {
        label: "㈜에이디티캡스 서초지점",
        purchase_amount: 196982547449.54,
      },
      {
        label: "웹케시㈜",
        purchase_amount: 19271441440,
      },
    ],
  };

export interface BarChartDataTypes {
  visual_id: string;
  title: string;
  description: string;
  chart_type: string;
  x_label: string;
  y_label: string;
  layout: {
    h: number;
    w: number;
    x: number;
    y: number;
  };
  data: {
    label: string;
    purchase_amount: number;
  }[];
}

export const compare_bar_chart_data: CompareBarSettlementReceivablesChartDataTypes =
  {
    visual_id: "bbc788eb-85c8-448e-b35e-d89943842e9b",
    title: "Settlement vs Receivables",
    description: "Comparison between settled and outstanding sales",
    chart_type: "compare_bar",
    x_label: "",
    y_label: "",
    layout: {
      h: 4,
      w: 12,
      x: 0,
      y: 8,
    },

    data: [
      {
        label: "202301",
        settled: 7184254020,
        receivables: 5253958002,
      },
      {
        label: "202302",
        settled: 6184254020,
        receivables: 4184254020,
      },
    ],
  };

export interface CompareBarSettlementReceivablesChartDataTypes {
  visual_id: string;
  title: string;
  description: string;
  chart_type: string;
  x_label: string;
  y_label: string;
  layout: {
    h: number;
    w: number;
    x: number;
    y: number;
  };
  data: {
    label: string;
    settled: number;
    receivables: number;
  }[];
}

export const usage_profit_loss_chart_data: UsageProfitLossChartDataTypes = {
  visual_id: "d58af90a-08ba-46e3-960c-652c93539e34",
  title: "Top 5 Usage: Net Profit vs Net Loss",
  description: "Top 5 usages ranked by profit/loss performance",
  chart_type: "compare_bar",
  x_label: "Usage",
  y_label: "Amount",
  layout: {
    h: 4,
    w: 12,
    x: 0,
    y: 12,
  },

  data: [
    {
      label: "매출",
      net_profit: 675769941,
      net_loss: 0,
    },
    {
      label: "회사설정매출02",
      net_profit: 533951696,
      net_loss: 0,
    },
  ],
};

export interface UsageProfitLossChartDataTypes {
  visual_id: string;
  title: string;
  description: string;
  chart_type: string;
  x_label: string;
  y_label: string;
  layout: {
    h: number;
    w: number;
    x: number;
    y: number;
  };
  data: {
    label: string;
    net_profit: number;
    net_loss: number;
  }[];
}

export const waterfall_net_profit: WaterfallChartDataTypes = {
  visual_id: "0d0361e0-801d-4c30-bfa1-d9cbe1ab73f5",
  title: "Revenue to Net Profit Waterfall",
  description:
    "Shows how total revenue flows through purchases, expenses, taxes to net profit",
  chart_type: "waterfall",
  x_label: "Component",
  y_label: "Amount",
  layout: {
    h: 6,
    w: 12,
    x: 0,
    y: 24,
  },
  data: [
    {
      label: "Revenue",
      amount: 1903548377,
    },
    {
      label: "Purchases",
      amount: -1127518932.77,
    },
    {
      label: "Operational Expenses",
      amount: -3009104470,
    },
    {
      label: "Taxes",
      amount: -87311067,
    },
    {
      label: "Other Income",
      amount: 0,
    },
    {
      label: "Net Profit",
      amount: -2320386092.77,
    },
  ],
};

export interface WaterfallChartDataTypes {
  visual_id: string;
  title: string;
  description: string;
  chart_type: string;
  x_label: string;
  y_label: string;
  layout: {
    h: number;
    w: number;
    x: number;
    y: number;
  };
  data: {
    label: string;
    amount: number;
  }[];
}

export const supply_tax_chart_data: StackedBarChartDataTypes = {
  visual_id: "d7978477-c485-4d2f-a401-0181bfc699b8",
  title: "Supply vs Tax",
  description: "Stacked bar showing supply amount and related taxes",
  chart_type: "stacked_bar",
  x_label: "Period",
  y_label: "Amount",
  layout: {
    h: 4,
    w: 12,
    x: 0,
    y: 16,
  },
  data: [
    {
      label: "20230201",
      supply: 380782903,
      tax: 25528942,
    },
    {
      label: "20230202",
      supply: 67516409,
      tax: 873975,
    },
  ],
};

export interface StackedBarChartDataTypes {
  visual_id: string;
  title: string;
  description: string;
  chart_type: string;
  x_label: string;
  y_label: string;
  layout: {
    h: number;
    w: number;
    x: number;
    y: number;
  };
  data: {
    label: string;
    supply: number;
    tax: number;
  }[];
}

export const customer_sales_distribution_pie_chart_data: PieChartDataTypes = {
  visual_id: "2dcd0859-1e10-4a5d-889b-5df4f997208e",
  title: "Customer Sales Distribution",
  description: "Percentage share of sales by top customers and others",
  chart_type: "pie",
  layout: {
    h: 4,
    w: 6,
    x: 0,
    y: 20,
  },
  x_label: "Customer",
  y_label: "Amount",
  data: [
    {
      label: "㈜에이디티캡스 서초지점",
      value: 55.69,
    },
    {
      label: "㈜대한안전기술연구원",
      value: 18.36,
    },
    {
      label: "㈜LG유플러스",
      value: 15.45,
    },
    {
      label: "Others",
      value: 10.5,
    },
  ],
};

export interface PieChartDataTypes {
  visual_id: string;
  title: string;
  description: string;
  chart_type: string;
  x_label: string;
  y_label: string;
  layout: {
    h: number;
    w: number;
    x: number;
    y: number;
  };
  data: {
    label: string;
    value: number;
  }[];
}

export const payment_status_paid_vs_unpaid_donut_chart_data: PieChartDataTypes =
  {
    visual_id: "25d8bed5-f9f5-4f21-a4b6-c8daafff8e73",
    title: "Payment Status (Paid vs Unpaid)",
    description: "Percentage of paid vs unpaid purchases",
    chart_type: "donut",
    x_label: "Payment Status",
    y_label: "Amount",
    layout: {
      h: 4,
      w: 6,
      x: 6,
      y: 20,
    },
    data: [
      {
        label: "Paid",
        value: 48.62,
      },
      {
        label: "Unpaid",
        value: 51.38,
      },
    ],
  };

export const top_10_suppliers_with_institute_by_outstanding_unpaid_table_data: TableDataTypes =
  {
    visualization_data: {
      visual_id: "25d8bed5-f9f5-4f21-a4b6-c8daafff8e73",
      title: "Top 10 Sales by Customers in 2023",
      description: "",
      chart_type: "table",
      columns: ["Customer", "Company", "Sales Amount"],
      rows: [
        ["테스트기업5", "SK 주식회사", 310789054],
        ["테스트기업5", "GREEN CLIMATE FUND", 155206600],
        ["테스트기업5", "메리츠화재해상보험주식회사", 125400000],
        ["테스트기업5", "주식회사 케이삼흥", 10857000],
        ["테스트기업5", "한국기업데이터(주)", 9669000],
        ["테스트기업5", "삼성전자(주)", 6899442],
        ["테스트기업5", "(주) 컴투스", 6668200],
        ["테스트기업5", "에스케이피아이씨글로벌㈜", 6314000],
      ],
    },
  };
export interface TableDataTypes {
  visualization_data: {
    visual_id: string;
    title: string;
    description: string;
    chart_type: string;
    columns: string[];
    rows: (string | number)[][];
  };
}
