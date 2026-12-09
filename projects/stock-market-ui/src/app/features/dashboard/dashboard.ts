import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { finalize } from 'rxjs';
import { DashboardService } from './services/dashboard';
import { keycloak, waitForKeycloak } from '../../core/auth/keycloak';

interface MarketIndex {
  name: string;
  value: number;
  change: number;
  percentageChange: number;
}

interface StockMove {
  symbol: string;
  price: number;
  percentageChange: number;
}

interface DashboardData {
  indices: MarketIndex[];
  summary: {
    advances: number;
    declines: number;
    unchanged: number;
  };
  topGainers: StockMove[];
  topLosers: StockMove[];
  portfolio: {
    totalInvestment: number;
    currentValue: number;
    profitLoss: number;
  };
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  private dashboardService = inject(DashboardService);

  dashboardData: DashboardData | null = null;
  isLoading = false;
  loadError = '';

  ngOnInit(): void {
    void this.loadDashboard();
  }

  async loadDashboard(): Promise<void> {
    await waitForKeycloak();

    if (keycloak.authenticated !== true) {
      this.isLoading = false;
      this.loadError = 'Please log in to load dashboard data';
      return;
    }

    this.isLoading = true;
    this.loadError = '';

    this.dashboardService.getDashboard().pipe(
      finalize(() => this.isLoading = false)
    ).subscribe({
      next: (response: DashboardData) => {
        this.dashboardData = response;
      },
      error: (error: HttpErrorResponse) => {
        this.loadError = error.status
          ? `Dashboard API returned HTTP ${error.status}`
          : 'Dashboard API could not be reached';
        console.error('Dashboard API Error:', error);
      }
    });
  }
}