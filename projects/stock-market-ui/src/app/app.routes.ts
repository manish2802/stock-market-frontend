import { Routes } from '@angular/router';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';
export const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardLayout,
    children: [
      {
        path: 'market-overview',
        loadComponent: () =>
          import('./features/market-overview/market-overview.component')
            .then(m => m.MarketOverviewComponent)
      },
      {
        path: 'market-list',
        loadComponent: () =>
          import('./features/stock/components/stock-list/stock-list')
            .then(m => m.StockList)
      },
      {
        path: 'portfolio',
        loadComponent: () =>
          import('./features/portfolio/components/portfolio-dashboard/portfolio-dashboard')
            .then(m => m.PortfolioDashboard)
      },
      {
        path: 'trading',
        loadComponent: () =>
          import('./features/trading/components/trading-home/trading-home')
            .then(m => m.TradingHome)
      }
    ]
  },
  {
    path: 'trade',
    loadComponent: () =>
      import('./shared/component/trading/trading')
        .then(m => m.Trading)
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
