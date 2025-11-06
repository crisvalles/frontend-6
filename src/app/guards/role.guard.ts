// src/app/core/guards/role.guard.ts
import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Asegurar token/verificación rápida
  authService.checkToken();

  // DEBUG: información para diagnosticar problemas de acceso
  try {
    const current = authService.getCurrentUser ? authService.getCurrentUser() : null;
    console.log('roleGuard: checking route', state.url, 'requiredModule=', route.data?.['requiredModule'], 'expectedRoles=', route.data?.['expectedRoles']);
    console.log('roleGuard: currentUser=', current, 'isLoggedIn=', authService.isLoggedIn());
  } catch (e) {
    console.warn('roleGuard: debug log error', e);
  }

  // Prioridad: requiredModule (si está definido -> usar control por módulos)
  const requiredModule = route.data?.['requiredModule'] as string | undefined;
  if (requiredModule) {
    const has = authService.hasModuleAccess(requiredModule);
    console.log(`roleGuard: requiredModule='${requiredModule}' -> hasModuleAccess=`, has);
    if (has) return true;
    // No tiene acceso al módulo -> redirigir al inicio
    router.navigate(['/inicio']);
    return false;
  }

  // Fallback: expectedRoles (control clásico por roles)
  const expectedRoles = route.data?.['expectedRoles'] as number[] | undefined;
  if (Array.isArray(expectedRoles) && expectedRoles.length > 0) {
    const allowed = expectedRoles.some(role => authService.hasRole(role));
    console.log('roleGuard: expectedRoles=', expectedRoles, 'allowed=', allowed);
    if (allowed) return true;
    router.navigate(['/inicio']);
    return false;
  }

  // Si no se define ni module ni roles se asume que la ruta solo necesita auth (permitir)
  return true;
};