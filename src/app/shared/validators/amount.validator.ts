import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Valide qu'un montant est un nombre strictement positif et, optionnellement,
 * un multiple d'un pas donné (par défaut 100 XOF, plus petite coupure courante).
 */
export function amountValidator(min = 1, step = 100): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === undefined || value === '') return null;

    const amount = Number(value);
    if (Number.isNaN(amount)) return { invalidAmount: true };
    if (amount < min) return { amountTooLow: { min } };
    if (step > 0 && amount % step !== 0) return { amountNotMultiple: { step } };

    return null;
  };
}
