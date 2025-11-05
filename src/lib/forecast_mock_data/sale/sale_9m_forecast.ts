export const sale_9m_forecast = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "sales",
    forecast_date_range: 9,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-07-01",
      predicted_data: {
        data_for_line_chart: {
          title: "Sales Forecasting",
          description:
            "This is the forecast data for the sales for the next 9 months.",
          chart_type: "line",
          x_label: "Month",
          y_label: "Sales",
          data: [
            {
              month: "2025-11-01",
              predicted_value: 3090167506.0377293,
              upper_bound: 3099750292.0335584,
              lower_bound: 3080600811.375537,
            },
            {
              month: "2025-12-01",
              predicted_value: 3479061801.6055994,
              upper_bound: 3508943835.4606366,
              lower_bound: 3448497031.859455,
            },
            {
              month: "2026-01-01",
              predicted_value: 3323023440.6219926,
              upper_bound: 3376260819.6566396,
              lower_bound: 3263342037.0722513,
            },
            {
              month: "2026-02-01",
              predicted_value: 2682294403.9793043,
              upper_bound: 2759735674.232149,
              lower_bound: 2594303364.4851108,
            },
            {
              month: "2026-03-01",
              predicted_value: 3160546353.193152,
              upper_bound: 3266845047.0951533,
              lower_bound: 3038960257.243657,
            },
            {
              month: "2026-04-01",
              predicted_value: 3035484348.7521486,
              upper_bound: 3179245613.5386815,
              lower_bound: 2877820669.3933144,
            },
            {
              month: "2026-05-01",
              predicted_value: 3722357432.4266267,
              upper_bound: 3904602795.206073,
              lower_bound: 3528312291.4114614,
            },
            {
              month: "2026-06-01",
              predicted_value: 2560711040.7555933,
              upper_bound: 2780995504.966076,
              lower_bound: 2322717316.2078767,
            },
            {
              month: "2026-07-01",
              predicted_value: 3843208519.0775666,
              upper_bound: 4109613749.39731,
              lower_bound: 3565281967.2624145,
            },
          ],
        },
        data_for_table: {
          title: "Sales Forecast Table",
          description:
            "This is the forecast data for the sales for the next 9 months.",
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
            ["July 2026", 3843208519, 50.08, 20.08],
          ],
        },
        model_performance: {
          title: "Model Performance",
          description: "The performance of the model.",
          chart_type: "card",
          data: {
            confidence_score: 59.2,
            risk_level: "Medium",
          },
        },
        trend_analysis: {
          title: "Trend Analysis",
          description: "The trend analysis for forecasted values.",
          chart_type: "card",
          data: {
            trend_direction: "Increase",
            trend_change_percentage: 24.4,
            trend_analysis_summary:
              "The trend is increase with 24.4% change, indicating low conditions.",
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
  timestamp: "2025-11-03T20:59:10.660535",
};
