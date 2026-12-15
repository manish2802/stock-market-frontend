import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { finalize, Subscription } from 'rxjs';
import { DashboardService } from './services/dashboardservice';
import { isKeycloakEnabled, keycloak, waitForKeycloak } from '../../core/auth/keycloak';
import { DashboardData } from './models/dashboard-data';
import { StockQuote } from '../../shared/models/stock';
import { MOCK_STOCKS } from '../../mock/mock-stock.data';
import { WebSocketService } from '../market-overview/websocket.service';
import { StockTable } from '../../shared/component/stock-table/stock-table';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe, StockTable],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit, OnDestroy {

  private dashboardService = inject(DashboardService);

  dashboardData = signal<DashboardData | null>(null);
  isLoading = signal(false);
  loadError = signal('');
  topGainers = signal<StockQuote[]>([]);
  topLosers = signal<StockQuote[]>([]);

  selectedStock = signal<StockQuote | null>(null);
  topGainersLive = false;
  topLosersLive = false;

  private subscriptions = new Subscription();

  constructor(private webSocketService: WebSocketService) {
    console.log('MarketOverviewComponent initialized');
  }

  ngOnInit(): void {
    void this.loadDashboard();
    this.topGainers.set(MOCK_STOCKS.filter(stock => stock.price > stock.previousClose));
    this.topLosers.set(MOCK_STOCKS.filter(stock => stock.price < stock.previousClose));

  }

  async loadDashboard(): Promise<void> {
    await waitForKeycloak();

    if (isKeycloakEnabled() && keycloak.authenticated !== true) {
      this.isLoading.set(true);
      this.loadError.set('');
      return;
    }

    this.isLoading.set(true);
    this.loadError.set('');
    this.webSocketService.connect();
    
    this.dashboardService.getDashboard().pipe(
      finalize(() => this.isLoading.set(false))
    ).subscribe({
      next: (response: DashboardData) => {
        this.dashboardData.set(response);
      },
      error: (error: HttpErrorResponse) => {
        this.loadError.set(
          error.status
            ? `Dashboard API returned HTTP ${error.status}`
            : 'Dashboard API could not be reached'
        );
        console.error('Dashboard API Error:', error);
      }
    });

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

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }
}