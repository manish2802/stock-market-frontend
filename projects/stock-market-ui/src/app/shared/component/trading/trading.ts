import { Component, effect, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-trading-home',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './trading.html',
  styleUrl: './trading.css',
})
export class TradingHome {
  readonly symbol = input('');
  readonly closed = output<void>();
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

  constructor() {
    effect(() => {
      const symbol = this.symbol();
      if (symbol) {
        this.tradeForm.patchValue({ symbol });
      }
    });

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
