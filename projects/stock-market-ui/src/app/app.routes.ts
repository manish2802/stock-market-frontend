import { Routes } from '@angular/router';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';

export const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardLayout,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/dashboard/dashboard-module')
            .then(m => m.DashboardModule)
      },
      {
        path: 'stocks',
        loadChildren: () =>
          import('./features/stock/stock-module')
            .then(m => m.StockModule)
      },
      {
        path: 'portfolio',
        loadChildren: () =>
          import('./features/portfolio/portfolio-module')
            .then(m => m.PortfolioModule)
      },
      {
        path: 'trading',
        loadChildren: () =>
          import('./features/trading/trading-module')
            .then(m => m.TradingModule)
      }
    ]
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
