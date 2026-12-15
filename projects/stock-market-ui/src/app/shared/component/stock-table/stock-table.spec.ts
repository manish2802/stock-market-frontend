import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockTable } from './stock-table';

describe('StockTable', () => {
  let component: StockTable;
  let fixture: ComponentFixture<StockTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter stocks by symbol case-insensitively', () => {
    component.stocks = [
      {
        symbol: 'AAPL',
        exchange: 'NASDAQ',
        price: 100,
        open: 98,
        high: 101,
        low: 97,
        previousClose: 99,
        volume: 1000,
        timestamp: '2026-12-15'
      },
      {
        symbol: 'MSFT',
        exchange: 'NASDAQ',
        price: 200,
        open: 198,
        high: 201,
        low: 197,
        previousClose: 199,
        volume: 2000,
        timestamp: '2026-12-15'
      }
    ];
    component.searchTerm = 'apl';

    expect(component.filteredStocks.map(stock => stock.symbol)).toEqual(['AAPL']);
  });

  it('should return all stocks for a blank search', () => {
    component.stocks = [
      {
        symbol: 'AAPL',
        exchange: 'NASDAQ',
        price: 100,
        open: 98,
        high: 101,
        low: 97,
        previousClose: 99,
        volume: 1000,
        timestamp: '2026-12-15'
      }
    ];
    component.searchTerm = '   ';

    expect(component.filteredStocks).toEqual(component.stocks);
  });

  it('should paginate stocks with 10 records per page', () => {
    component.stocks = Array.from({ length: 12 }, (_, index) => ({
      symbol: `STOCK${index + 1}`,
      exchange: 'NASDAQ',
      price: index + 1,
      open: index,
      high: index + 2,
      low: index,
      previousClose: index,
      volume: index + 100,
      timestamp: '2026-12-15'
    }));

    expect(component.paginatedStocks.length).toBe(10);
    expect(component.totalPages).toBe(2);

    component.nextPage();

    expect(component.currentPage).toBe(2);
    expect(component.paginatedStocks.length).toBe(2);
  });

  it('should reset pagination when search changes', () => {
    component.currentPage = 2;

    component.onSearchChange('AAPL');

    expect(component.searchTerm).toBe('AAPL');
    expect(component.currentPage).toBe(1);
  });
});
