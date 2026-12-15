import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { waitForKeycloak } from '../auth/keycloak';
import { AuthService } from '../services/authservice';

export const authGuard: CanActivateFn = async (_route, state) => {
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const authService = inject(AuthService);

  await waitForKeycloak();

  if (authService.isAuthenticated()) {
    return true;
  }

  await authService.login();
  return false;
};
