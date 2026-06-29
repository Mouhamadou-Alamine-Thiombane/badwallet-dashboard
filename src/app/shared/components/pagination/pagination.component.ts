import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * Pagination réutilisable (utilisée par le listing de portefeuilles côté Agent).
 */
@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pagination" *ngIf="totalPages > 1">
      <button type="button" [disabled]="currentPage === 0" (click)="pageChange.emit(currentPage - 1)">‹ Précédent</button>
      <span>Page {{ currentPage + 1 }} / {{ totalPages }}</span>
      <button type="button" [disabled]="currentPage >= totalPages - 1" (click)="pageChange.emit(currentPage + 1)">Suivant ›</button>
    </div>
  `,
  styles: [`
    .pagination { display: flex; align-items: center; gap: 16px; justify-content: center; padding: 16px 0; font-size: 14px; color: var(--color-text-muted); }
    button { border: 1px solid var(--color-border); background: #fff; border-radius: 6px; padding: 6px 12px; cursor: pointer; }
    button:disabled { opacity: 0.5; cursor: not-allowed; }
  `],
})
export class PaginationComponent {
  @Input() currentPage = 0;
  @Input() totalPages = 1;
  @Output() pageChange = new EventEmitter<number>();
}
