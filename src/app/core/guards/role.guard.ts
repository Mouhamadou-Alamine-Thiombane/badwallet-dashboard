import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserStore } from '../state';
import { UserRole } from '../models';

/**
 * Vérifie que le rôle de l'utilisateur connecté correspond au rôle requis par la route
 * (route.data['role']). Exemple : /agent/* nécessite 'agent', /client/* nécessite 'client'.
 */
export const roleGuard: CanActivateFn = (route) => {
  const userStore = inject(UserStore);
  const router = inject(Router);
  const requiredRole = route.data['role'] as UserRole | undefined;

  if (!requiredRole || userStore.role() === requiredRole) {
    return true;
  }

  return router.createUrlTree(['/auth/login']);
};
