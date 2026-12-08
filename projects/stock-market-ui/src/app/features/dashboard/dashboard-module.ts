import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { DashboardRoutingModule } from './dashboard-routing-module';
import { DashboardHomeComponent } from './components/dashboard-home/dashboard-home.component';
import { TopGainers } from './components/top-gainers/top-gainers';

@NgModule({
  imports: [
    CommonModule,
    DashboardRoutingModule 
  ]
})
export class DashboardModule { }
