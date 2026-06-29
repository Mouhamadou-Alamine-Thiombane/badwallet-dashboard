import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

/**
 * Formate la saisie d'un numéro de téléphone sénégalais au fil de la frappe
 * (affichage "+221 77 123 45 67") tout en gardant le FormControl synchronisé
 * avec la valeur brute "+221771234567" envoyée à l'API.
 * Usage : <input formControlName="destination" appPhoneMask>
 */
@Directive({
  selector: '[appPhoneMask]',
  standalone: true,
})
export class PhoneMaskDirective {
  private readonly el = inject(ElementRef<HTMLInputElement>);
  private readonly control = inject(NgControl, { optional: true });

  @HostListener('input')
  onInput(): void {
    const raw = this.el.nativeElement.value.replace(/[^\d+]/g, '');
    const normalized = this.normalize(raw);
    this.control?.control?.setValue(normalized, { emitEvent: true });
  }

  @HostListener('blur')
  onBlur(): void {
    this.el.nativeElement.value = this.format(this.control?.control?.value ?? '');
  }

  private normalize(value: string): string {
    let digits = value.replace(/\D/g, '');
    if (digits.startsWith('221')) {
      digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);
    return digits ? `+221${digits}` : '';
  }

  private format(value: string): string {
    if (!value) return '';
    const digits = value.replace(/\D/g, '').slice(-9);
    const groups = digits.match(/.{1,2}/g) ?? [];
    return `+221 ${groups.join(' ')}`.trim();
  }
}
