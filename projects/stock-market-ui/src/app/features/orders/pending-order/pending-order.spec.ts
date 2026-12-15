import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingOrder } from './pending-order';

describe('PendingOrder', () => {
  let component: PendingOrder;
  let fixture: ComponentFixture<PendingOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingOrder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingOrder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
