import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SharedLoader } from 'shared-lib';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SharedLoader],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('stock-market-ui');
}
