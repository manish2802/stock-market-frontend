import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TradingHome } from './components/trading-home/trading-home';

const routes: Routes = [
  {
    path: '',
    component: TradingHome
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TradingRoutingModule { }
