import { Component, OnInit, signal, OnDestroy } from '@angular/core';
import { WebSocketService } from './websocket.service';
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
  template: `
    <div class="dashboard-content">
      <header class="content-header">
        <h1>Market Overview</h1>
        <p class="subtitle">Real-time insights into your watched symbols</p>
      </header>

      <div class="stats-grid">
        @for (metric of marketMetrics(); track metric.symbol) {
          <div class="stat-card">
            <span class="label">{{ metric.symbol }}</span>
            <span class="value">{{ metric.value }}</span>
            <span class="change" [class.positive]="metric.isPositive" [class.negative]="!metric.isPositive">
              {{ metric.isPositive ? '+' : '' }}{{ metric.change }}% {{ metric.isPositive ? '↑' : '↓' }}
            </span>
          </div>
        }
      </div>

      @if (test()) {
        <div class="live-update-banner">
          <span class="pulse"></span> Latest Market Update: {{ test() }}
        </div>
      }

      <section class="recent-activity">
        <h2>Recent Activity</h2>
        <div class="placeholder-table">
          <p>No recent trades found. Start by searching for a ticker.</p>
        </div>
      </section>
    
    </div>
  `,
  styles: [`
    .dashboard-content {
      animation: fadeIn 0.4s ease-out;
    }
    .content-header h1 {
      margin: 0;
      color: #0f172a;
      font-size: 1.875rem;
      font-weight: 700;
    }
    .subtitle {
      color: #64748b;
      margin: 0.5rem 0 2rem 0;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }
    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    .label {
      font-size: 0.875rem;
      font-weight: 600;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.025em;
    }
    .value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1e293b;
    }
    .change { font-size: 0.875rem; font-weight: 600; }
    .positive { color: #10b981; }
    .negative { color: #ef4444; }
    
    .recent-activity h2 { font-size: 1.25rem; color: #1e293b; margin-bottom: 1rem; }
    .placeholder-table {
      background: #f8fafc; border: 2px dashed #e2e8f0;
      padding: 3rem; text-align: center; border-radius: 12px; color: #94a3b8;
    }

    .live-update-banner {
      background: #f0f9ff;
      border: 1px solid #bae6fd;
      color: #0369a1;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      margin-bottom: 2rem;
      font-size: 0.875rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .pulse {
      width: 8px; height: 8px;
      background: #0ea5e9;
      border-radius: 50%;
      box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.4);
      animation: pulse-blue 2s infinite;
    }

    @keyframes pulse-blue { 0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.7); } 70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(14, 165, 233, 0); } 100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(14, 165, 233, 0); } }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  `]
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
      // Check common property names for the price
      const currentPrice = update.price ?? update.value ?? 'N/A';

      const updatedMetrics = this.marketMetrics().map(metric => {
        if (metric.symbol === update.symbol) {
          return {
            ...metric,
            value: currentPrice,
            change: update.change,
            isPositive: parseFloat(update.change) >= 0
          };
        }
        return metric;
      });
      this.test.set(`${update.symbol}: ${currentPrice}`);
      this.marketMetrics.set(updatedMetrics);
    });
  }

  ngOnDestroy() {
    this.stockSubscription?.unsubscribe();
  }
}
