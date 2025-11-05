export const sale_12m_forecast = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "sales",
    forecast_date_range: 12,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-10-01",
      predicted_data: {
        data_for_line_chart: {
          title: "Sales Forecasting",
          description:
            "This is the forecast data for the sales for the next 12 months.",
          chart_type: "line",
          x_label: "Month",
          y_label: "Sales",
          data: [
            {
              month: "2025-11-01",
              predicted_value: 3090167506.0377293,
              upper_bound: 3099086322.9747257,
              lower_bound: 3081287204.963363,
            },
            {
              month: "2025-12-01",
              predicted_value: 3479061801.6055994,
              upper_bound: 3506332903.3789186,
              lower_bound: 3451649433.4178095,
            },
            {
              month: "2026-01-01",
              predicted_value: 3323023440.6219926,
              upper_bound: 3371862084.026073,
              lower_bound: 3270783861.735034,
            },
            {
              month: "2026-02-01",
              predicted_value: 2682294403.9793043,
              upper_bound: 2759955151.4475946,
              lower_bound: 2604372852.4197044,
            },
            {
              month: "2026-03-01",
              predicted_value: 3160546353.193152,
              upper_bound: 3271388343.423661,
              lower_bound: 3049771958.2631516,
            },
            {
              month: "2026-04-01",
              predicted_value: 3035484348.7521486,
              upper_bound: 3177254778.7542987,
              lower_bound: 2889341407.840689,
            },
            {
              month: "2026-05-01",
              predicted_value: 3722357432.4266267,
              upper_bound: 3901743763.2062736,
              lower_bound: 3538676209.1848907,
            },
            {
              month: "2026-06-01",
              predicted_value: 2560711040.7555933,
              upper_bound: 2779603691.8941197,
              lower_bound: 2340892615.0567713,
            },
            {
              month: "2026-07-01",
              predicted_value: 3843208519.077567,
              upper_bound: 4104767844.320995,
              lower_bound: 3584114620.85503,
            },
            {
              month: "2026-08-01",
              predicted_value: 3098751422.2084327,
              upper_bound: 3395255064.3781343,
              lower_bound: 2796845851.759294,
            },
            {
              month: "2026-09-01",
              predicted_value: 2675877357.0602775,
              upper_bound: 3025377655.909291,
              lower_bound: 2332269574.408208,
            },
            {
              month: "2026-10-01",
              predicted_value: 2857148923.2483535,
              upper_bound: 3253266049.6395435,
              lower_bound: 2473952660.886511,
            },
          ],
        },
        data_for_table: {
          title: "Sales Forecast Table",
          description:
            "This is the forecast data for the sales for the next 12 months.",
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
            ["May 2026", 3722357432, 22.63, -14.6],
            ["June 2026", 2560711040, -31.21, 17.6],
            ["July 2026", 3843208519, 50.08, 20.2],
            ["August 2026", 3098751422, -19.37, 14.56],
            ["September 2026", 2675877357, -13.65, 16.19],
            ["October 2026", 2857148923, 6.77, 10.28],
          ],
        },
        model_performance: {
          title: "Model Performance",
          description: "The performance of the model.",
          chart_type: "card",
          data: {
            confidence_score: 63.74,
            risk_level: "Medium",
          },
        },
        trend_analysis: {
          title: "Trend Analysis",
          description: "The trend analysis for forecasted values.",
          chart_type: "card",
          data: {
            trend_direction: "Decrease",
            trend_change_percentage: -7.5,
            trend_analysis_summary:
              "The trend is decrease with -7.5% change, indicating medium conditions.",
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
                key_driver_name: "End-of-Year Slowdown",
                key_driver_description:
                  "Seasonal patterns are minimal, suggesting that seasonal effects are not significant in this forecast.",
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
  timestamp: "2025-11-03T20:59:41.452538",
};
