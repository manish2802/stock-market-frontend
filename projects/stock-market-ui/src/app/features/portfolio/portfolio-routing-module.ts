import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PortfolioDashboard } from './components/portfolio-dashboard/portfolio-dashboard';

const routes: Routes = [
  {
    path: '',
    component: PortfolioDashboard
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PortfolioRoutingModule { }
