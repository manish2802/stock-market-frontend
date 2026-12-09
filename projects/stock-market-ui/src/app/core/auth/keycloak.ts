import Keycloak from 'keycloak-js';
import { environment } from '../../../environments/environment';

export const keycloak = new Keycloak({
  url: environment.keycloak.url,
  realm: environment.keycloak.realm,
  clientId: environment.keycloak.clientId,
});

let initialization: Promise<boolean> | undefined;

export function initializeKeycloak(): Promise<boolean> {
  if (typeof window === 'undefined') {
    return Promise.resolve(false);
  }

  initialization ??= keycloak.init({
    onLoad: 'check-sso',
    redirectUri: `${window.location.origin}/dashboard`,
    checkLoginIframe: false,
    pkceMethod: 'S256',
  });

  return initialization;
}

export function waitForKeycloak(): Promise<boolean> {
  if (typeof window === 'undefined') {
    return Promise.resolve(false);
  }

  return initialization ?? initializeKeycloak();
}
