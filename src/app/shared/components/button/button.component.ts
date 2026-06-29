import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

/**
 * Bouton réutilisable avec état de chargement intégré (désactivé + spinner texte
 * pendant les soumissions de formulaire, cf. critères UX du cahier des charges).
 */
@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type"
      class="app-btn app-btn-{{ variant }}"
      [disabled]="disabled || loading"
      (click)="clicked.emit()"
    >
      <span class="spinner" *ngIf="loading" aria-hidden="true"></span>
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    .app-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border-radius: 8px;
      border: 1px solid transparent;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 0.15s ease;
    }
    .app-btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .app-btn-primary { background: var(--color-primary); color: #fff; }
    .app-btn-secondary { background: #fff; color: var(--color-primary); border-color: var(--color-primary); }
    .app-btn-danger { background: var(--color-danger); color: #fff; }
    .app-btn-ghost { background: transparent; color: var(--color-text-muted); }
    .spinner {
      width: 14px;
      height: 14px;
      border: 2px solid rgba(255, 255, 255, 0.5);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `],
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled = false;
  @Input() loading = false;
  @Output() clicked = new EventEmitter<void>();
}
