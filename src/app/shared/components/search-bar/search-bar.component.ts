import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

/**
 * Barre de recherche réutilisable (utilisée pour la recherche client par téléphone).
 */
@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form class="search-bar" (ngSubmit)="search.emit(query)">
      <input
        type="text"
        [(ngModel)]="query"
        name="query"
        [placeholder]="placeholder"
        autocomplete="off"
      />
      <button type="submit">Rechercher</button>
    </form>
  `,
  styles: [`
    .search-bar { display: flex; gap: 8px; }
    input { flex: 1; padding: 10px 12px; border: 1px solid var(--color-border); border-radius: 8px; font-size: 14px; }
    button { padding: 10px 16px; border-radius: 8px; border: none; background: var(--color-primary); color: #fff; font-weight: 600; cursor: pointer; }
  `],
})
export class SearchBarComponent {
  @Input() placeholder = 'Rechercher...';
  @Output() search = new EventEmitter<string>();
  query = '';
}
