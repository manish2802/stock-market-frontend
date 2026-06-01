import { Component, OnInit, signal, OnDestroy } from '@angular/core';
import { WebSocketService } from '../../websocket.service';
import { Subscription } from 'rxjs';

export interface MarketMetric {
  symbol: string;
  value: string;
  change: string;
  isPositive: boolean;
}

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css'
})
export class DashboardHomeComponent implements OnInit, OnDestroy {

  test = signal<string | undefined>(undefined);
  private stockSubscription?: Subscription;

  constructor(
    private webSocketService:
      WebSocketService) { }
      
  marketMetrics = signal<MarketMetric[]>([
    { symbol: 'NIFTY 50', value: '22,453.20', change: '1.24', isPositive: true },
    { symbol: 'SENSEX', value: '73,876.15', change: '1.10', isPositive: true },
    { symbol: 'Portfolio Value', value: '₹12,45,000', change: '0.45', isPositive: false }
  ]);

  recentActivity = signal<any[]>([]);

  ngOnInit() {
    this.webSocketService.connect();
    this.stockSubscription = this.webSocketService.getStockUpdates().subscribe((update) => {
      // Extract properties with fallback for different naming conventions (symbol, ticker, s, etc.)
      const symbol = update.symbol ?? update.ticker ?? update.s;
      const currentPrice = update.price ?? update.value ?? update.lastPrice ?? update.p ?? 'N/A';
      const change = update.change ?? update.c ?? '0.00';
      const isPositive = update.isPositive ?? (parseFloat(change) >= 0);

      if (!symbol) return; // Ignore updates without a valid identifier

      this.marketMetrics.update(metrics => {
        const index = metrics.findIndex(m => m.symbol === symbol);
        
        if (index !== -1) {
          // Update existing metric
          const updatedList = [...metrics];
          updatedList[index] = { ...updatedList[index], value: currentPrice, change, isPositive };
          return updatedList;
        }
        
        // Dynamic stock behavior: add new symbols to the grid automatically
        return [...metrics, { symbol, value: currentPrice, change, isPositive }];
      });

      this.test.set(`${symbol}: ${currentPrice}`);
    });
  }

  ngOnDestroy() {
    this.stockSubscription?.unsubscribe();
  }
}
