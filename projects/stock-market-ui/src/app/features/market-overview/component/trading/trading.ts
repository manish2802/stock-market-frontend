import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, input, output, signal, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { OrderRequest, OrderType } from '../../../../shared/models/order-request';
import { OrderResponse } from '../../../../shared/models/order-response';
import { TradingService } from '../../services/trading.service';

@Component({
  selector: 'app-trading-home',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './trading.html',
  styleUrl: './trading.css',
})
export class TradingHome {
  private readonly tradingService = inject(TradingService);

  readonly symbol = input('');
  readonly closed = output<void>();
  readonly isSubmitting = signal(false);
  readonly submitError = signal('');
  readonly orderResponse = signal<OrderResponse | null>(null);

  readonly tradeForm = new FormGroup({
    side: new FormControl<OrderType>('BUY', { nonNullable: true }),
    accountNumber: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    symbol: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(12)],
    }),
    quantity: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),
    price: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(0.01)],
    }),
  });

  constructor() {
    effect(() => {
      const symbol = this.symbol();
      if (symbol) {
        this.tradeForm.patchValue({ symbol });
      }
    });

  }

  setSide(side: OrderType): void {
    this.tradeForm.controls.side.setValue(side);
  }

  submit(): void {
    this.submitError.set('');
    this.orderResponse.set(null);

    if (this.tradeForm.invalid) {
      this.tradeForm.markAllAsTouched();
      return;
    }

    const formValue = this.tradeForm.getRawValue();
    if (formValue.price === null) {
      return;
    }

    const request: OrderRequest = {
      accountNumber: formValue.accountNumber,
      symbol: formValue.symbol,
      quantity: formValue.quantity,
      price: formValue.price,
      type: formValue.side,
    };

    this.isSubmitting.set(true);
    this.tradingService.placeOrder(request).pipe(
      finalize(() => this.isSubmitting.set(false))
    ).subscribe({
      next: response => this.orderResponse.set(response),
      error: (error: HttpErrorResponse) => {
        const backendMessage = typeof error.error?.message === 'string'
          ? error.error.message
          : typeof error.error === 'string'
            ? error.error
            : '';
        this.submitError.set(
          backendMessage || (error.status
            ? `Order request failed with HTTP ${error.status}`
            : 'Could not reach the order service')
        );
      },
    });
  }
}
