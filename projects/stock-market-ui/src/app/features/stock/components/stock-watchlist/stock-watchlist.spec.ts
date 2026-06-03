import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockWatchlist } from './stock-watchlist';

describe('StockWatchlist', () => {
  let component: StockWatchlist;
  let fixture: ComponentFixture<StockWatchlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockWatchlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockWatchlist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
