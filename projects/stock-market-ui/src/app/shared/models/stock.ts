export interface StockQuote {
  symbol: string;
  exchange: string;
  price: number;
  open: number;
  high: number;
  low: number;
  previousClose: number;
  volume: number;
  timestamp: string;
  changePercent?: number;

}