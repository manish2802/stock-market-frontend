import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfitLossPipe } from 'shared-ui';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ProfitLossPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('stock-market-ui');
}
