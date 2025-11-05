export const purchase_6m_forecast = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "purchases",
    forecast_date_range: 6,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-04-01",
      predicted_data: {
        data_for_line_chart: {
          title: "Purchases Forecasting",
          description:
            "This is the forecast data for the purchases for the next 6 months.",
          chart_type: "line",
          x_label: "Month",
          y_label: "Sales",
          data: [
            {
              month: "2025-11-01",
              predicted_value: 920334936.2269839,
              upper_bound: 1089756539.1302862,
              lower_bound: 754537958.8665982,
            },
            {
              month: "2025-12-01",
              predicted_value: 602641343.0066072,
              upper_bound: 772763384.7596514,
              lower_bound: 410217950.5432454,
            },
            {
              month: "2026-01-01",
              predicted_value: 480634681.42662305,
              upper_bound: 668392872.8393171,
              lower_bound: 297500279.930052,
            },
            {
              month: "2026-02-01",
              predicted_value: 385498047.50390834,
              upper_bound: 564990192.5983924,
              lower_bound: 201086060.51041305,
            },
            {
              month: "2026-03-01",
              predicted_value: 424063647.3823381,
              upper_bound: 604315874.0526705,
              lower_bound: 229607849.05940646,
            },
            {
              month: "2026-04-01",
              predicted_value: 295881548.5306533,
              upper_bound: 505947929.3041731,
              lower_bound: 115097671.31145486,
            },
          ],
        },
        data_for_table: {
          title: "Purchases Forecast Table",
          description:
            "This is the forecast data for the purchases for the next 6 months.",
          chart_type: "table",
          columns: [
            "Month",
            "Forecast Value",
            "Percentage Change",
            "YoY Growth",
          ],
          rows: [
            ["November 2025", 920334936, 66.25, -50.72],
            ["December 2025", 602641343, -34.52, -52.06],
            ["January 2026", 480634681, -20.25, -53.95],
            ["February 2026", 385498047, -19.79, -46.23],
            ["March 2026", 424063647, 10, -62.11],
            ["April 2026", 295881548, -30.23, -65.52],
          ],
        },
        model_performance: {
          title: "Model Performance",
          description: "The performance of the model.",
          chart_type: "card",
          data: {
            confidence_score: 74.29,
            risk_level: "Medium",
          },
        },
        trend_analysis: {
          title: "Trend Analysis",
          description: "The trend analysis for forecasted values.",
          chart_type: "card",
          data: {
            trend_direction: "Decrease",
            trend_change_percentage: -67.9,
            trend_analysis_summary:
              "The trend is decrease with -67.9% change, indicating high conditions.",
          },
        },
        key_drivers: {
          title: "Key Drivers",
          description: "The key drivers for the forecasted values.",
          chart_type: "card",
          data: {
            data: [
              {
                key_driver_name: "Long-Term Purchases Direction",
                key_driver_description:
                  "The forecast is driven entirely by a clear long-term trend, so planning should prioritize sustained strategy over short-term seasonal effects.",
              },
              {
                key_driver_name: "Seasonal Variations",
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
  timestamp: "2025-11-03T21:12:07.873142",
};
