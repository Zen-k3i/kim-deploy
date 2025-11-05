export const sale_3m_forecast = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "sales",
    forecast_date_range: 3,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-01-01",
      predicted_data: {
        data_for_line_chart: {
          title: "Sales Forecasting",
          description:
            "This is the forecast data for the sales for the next 3 months.",
          chart_type: "line",
          x_label: "Month",
          y_label: "Sales",
          data: [
            {
              month: "2025-11-01",
              predicted_value: 2890167506.0377297,
              upper_bound: 3400056840.7275457,
              lower_bound: 2580917683.065272,
            },
            {
              month: "2025-12-01",
              predicted_value: 3479061801.6056,
              upper_bound: 3707832640.9702735,
              lower_bound: 3050868176.065689,
            },
            {
              month: "2026-01-01",
              predicted_value: 2923023440.621993,
              upper_bound: 3377740236.3685484,
              lower_bound: 2672559580.7253423,
            },
          ],
        },
        data_for_table: {
          title: "Sales Forecast Table",
          description:
            "This is the forecast data for the sales for the next 3 months.",
          chart_type: "table",
          columns: [
            "Month",
            "Forecast Value",
            "Percentage Change",
            "YoY Growth",
          ],
          rows: [
            ["November 2025", 3090167506, 24.62, 9.67],
            ["December 2025", 3479061801, 12.58, 10.69],
            ["January 2026", 3323023440, -4.49, 15.75],
          ],
        },
        model_performance: {
          title: "Model Performance",
          description: "The performance of the model.",
          chart_type: "card",
          data: {
            confidence_score: 70.24,
            risk_level: "Medium",
          },
        },
        trend_analysis: {
          title: "Trend Analysis",
          description: "The trend analysis for forecasted values.",
          chart_type: "card",
          data: {
            trend_direction: "Increase",
            trend_change_percentage: 7.5,
            trend_analysis_summary:
              "The trend is increase with 7.5% change, indicating high conditions.",
          },
        },
        key_drivers: {
          title: "Key Drivers",
          description: "The key drivers for the forecasted values.",
          chart_type: "card",
          data: {
            data: [
              {
                key_driver_name: "Long-Term Sales Direction",
                key_driver_description:
                  "The forecast is driven entirely by a clear long-term trend, so planning should prioritize sustained strategy over short-term seasonal effects.",
              },
              {
                key_driver_name: "Focus on Long-Term Strategy",
                key_driver_description:
                  "Seasonal patterns are minimal, suggesting that seasonal effects are not significant in this forecast.",
              },
            ],
          },
        },
      },
    },
  },
  status_code: 200,
  timestamp: "2025-11-03T20:57:44.917450",
};
