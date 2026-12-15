import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletedOrder } from './completed-order';

describe('CompletedOrder', () => {
  let component: CompletedOrder;
  let fixture: ComponentFixture<CompletedOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompletedOrder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompletedOrder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
