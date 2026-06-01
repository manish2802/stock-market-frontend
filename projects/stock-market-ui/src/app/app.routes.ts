import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'stocks',
    loadChildren: () => import('./features/dashboard/dashboard-module').then(m => m.DashboardModule)
  },
  {
    path: '',
    redirectTo: 'stocks',
    pathMatch: 'full'
  },
 
];
