import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services';
import { UserStore } from '../state';

/**
 * Gestion globale des erreurs HTTP : transforme chaque code d'erreur en toast lisible
 * et redirige vers /auth/login en cas de 401.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifications = inject(NotificationService);
  const userStore = inject(UserStore);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const apiMessage = extractMessage(error);

      switch (error.status) {
        case 0:
          notifications.error('Impossible de contacter le serveur BadWallet.');
          break;
        case 400:
          notifications.error(apiMessage ?? 'Requête invalide.');
          break;
        case 401:
          notifications.error('Session expirée, veuillez vous reconnecter.');
          userStore.clearUser();
          router.navigate(['/auth/login']);
          break;
        case 403:
          notifications.error('Accès non autorisé.');
          break;
        case 404:
          notifications.error(apiMessage ?? 'Ressource non trouvée.');
          break;
        case 409:
          notifications.error(apiMessage ?? 'Fonds insuffisants ou opération en conflit.');
          break;
        case 500:
          notifications.error('Erreur serveur, veuillez réessayer plus tard.');
          break;
        default:
          notifications.error(apiMessage ?? 'Une erreur est survenue.');
      }

      return throwError(() => error);
    })
  );
};

function extractMessage(error: HttpErrorResponse): string | null {
  const body = error.error;
  if (typeof body === 'string') return body;
  if (body && typeof body === 'object') {
    return body.message ?? body.error ?? null;
  }
  return null;
}
