import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';
export const routes: Routes = [
  {
    path: '',
    component: DashboardLayout,
    //canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(m => m.Dashboard)
      },
      {
        path: 'market-overview',
        loadComponent: () =>
          import('./features/market-overview/market-overview.component')
            .then(m => m.MarketOverviewComponent)
      },
      {
        path: 'portfolio',
        loadComponent: () =>
          import('./features/portfolio/components/portfolio-dashboard/portfolio-dashboard')
            .then(m => m.PortfolioDashboard)
      }
    ]
  },
  {
    path: 'trading',
    //canActivate: [authGuard],
    loadComponent: () =>
      import('./features/market-overview/component/trading/trading')
        .then(m => m.TradingHome)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
