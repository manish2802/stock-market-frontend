import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isKeycloakEnabled, keycloak, waitForKeycloak } from '../auth/keycloak';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);

  async login(): Promise<void> {
    if (!isKeycloakEnabled()) {
      return;
    }

    if (isPlatformBrowser(this.platformId)) {
      await waitForKeycloak();
      await keycloak.login({
        redirectUri: `${window.location.origin}/dashboard`
      });
    }
  }

  async logout(): Promise<void> {
    if (!isKeycloakEnabled()) {
      return;
    }

    if (isPlatformBrowser(this.platformId)) {
      await waitForKeycloak();
      await keycloak.logout({
        redirectUri: `${window.location.origin}/login`
      });
    }
  }

  isAuthenticated(): boolean {
    return !isKeycloakEnabled()
      || (isPlatformBrowser(this.platformId) && keycloak.authenticated === true);
  }

  getUsername(): string {
    return keycloak.tokenParsed?.['preferred_username'] ?? '';
  }

  getToken(): string | undefined {
    return keycloak.token;
  }
}
