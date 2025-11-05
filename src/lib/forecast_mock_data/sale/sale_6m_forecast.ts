export const sale_6m_forecast = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "sales",
    forecast_date_range: 6,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-04-01",
      predicted_data: {
        data_for_line_chart: {
          title: "Sales Forecasting",
          description:
            "This is the forecast data for the sales for the next 6 months.",
          chart_type: "line",
          x_label: "Month",
          y_label: "Sales",
          data: [
            {
              month: "2025-11-01",
              predicted_value: 3090167506.0377293,
              upper_bound: 3099215763.0926476,
              lower_bound: 3081204229.8638253,
            },
            {
              month: "2025-12-01",
              predicted_value: 3479061801.6055994,
              upper_bound: 3508546492.2887344,
              lower_bound: 3448539679.7553396,
            },
            {
              month: "2026-01-01",
              predicted_value: 3323023440.6219926,
              upper_bound: 3376311633.4233522,
              lower_bound: 3267574419.5365577,
            },
            {
              month: "2026-02-01",
              predicted_value: 2682294403.9793043,
              upper_bound: 2768165128.2777424,
              lower_bound: 2596723540.189703,
            },
            {
              month: "2026-03-01",
              predicted_value: 3160546353.1931524,
              upper_bound: 3280408514.4513063,
              lower_bound: 3039105696.355599,
            },
            {
              month: "2026-04-01",
              predicted_value: 3035484348.7521486,
              upper_bound: 3199536297.5037336,
              lower_bound: 2878414103.047424,
            },
          ],
        },
        data_for_table: {
          title: "Sales Forecast Table",
          description:
            "This is the forecast data for the sales for the next 6 months.",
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
            ["February 2026", 2682294403, -19.28, 49.33],
            ["March 2026", 3160546353, 17.83, 22],
            ["April 2026", 3035484348, -3.96, -4.04],
          ],
        },
        model_performance: {
          title: "Model Performance",
          description: "The performance of the model.",
          chart_type: "card",
          data: {
            confidence_score: 64.44,
            risk_level: "Medium",
          },
        },
        trend_analysis: {
          title: "Trend Analysis",
          description: "The trend analysis for forecasted values.",
          chart_type: "card",
          data: {
            trend_direction: "Decrease",
            trend_change_percentage: -1.8,
            trend_analysis_summary:
              "The trend is decrease with -1.8% change, indicating medium conditions.",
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
  timestamp: "2025-11-03T20:58:41.830801",
};
