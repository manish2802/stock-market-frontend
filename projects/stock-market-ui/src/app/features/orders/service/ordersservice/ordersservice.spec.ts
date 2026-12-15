import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ordersservice } from './ordersservice';

describe('Ordersservice', () => {
  let component: Ordersservice;
  let fixture: ComponentFixture<Ordersservice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ordersservice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ordersservice);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
