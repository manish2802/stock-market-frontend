import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  template: `
    <main class="login-page">
      <section class="login-panel">
        <header>
          <p class="eyebrow">Stock Market</p>
          <h1>Sign in</h1>
          <p>Continue with your Keycloak account.</p>
        </header>
        <button type="button" (click)="login()">Sign in with Keycloak</button>
      </section>
    </main>
  `,
  styles: `
    :host { display: block; min-height: 100vh; }
    .login-page { min-height: 100vh; display: grid; place-items: center; padding: 1.25rem; box-sizing: border-box; background: #f1f5f9; }
    .login-panel { width: min(420px, 100%); display: grid; gap: 1.5rem; padding: 2rem; box-sizing: border-box; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff; box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08); }
    header { display: grid; gap: 0.35rem; }
    header h1, header p { margin: 0; }
    header h1 { color: #0f172a; font-size: 1.875rem; }
    header p { color: #64748b; }
    .eyebrow { color: #0f766e; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
    button { min-height: 44px; border: 0; border-radius: 6px; background: #0f766e; color: #ffffff; font-weight: 700; cursor: pointer; }
  `,
})
export class LoginComponent {
  constructor(private authService: AuthService) {}

  login(): void {
    this.authService.login();
  }
}
