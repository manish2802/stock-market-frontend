import { Component, Input, output } from '@angular/core';
import { StockQuote } from '../../models/stock';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stock-table',
  imports: [CommonModule],
  templateUrl: './stock-table.html',
  styleUrl: './stock-table.css',
})
export class StockTable {

  readonly openTrade = output<StockQuote>();

  @Input() title!: string;

  @Input() stocks: StockQuote[] = [];

  @Input() loading = false;

  @Input() showActions = false;

  @Input() pageSize = 10;
}
