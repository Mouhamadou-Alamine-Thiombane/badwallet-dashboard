import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NotificationService } from '../../../core/services';

/**
 * Conteneur global de toasts, monté une seule fois dans AppComponent.
 * Lit directement le Signal `toasts` exposé par NotificationService.
 */
@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-host">
      <div
        class="toast toast-{{ toast.kind }}"
        *ngFor="let toast of notifications.toasts()"
        (click)="notifications.dismiss(toast.id)"
      >
        {{ toast.message }}
      </div>
    </div>
  `,
  styles: [`
    .toast-host { position: fixed; top: 16px; right: 16px; display: flex; flex-direction: column; gap: 8px; z-index: 1000; max-width: 360px; }
    .toast { padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 14px; box-shadow: var(--shadow-md); cursor: pointer; }
    .toast-success { background: var(--color-success); }
    .toast-error { background: var(--color-danger); }
    .toast-info { background: var(--color-primary); }
    .toast-warning { background: var(--color-warning); color: #2b2200; }
  `],
})
export class ToastComponent {
  readonly notifications = inject(NotificationService);
}
