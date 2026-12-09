export interface DashboardData {
  indices: {
    name: string;
    value: number;
    change: number;
    percentageChange: number;
  }[];
  summary: {
    advances: number;
    declines: number;
    unchanged: number;
  };
  topGainers: {
    symbol: string;
    price: number;
    percentageChange: number;
  }[];
  topLosers: {
    symbol: string;
    price: number;
    percentageChange: number;
  }[];
  portfolio: {
    totalInvestment: number;
    currentValue: number;
    profitLoss: number;
  };
}
