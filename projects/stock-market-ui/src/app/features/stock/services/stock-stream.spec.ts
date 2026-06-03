import { TestBed } from '@angular/core/testing';

import { StockStream } from './stock-stream';

describe('StockStream', () => {
  let service: StockStream;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StockStream);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
