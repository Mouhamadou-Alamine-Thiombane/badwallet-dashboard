import { Pipe, PipeTransform } from '@angular/core';

/**
 * Formate un numéro sénégalais : +221779998877 -> "+221 77 999 88 77"
 */
@Pipe({ name: 'phone', standalone: true })
export class PhonePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';
    const digits = value.replace(/\D/g, '');
    const withCountry = digits.startsWith('221') ? digits : `221${digits.slice(-9)}`;
    const national = withCountry.slice(3); // 9 chiffres
    const groups = national.match(/.{1,2}/g) ?? [];
    return `+221 ${groups.join(' ')}`.trim();
  }
}
