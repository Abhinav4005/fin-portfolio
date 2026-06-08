export interface PortfolioItem {
  symbol: string;
  qty: number;
  avg: number;
  price: number;
}

export interface PortfolioSummary {
  totalInvestment: number;
  currentValue: number;
  profitLoss: number;
}