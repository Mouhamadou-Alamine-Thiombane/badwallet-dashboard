import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

/**
 * Spinner global ou skeleton-loader pour les listes (transactions, portefeuilles...).
 */
@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loader-wrap" *ngIf="mode === 'spinner'">
      <div class="spinner-lg"></div>
      <p *ngIf="label">{{ label }}</p>
    </div>
    <div class="skeleton-wrap" *ngIf="mode === 'skeleton'">
      <div class="skeleton-row" *ngFor="let _ of rows"></div>
    </div>
  `,
  styles: [`
    .loader-wrap { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 32px; color: var(--color-text-muted); }
    .spinner-lg { width: 32px; height: 32px; border: 3px solid var(--color-border); border-top-color: var(--color-primary); border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .skeleton-wrap { display: flex; flex-direction: column; gap: 8px; }
    .skeleton-row { height: 18px; border-radius: 6px; background: linear-gradient(90deg, #eef1f7 25%, #f6f8fb 37%, #eef1f7 63%); background-size: 400% 100%; animation: shimmer 1.4s ease infinite; }
    @keyframes shimmer { 0% { background-position: 100% 50%; } 100% { background-position: 0 50%; } }
  `],
})
export class LoaderComponent {
  @Input() mode: 'spinner' | 'skeleton' = 'spinner';
  @Input() label = '';
  @Input() skeletonRows = 4;

  get rows(): number[] {
    return Array.from({ length: this.skeletonRows });
  }
}
