import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioAllocation } from './portfolio-allocation';

describe('PortfolioAllocation', () => {
  let component: PortfolioAllocation;
  let fixture: ComponentFixture<PortfolioAllocation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioAllocation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortfolioAllocation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
