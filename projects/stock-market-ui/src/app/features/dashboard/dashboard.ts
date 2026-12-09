import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import {  DashboardService } from './services/dashboard';
import { keycloak, waitForKeycloak } from '../../core/auth/keycloak';
import { DashboardData } from './models/dashboard-data';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  private dashboardService = inject(DashboardService);

  dashboardData = signal<DashboardData | null>(null);
  isLoading = signal(false);
  loadError = signal('');

  ngOnInit(): void {
    void this.loadDashboard();
  }

  async loadDashboard(): Promise<void> {
    await waitForKeycloak();

    if (keycloak.authenticated !== true) {
      this.isLoading.set(true);
      this.loadError.set('');
      return;
    }

    this.isLoading.set(true);
    this.loadError.set('');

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
  }
}