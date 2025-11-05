export const purchase_3m_forecast = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "purchases",
    forecast_date_range: 3,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-01-01",
      predicted_data: {
        data_for_line_chart: {
          title: "Purchases Forecasting",
          description:
            "This is the forecast data for the purchases for the next 3 months.",
          chart_type: "line",
          x_label: "Month",
          y_label: "Sales",
          data: [
            {
              month: "2025-11-01",
              predicted_value: 920334936.2269839,
              upper_bound: 1117078080.0104167,
              lower_bound: 742134451.1029391,
            },
            {
              month: "2025-12-01",
              predicted_value: 602641343.0066072,
              upper_bound: 803310962.7858393,
              lower_bound: 423676388.8139803,
            },
            {
              month: "2026-01-01",
              predicted_value: 480634681.42662317,
              upper_bound: 661978289.3192164,
              lower_bound: 293135895.5056445,
            },
          ],
        },
        data_for_table: {
          title: "Purchases Forecast Table",
          description:
            "This is the forecast data for the purchases for the next 3 months.",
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
          ],
        },
        model_performance: {
          title: "Model Performance",
          description: "The performance of the model.",
          chart_type: "card",
          data: {
            confidence_score: 77.21,
            risk_level: "Low",
          },
        },
        trend_analysis: {
          title: "Trend Analysis",
          description: "The trend analysis for forecasted values.",
          chart_type: "card",
          data: {
            trend_direction: "Decrease",
            trend_change_percentage: -47.8,
            trend_analysis_summary:
              "The trend is decrease with -47.8% change, indicating high conditions.",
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
  timestamp: "2025-11-03T21:11:28.461866",
};
