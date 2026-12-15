import { OrderType } from './order-request';

export interface OrderResponse {
  orderId: string;
  accountNumber: string;
  symbol: string;
  quantity: number;
  price: number;
  type: OrderType;
  status: string;
}
