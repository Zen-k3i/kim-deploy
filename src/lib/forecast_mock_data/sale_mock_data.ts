export const sales_forecast_response = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "sales",
    forecast_date_range: 3,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-02-01",
      predicted_data: {
        data_for_line_chart: {
          visual_id: "64ff79b0-966e-4f1f-80ee-ece9446f9490",
          title: "Sales Forecast Line Chart",
          description:
            "This is the forecast data for the sales for the next 3 months.",
          chart_type: "line",
          x_label: "Month",
          y_label: "Sales",
          layout: {
            h: 4,
            w: 6,
            x: 0,
            y: 0,
          },
          data: [
            {
              month: "2025-12-01",
              predicted_value: 3090167506.0377293,
              upper_bound: 3599969475.6139174,
              lower_bound: 2680640251.864303,
            },
            {
              month: "2026-01-01",
              predicted_value: 2790167506.0377293,
              upper_bound: 3299969475.6139174,
              lower_bound: 2380640251.864303,
            },
            {
              month: "2026-02-01",
              predicted_value: 2490167506.0377293,
              upper_bound: 2999969475.6139174,
              lower_bound: 2080640251.864303,
            },
          ],
        },
        data_for_table: {
          visual_id: "7eaccb7c-d62c-4012-9167-70b042a46400",
          title: "Sales Forecast Table",
          description:
            "This is the forecast data for the sales for the next 3 months.",
          chart_type: "table",
          layout: {
            h: 4,
            w: 6,
            x: 0,
            y: 0,
          },
          columns: [
            "Month",
            "Forecast Value",
            "Percentage Change",
            "YoY Growth",
          ],
          rows: [
            ["December 2025", 3479061801, 12.58, 10.69],
            ["January 2026", 3323023440, -4.49, 15.75],
            ["February 2026", 2682294403, -19.28, 49.33],
          ],
        },
        model_performance: {
          visual_id: "3e96ccf4-0168-40e8-803f-fb21d3b60535",
          title: "Model Performance",
          description: "The performance of the model.",
          chart_type: "card",
          layout: {
            h: 4,
            w: 6,
            x: 0,
            y: 0,
          },
          data: {
            confidence_score: 68.94,
            risk_level: "Medium",
          },
        },
        trend_analysis: {
          visual_id: "c55998df-ab29-4738-8913-dc0f47621ccb",
          title: "Trend Analysis",
          description: "The trend analysis for forecasted values.",
          chart_type: "card",
          layout: {
            h: 4,
            w: 6,
            x: 0,
            y: 0,
          },
          data: {
            trend_direction: "Decrease",
            trend_change_percentage: -13.2,
            trend_analysis_summary:
              "The trend is decrease with -13.2% change, indicating high conditions.",
          },
        },
        key_drivers: {
          visual_id: "1c39a7ba-add5-4c57-ba1e-49bab03312ea",
          title: "Key Drivers",
          description: "The key drivers for the forecasted values.",
          chart_type: "card",
          layout: {
            h: 4,
            w: 6,
            x: 0,
            y: 0,
          },
          data: [
            {
              key_driver_name: "Decreasing Demand",
              key_driver_description:
                "Forecast indicates a downward trend (-13.2%), possibly due to weaker seasonal performance or reduced market activity.",
            },
            {
              key_driver_name: "Moderate Forecast Reliability",
              key_driver_description:
                "The confidence score of 68.9% indicates fairly consistent but not fully stable forecasts.",
            },
            {
              key_driver_name: "Competitive Pressure",
              key_driver_description:
                "Increased competition or reduced seasonal demand may be contributing to the observed decrease.",
            },
          ],
        },
      },
    },
  },
  status_code: 200,
  timestamp: "2025-11-01T02:53:58.944639",
};
