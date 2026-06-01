import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiveTrading } from './live-trading';

describe('LiveTrading', () => {
  let component: LiveTrading;
  let fixture: ComponentFixture<LiveTrading>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveTrading]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveTrading);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
