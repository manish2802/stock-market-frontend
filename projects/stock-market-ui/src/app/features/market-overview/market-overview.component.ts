import { Component, OnInit, signal, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { WebSocketService } from './websocket.service';
import { Subscription } from 'rxjs';
import { StockTable } from '../../shared/component/stock-table/stock-table';
import { StockQuote } from '../../shared/models/stock';
import { MOCK_STOCKS } from '../../mock/mock-stock.data';
import { TradingHome } from '../../shared/component/trading/trading';

export interface MarketMetric {
  symbol: string;
  value: string;
  change: string;
  isPositive: boolean;
}

@Component({
  selector: 'app-market-overview',
  standalone: true,
  imports: [StockTable, TradingHome],
  templateUrl: './market-overview.component.html',
  styleUrl: './market-overview.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MarketOverviewComponent implements OnInit, OnDestroy {

  private stockSubscription?: Subscription;
  private topGainersSubscription?: Subscription;
  private topLosersSubscription?: Subscription;

  private allStockMap = new Map<string, StockQuote>();
  private allStocksLive = false;
  private topGainersLive = false;
  private topLosersLive = false;
  private subscriptions = new Subscription();

  topGainers = signal<StockQuote[]>([]);
  topLosers = signal<StockQuote[]>([]);
  allStocks = signal<StockQuote[]>([]);
  selectedStock = signal<StockQuote | null>(null);

  constructor(private webSocketService: WebSocketService) {
    console.log('MarketOverviewComponent initialized');
  }

  ngOnInit(): void {
    this.allStocks.set(MOCK_STOCKS);
    this.topGainers.set(MOCK_STOCKS.filter(stock => stock.price > stock.previousClose));
    this.topLosers.set(MOCK_STOCKS.filter(stock => stock.price < stock.previousClose));

    this.webSocketService.connect();

    this.subscriptions.add(
      this.webSocketService.getStockUpdates().subscribe({
        next: (stock: StockQuote) => {

          console.log('Received stock:', stock);

          if (!this.allStocksLive) {
            this.allStocksLive = true;
            this.allStockMap.clear();
          }

          this.allStockMap.set(stock.symbol, stock);
          this.allStocks.set(Array.from(this.allStockMap.values()));
        },
        error: (error) => console.error('Stock WebSocket error:', error)
      })
    );

    this.subscriptions.add(
      this.webSocketService.getTopGainersUpdates().subscribe({
        next: (stocks: StockQuote[]) => {

          console.log('Received top gainers:', stocks);

          this.topGainersLive = true;
          this.topGainers.set(stocks);
        },
        error: (error) => console.error('Gainers WebSocket error:', error)
      })
    );

    this.subscriptions.add(
      this.webSocketService.getTopLosersUpdates().subscribe({
        next: (stocks: StockQuote[]) => {

          console.log('Received top losers:', stocks);

          this.topLosersLive = true;
          this.topLosers.set(stocks);
        },
        error: (error) => console.error('Losers WebSocket error:', error)
      })
    );
  }

  openTrade(stock: StockQuote): void {
    this.selectedStock.set(stock);
  }

  closeTrade(): void {
    this.selectedStock.set(null);
  }
  ngOnDestroy() {
    this.stockSubscription?.unsubscribe();
    this.topGainersSubscription?.unsubscribe();
    this.topLosersSubscription?.unsubscribe();
  }
}
