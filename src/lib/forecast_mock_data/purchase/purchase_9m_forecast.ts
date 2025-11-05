export const purchase_9m_forecast = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "purchases",
    forecast_date_range: 9,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-07-01",
      predicted_data: {
        data_for_line_chart: {
          title: "Purchases Forecasting",
          description:
            "This is the forecast data for the purchases for the next 9 months.",
          chart_type: "line",
          x_label: "Month",
          y_label: "Sales",
          data: [
            {
              month: "2025-11-01",
              predicted_value: 920334936.2269839,
              upper_bound: 1094410039.1652164,
              lower_bound: 729856010.4850385,
            },
            {
              month: "2025-12-01",
              predicted_value: 602641343.0066072,
              upper_bound: 770174654.8615468,
              lower_bound: 420526843.03310436,
            },
            {
              month: "2026-01-01",
              predicted_value: 480634681.42662305,
              upper_bound: 665251481.0769756,
              lower_bound: 292164238.0750891,
            },
            {
              month: "2026-02-01",
              predicted_value: 385498047.50390834,
              upper_bound: 573856601.8449394,
              lower_bound: 193462993.9025674,
            },
            {
              month: "2026-03-01",
              predicted_value: 424063647.382338,
              upper_bound: 612938286.561061,
              lower_bound: 239898110.65626806,
            },
            {
              month: "2026-04-01",
              predicted_value: 295881548.53065324,
              upper_bound: 493589630.36720175,
              lower_bound: 106516472.35215805,
            },
            {
              month: "2026-05-01",
              predicted_value: 271008109.935944,
              upper_bound: 472239986.9827675,
              lower_bound: 78156971.01644114,
            },
            {
              month: "2026-06-01",
              predicted_value: 166312759.0571262,
              upper_bound: 368377740.48488045,
              lower_bound: -35774831.53981558,
            },
            {
              month: "2026-07-01",
              predicted_value: 230501376.02454433,
              upper_bound: 457926829.1732991,
              lower_bound: -10503600.040146368,
            },
          ],
        },
        data_for_table: {
          title: "Purchases Forecast Table",
          description:
            "This is the forecast data for the purchases for the next 9 months.",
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
            ["May 2026", 271008109, -8.41, -72.19],
            ["June 2026", 166312759, -38.63, -67.98],
            ["July 2026", 230501376, 38.6, -60.22],
          ],
        },
        model_performance: {
          title: "Model Performance",
          description: "The performance of the model.",
          chart_type: "card",
          data: {
            confidence_score: 70.49,
            risk_level: "Medium",
          },
        },
        trend_analysis: {
          title: "Trend Analysis",
          description: "The trend analysis for forecasted values.",
          chart_type: "card",
          data: {
            trend_direction: "Decrease",
            trend_change_percentage: -75,
            trend_analysis_summary:
              "The trend is decrease with -75.0% change, indicating high conditions.",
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
                key_driver_name: "Single Primary Driver",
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
  timestamp: "2025-11-03T21:12:33.862004",
};
