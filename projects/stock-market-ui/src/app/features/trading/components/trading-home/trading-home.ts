import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-trading-home',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './trading-home.html',
  styleUrl: './trading-home.css',
})
export class TradingHome implements OnInit {
  readonly submitted = signal(false);

  readonly tradeForm = new FormGroup({
    side: new FormControl<'BUY' | 'SELL'>('BUY', { nonNullable: true }),
    symbol: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(12)],
    }),
    quantity: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),
    orderType: new FormControl<'MARKET' | 'LIMIT'>('MARKET', { nonNullable: true }),
    price: new FormControl<number | null>(null),
  });

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const symbol = this.route.snapshot.queryParamMap.get('symbol');
    if (symbol) {
      this.tradeForm.patchValue({ symbol });
    }

    this.tradeForm.controls.orderType.valueChanges.subscribe(orderType => {
      const priceControl = this.tradeForm.controls.price;

      if (orderType === 'LIMIT') {
        priceControl.setValidators([Validators.required, Validators.min(0.01)]);
      } else {
        priceControl.clearValidators();
        priceControl.setValue(null);
      }

      priceControl.updateValueAndValidity();
    });
  }

  setSide(side: 'BUY' | 'SELL'): void {
    this.tradeForm.controls.side.setValue(side);
  }

  submit(): void {
    this.submitted.set(true);

    if (this.tradeForm.invalid) {
      this.tradeForm.markAllAsTouched();
      return;
    }

    console.log('Trade order:', this.tradeForm.getRawValue());
  }
}
