import { Component, OnInit, signal, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { WebSocketService } from '../../websocket.service';
import { Subscription } from 'rxjs';
import { StockTable } from '../../../../shared/component/stock-table/stock-table';
import { StockQuote } from '../../../../shared/models/stock';

export interface MarketMetric {
  symbol: string;
  value: string;
  change: string;
  isPositive: boolean;
}

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [StockTable],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardHomeComponent implements OnInit, OnDestroy {

  private stockSubscription?: Subscription;
  private topGainersSubscription?: Subscription;
  private topLosersSubscription?: Subscription;

  private allStockMap = new Map<string, StockQuote>();
  private subscriptions = new Subscription();

  topGainers = signal<StockQuote[]>([]);
  topLosers = signal<StockQuote[]>([]);
  allStocks = signal<StockQuote[]>([]);

  constructor(
    private webSocketService: WebSocketService) {
    console.log('DashboardHomeComponent initialized');
  }

  ngOnInit(): void {

    this.webSocketService.connect();

    this.subscriptions.add(
      this.webSocketService.getStockUpdates().subscribe({
        next: (stock: StockQuote) => {

          console.log('Received stock:', stock);

          this.allStockMap.set(stock.symbol, stock);

          this.allStocks.set(
            Array.from(this.allStockMap.values())
          );
        },
        error: (error) => console.error('Stock WebSocket error:', error)
      })
    );

    this.subscriptions.add(
      this.webSocketService.getTopGainersUpdates().subscribe({
        next: (stocks: StockQuote[]) => {

          console.log('Received top gainers:', stocks);

          this.topGainers.set(stocks);
        },
        error: (error) => console.error('Gainers WebSocket error:', error)
      })
    );

    this.subscriptions.add(
      this.webSocketService.getTopLosersUpdates().subscribe({
        next: (stocks: StockQuote[]) => {

          console.log('Received top losers:', stocks);

          this.topLosers.set(stocks);
        },
        error: (error) => console.error('Losers WebSocket error:', error)
      })
    );
  }

  ngOnDestroy() {
    this.stockSubscription?.unsubscribe();
    this.topGainersSubscription?.unsubscribe();
    this.topLosersSubscription?.unsubscribe();
  }
}
