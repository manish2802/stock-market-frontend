import { Component, Input, output } from '@angular/core';
import { StockQuote } from '../../models/stock';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedLoader } from 'shared-lib';

@Component({
  selector: 'app-stock-table',
  imports: [CommonModule, FormsModule, SharedLoader],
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

  searchTerm = '';
  currentPage = 1;

  get filteredStocks(): StockQuote[] {
    const symbol = this.searchTerm.trim().toLowerCase();

    if (!symbol) {
      return this.stocks;
    }

    return this.stocks.filter(stock =>
      stock.symbol.toLowerCase().includes(symbol)
    );
  }

  get effectivePageSize(): number {
    return this.pageSize > 0 ? this.pageSize : 10;
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredStocks.length / this.effectivePageSize));
  }

  get paginatedStocks(): StockQuote[] {
    const startIndex = (this.currentPage - 1) * this.effectivePageSize;
    return this.filteredStocks.slice(startIndex, startIndex + this.effectivePageSize);
  }

  onSearchChange(searchTerm: string): void {
    this.searchTerm = searchTerm;
    this.currentPage = 1;
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }
}
