import { Component, input } from '@angular/core';

@Component({
  selector: 'lib-shared-loader',
  standalone: true,
  template: `
    <div class="loader" role="status" aria-live="polite">
      <span class="spinner" aria-hidden="true"></span>
      @if (label()) {
        <span>{{ label() }}</span>
      }
    </div>
  `,
  styles: `
    :host { display: block; }
    .loader {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: #657184;
      font-size: 13px;
    }
    .spinner {
      width: 18px;
      height: 18px;
      border: 2px solid #dfe3e8;
      border-top-color: #1677ff;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `,
})
export class SharedLoader {
  readonly label = input('Loading...');
}
