export const purchases_forecast_response = {
  success: true,
  message: "Forecast generated successfully",
  data: {
    user_id: "2301bfe7-eb64-4b64-9fff-8390aa5526ad",
    forecast_type: "purchases",
    forecast_date_range: 3,
    forecast_data: {
      start_date: "2025-11-01",
      end_date: "2026-02-01",
      predicted_data: {
        data_for_line_chart: {
          visual_id: "61bba2d3-aad4-4e27-a1a0-60738fb3ce95",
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
              predicted_value: 602641343.0066072,
              upper_bound: 784159774.694061,
              lower_bound: 424702873.007954,
            },
            {
              month: "2026-01-01",
              predicted_value: 480634681.42662305,
              upper_bound: 655784621.3877555,
              lower_bound: 295626539.09787416,
            },
            {
              month: "2026-02-01",
              predicted_value: 385498047.50390834,
              upper_bound: 583498128.9368927,
              lower_bound: 200634044.81296337,
            },
          ],
        },
        data_for_table: {
          visual_id: "50b11c74-99fa-4a5d-8b37-81b7fca8e88a",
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
            ["December 2025", 602641343, -34.52, -52.06],
            ["January 2026", 480634681, -20.25, -53.95],
            ["February 2026", 385498047, -19.79, -46.23],
          ],
        },
        model_performance: {
          visual_id: "0717d6fe-330c-4c22-b9cc-f110c9779b5e",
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
            confidence_score: 75.59,
            risk_level: "Low",
          },
        },
        trend_analysis: {
          visual_id: "60177b4b-ee7d-45e0-9630-5c374d9de1f9",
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
            trend_change_percentage: -58.1,
            trend_analysis_summary:
              "The trend is decrease with -58.1% change, indicating high conditions.",
          },
        },
        key_drivers: {
          visual_id: "49b977d0-90a4-4656-8085-c32f14f2e1eb",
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
                "Forecast indicates a downward trend (-58.1%), possibly due to weaker seasonal performance or reduced market activity.",
            },
            {
              key_driver_name: "Moderate Forecast Reliability",
              key_driver_description:
                "The confidence score of 75.6% indicates fairly consistent but not fully stable forecasts.",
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
  timestamp: "2025-11-01T02:52:51.511785",
};
