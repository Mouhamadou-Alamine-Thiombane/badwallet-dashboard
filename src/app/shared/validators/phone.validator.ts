import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const SN_PHONE_REGEX = /^\+221[0-9]{9}$/;

/**
 * Valide le format d'un numéro de téléphone sénégalais : +221 suivi de 9 chiffres.
 */
export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value;
    if (!value) return null; // laisser `required` gérer le champ vide
    return SN_PHONE_REGEX.test(value.trim()) ? null : { invalidPhone: true };
  };
}
