export const purchase_3m_forecast = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "purchases",
    forecast_date_range: 12,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-10-01",
      predicted_data: {
        data_for_line_chart: {
          title: "Purchases Forecasting",
          description:
            "This is the forecast data for the purchases for the next 12 months.",
          chart_type: "line",
          x_label: "Month",
          y_label: "Sales",
          data: [
            {
              month: "2025-11-01",
              predicted_value: 920334936.2269839,
              upper_bound: 1107491975.0629933,
              lower_bound: 748800443.1121368,
            },
            {
              month: "2025-12-01",
              predicted_value: 602641343.0066072,
              upper_bound: 781269482.0718354,
              lower_bound: 416225850.64617294,
            },
            {
              month: "2026-01-01",
              predicted_value: 480634681.42662305,
              upper_bound: 662527455.9323208,
              lower_bound: 294329659.1992048,
            },
            {
              month: "2026-02-01",
              predicted_value: 385498047.50390834,
              upper_bound: 569524868.6892257,
              lower_bound: 203204675.8717645,
            },
            {
              month: "2026-03-01",
              predicted_value: 424063647.382338,
              upper_bound: 612903608.6236187,
              lower_bound: 227099153.76073706,
            },
            {
              month: "2026-04-01",
              predicted_value: 295881548.53065324,
              upper_bound: 486119472.1883219,
              lower_bound: 108862326.67512985,
            },
            {
              month: "2026-05-01",
              predicted_value: 271008109.935944,
              upper_bound: 462800459.1841531,
              lower_bound: 72544457.29130384,
            },
            {
              month: "2026-06-01",
              predicted_value: 166312759.0571262,
              upper_bound: 370100616.7435165,
              lower_bound: -26672705.824408766,
            },
            {
              month: "2026-07-01",
              predicted_value: 230501376.02454433,
              upper_bound: 466102569.50807434,
              lower_bound: -1330396.3721948878,
            },
            {
              month: "2026-08-01",
              predicted_value: 156795698.23222896,
              upper_bound: 396761489.97809815,
              lower_bound: -73431158.51859793,
            },
            {
              month: "2026-09-01",
              predicted_value: 76125140.27475312,
              upper_bound: 303105724.8443196,
              lower_bound: -163109443.43134964,
            },
            {
              month: "2026-10-01",
              predicted_value: 43628702.816138215,
              upper_bound: 301977361.5949304,
              lower_bound: -187820674.21780503,
            },
          ],
        },
        data_for_table: {
          title: "Purchases Forecast Table",
          description:
            "This is the forecast data for the purchases for the next 12 months.",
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
            ["August 2026", 156795698, -31.98, -67.98],
            ["September 2026", 76125140, -51.45, -57.98],
            ["October 2026", 43628702, -42.69, -64.28],
          ],
        },
        model_performance: {
          title: "Model Performance",
          description: "The performance of the model.",
          chart_type: "card",
          data: {
            confidence_score: 65.25,
            risk_level: "Medium",
          },
        },
        trend_analysis: {
          title: "Trend Analysis",
          description: "The trend analysis for forecasted values.",
          chart_type: "card",
          data: {
            trend_direction: "Decrease",
            trend_change_percentage: -95.3,
            trend_analysis_summary:
              "The trend is decrease with -95.3% change, indicating high conditions.",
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
              {
                key_driver_name: "Strong End-of-Year Performance",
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
  timestamp: "2025-11-03T21:13:03.281633",
};
