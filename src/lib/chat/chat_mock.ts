// chat_mock.ts
import type { ChatMessage } from "@/types/chat";

// ------------------------------
// Mock AI responses
// ------------------------------
export type MockChatResponse = {
  explanation: string;
  follow_up_questions: string[];
  visualization_data: {
    chart_type: "bar" | "line" | "pie" | "table" | null;
    title: string;
    xlabel: string;
    ylabel: string;
    description?: string;
    data?: Array<{ x: string; y: number }>;
    columns?: string[];
    rows?: Array<unknown[]>;
  } | null;
};

export const MOCK_CHAT_RESPONSES: Record<string, MockChatResponse> = {
  "what can i ask you to do?": {
    explanation:
      "I'm your AI assistant for SQLyst. I can help you analyze your business data, answer questions about your projects, generate insights and reports, create visualizations, and help you make data-driven decisions. You can ask me about sales performance, project analytics, financial trends, and more.",
    follow_up_questions: [
      "Show me sales data for this month",
      "What are my top performing projects?",
    ],
    visualization_data: null,
  },
  "which one of my projects is performing the best?": {
    explanation:
      "Based on current data analysis, your top performing project is Project Alpha with a revenue of 45.2 billion won and profit margin of 38%. This project shows strong growth trends and high customer satisfaction ratings.",
    follow_up_questions: [
      "What makes this project so successful?",
      "Show me detailed metrics for Project Alpha",
    ],
    visualization_data: {
      chart_type: "bar",
      title: "Top 5 Projects by Performance Score",
      xlabel: "Project Name",
      ylabel: "Performance Score",
      data: [
        { x: "Project Alpha", y: 95 },
        { x: "Project Beta", y: 87 },
        { x: "Project Gamma", y: 82 },
        { x: "Project Delta", y: 75 },
        { x: "Project Epsilon", y: 68 },
      ],
    },
  },
  "what projects should i be concerned about right now?": {
    explanation:
      "There are 2 projects that need your immediate attention: Project Epsilon is showing a 15% decline in performance this quarter, and Project Zeta has missed its deadlines three times in a row. Both projects are currently trending below their expected metrics.",
    follow_up_questions: [
      "What specific issues are affecting these projects?",
      "Show me historical performance for these projects",
    ],
    visualization_data: {
      chart_type: "pie",
      title: "Projects Requiring Attention",
      xlabel: "Status",
      ylabel: "Count",
      data: [
        { x: "At Risk", y: 2 },
        { x: "On Track", y: 8 },
        { x: "Behind Schedule", y: 3 },
      ],
    },
  },
  "what is the the month has the most sales?": {
    explanation:
      "Based on the sales data for 2024, October had the highest sales with 6,168,310,909 won, representing a 28% increase compared to the average monthly sales. This peak was driven by strong Q4 promotions and increased customer acquisition during that period.",
    follow_up_questions: [
      "What drove the increase in October sales?",
      "Compare October with other high-performing months",
    ],
    visualization_data: {
      chart_type: "line",
      title: "Monthly Sales Performance for 2024",
      xlabel: "Month",
      ylabel: "Sales Amount (KRW)",
      data: [
        { x: "Jan", y: 4424781215 },
        { x: "Feb", y: 5078206586 },
        { x: "Mar", y: 4111191028 },
        { x: "Apr", y: 5322772138 },
        { x: "May", y: 6509765405 },
        { x: "Jun", y: 3174930185 },
        { x: "Jul", y: 6168310909 },
        { x: "Aug", y: 5260719460 },
        { x: "Sep", y: 3981550680 },
        { x: "Oct", y: 6845951245 },
        { x: "Nov", y: 5645818465 },
        { x: "Dec", y: 4996409975 },
      ],
    },
  },
  "show me my total revenue this year": {
    explanation:
      "Your total revenue for 2024 is 58.65 billion won. This represents a 12% increase compared to last year's revenue of 52.3 billion won. The growth is primarily attributed to increased customer retention and expansion of key product lines.",
    follow_up_questions: [
      "Break down the revenue by quarter",
      "Show me revenue by product category",
    ],
    visualization_data: {
      chart_type: "bar",
      title: "Total Revenue Breakdown by Quarter",
      xlabel: "Quarter",
      ylabel: "Revenue (KRW)",
      data: [
        { x: "Q1", y: 14120000000 },
        { x: "Q2", y: 15000000000 },
        { x: "Q3", y: 14850000000 },
        { x: "Q4", y: 14680000000 },
      ],
    },
  },
  "what are the top 10 customers by purchase amount?": {
    explanation:
      "Here are your top 10 customers ranked by total purchase amount. The leading customer has contributed 3.2 billion won in total purchases, while the top 10 customers collectively account for 28% of your total revenue.",
    follow_up_questions: [
      "Show me purchase patterns for these customers",
      "What products do these customers buy most?",
    ],
    visualization_data: {
      chart_type: "table",
      title: "Top 10 Customers by Purchase Amount",
      xlabel: "",
      ylabel: "",
      columns: ["Rank", "Customer Name", "Total Purchase (KRW)", "Orders"],
      rows: [
        ["1", "Enterprise Corp", "3,200,000,000", "45"],
        ["2", "Tech Solutions Ltd", "2,850,000,000", "38"],
        ["3", "Global Industries Inc", "2,600,000,000", "52"],
        ["4", "Innovation Systems", "2,400,000,000", "33"],
        ["5", "Pacific Ventures", "2,100,000,000", "29"],
        ["6", "Digital Dynamics", "1,950,000,000", "41"],
        ["7", "Mega Business Co", "1,800,000,000", "28"],
        ["8", "Success Partners", "1,650,000,000", "35"],
        ["9", "Future Enterprises", "1,500,000,000", "26"],
        ["10", "Star Industries", "1,350,000,000", "31"],
      ],
    },
  },
  "which product category has the highest profit margin?": {
    explanation:
      "Software Services has the highest profit margin at 65%, followed by Consulting Services at 58% and Enterprise Solutions at 52%. These high-margin categories contribute significantly to overall profitability despite having lower sales volumes compared to hardware products.",
    follow_up_questions: [
      "Show me detailed breakdown by product",
      "What's the growth trend for high-margin categories?",
    ],
    visualization_data: {
      chart_type: "bar",
      title: "Profit Margin by Product Category",
      xlabel: "Product Category",
      ylabel: "Profit Margin (%)",
      data: [
        { x: "Software Services", y: 65 },
        { x: "Consulting", y: 58 },
        { x: "Enterprise Solutions", y: 52 },
        { x: "Cloud Services", y: 48 },
        { x: "Hardware", y: 35 },
        { x: "Maintenance", y: 28 },
      ],
    },
  },
  "compare this quarter's performance with last quarter": {
    explanation:
      "Q4 2024 shows strong improvement compared to Q3 2024. Revenue increased by 8% from 13.6 billion won to 14.7 billion won. Key metrics indicate better customer satisfaction, faster delivery times, and increased market share. The positive trend is expected to continue into next year.",
    follow_up_questions: [
      "Break down the differences in detail",
      "What factors contributed to the improvement?",
    ],
    visualization_data: {
      chart_type: "line",
      title: "Quarter-over-Quarter Performance Comparison",
      xlabel: "Month",
      ylabel: "Revenue (KRW)",
      data: [
        { x: "Q3 - Jul", y: 6168310909 },
        { x: "Q3 - Aug", y: 5260719460 },
        { x: "Q3 - Sep", y: 3981550680 },
        { x: "Q4 - Oct", y: 6845951245 },
        { x: "Q4 - Nov", y: 5645818465 },
        { x: "Q4 - Dec", y: 4996409975 },
      ],
    },
  },
  "can you provide more details about your question?": {
    explanation:
      "Sure — could you specify the topic and scope? For example: sales by month, revenue by product, customers by purchase amount, or project performance. You can also define the time range (e.g., Q4 2024, last 30 days) and the granularity (daily, weekly, monthly).",
    follow_up_questions: [
      "Show sales by month for 2024",
      "Top 5 products by revenue this quarter",
    ],
    visualization_data: null,
  },
  "what specific data are you looking for?": {
    explanation:
      "Here are some common data view presets. Pick one to proceed, or describe your custom view (dimensions, metrics, filters, time window).",
    follow_up_questions: [
      "Revenue by product category for the last 6 months",
      "Customer count by region this year",
    ],
    visualization_data: {
      chart_type: "table",
      title: "Common Data Views",
      xlabel: "",
      ylabel: "",
      columns: ["Category", "Metric", "Example"],
      rows: [
        ["Sales", "Monthly Sales (KRW)", "Jan: 4.4B, Feb: 5.0B, Mar: 4.1B"],
        ["Revenue", "Revenue by Product", "Software: 12.5B, Hardware: 8.3B"],
        ["Customers", "Top Customers", "Enterprise Corp: 3.2B (45 orders)"],
        ["Projects", "Performance Score", "Project Alpha: 95, Beta: 87"],
      ],
    },
  },
};

// ------------------------------
// Helper to get a mock response
// ------------------------------
export function getMockChatResponse(question: string): MockChatResponse {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const key = Object.keys(MOCK_CHAT_RESPONSES).find(
    (k) => norm(k) === norm(question)
  );
  if (key) return MOCK_CHAT_RESPONSES[key];

  // Default generic response
  return {
    explanation:
      "Thank you for your question. Based on your query, I would need to analyze the current data to provide you with accurate insights.",
    follow_up_questions: [
      "Can you provide more details about your question?",
      "What specific data are you looking for?",
    ],
    visualization_data: {
      chart_type: "table",
      title: "Common Data Views (Sample)",
      xlabel: "",
      ylabel: "",
      columns: ["Category", "Metric", "Example"],
      rows: [
        ["Sales", "Monthly Sales (KRW)", "Jan: 4.4B, Feb: 5.0B, Mar: 4.1B"],
        ["Revenue", "Revenue by Product", "Software: 12.5B, Hardware: 8.3B"],
        ["Customers", "Top Customers", "Enterprise Corp: 3.2B (45 orders)"],
        ["Projects", "Performance Score", "Project Alpha: 95, Beta: 87"],
      ],
    },
  };
}
