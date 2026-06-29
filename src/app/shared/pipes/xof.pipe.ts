import { Pipe, PipeTransform } from '@angular/core';

/**
 * Formate un montant numérique en devise XOF : 50000 -> "50 000 XOF"
 * Usage dans le template : {{ solde | xof }}
 */
@Pipe({ name: 'xof', standalone: true })
export class XofPipe implements PipeTransform {
  private readonly formatter = new Intl.NumberFormat('fr-SN', {
    style: 'currency',
    currency: 'XOF',
    maximumFractionDigits: 0,
  });

  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return '—';
    }
    return this.formatter.format(value);
  }
}
