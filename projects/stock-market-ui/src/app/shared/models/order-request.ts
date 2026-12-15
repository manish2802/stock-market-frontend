export type OrderType = 'BUY' | 'SELL';

export interface OrderRequest {
  accountNumber: string;
  symbol: string;
  quantity: number;
  price: number;
  type: OrderType;
}
