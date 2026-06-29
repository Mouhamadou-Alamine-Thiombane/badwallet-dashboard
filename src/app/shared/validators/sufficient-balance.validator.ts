import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validateur de groupe : le montant saisi (controlName) ne doit pas dépasser le solde
 * disponible. `getBalance` est une fonction (et non une valeur) afin de toujours lire
 * la valeur la plus récente du Signal BalanceStore au moment de la validation.
 */
export function sufficientBalanceValidator(
  getBalance: () => number,
  controlName = 'amount'
): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const amount = Number(group.get(controlName)?.value);
    if (!amount || Number.isNaN(amount)) return null;
    return amount > getBalance() ? { insufficientBalance: true } : null;
  };
}
