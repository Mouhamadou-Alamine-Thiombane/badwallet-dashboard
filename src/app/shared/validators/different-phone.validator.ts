import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validateur de groupe : le numéro destinataire (controlName) doit être différent
 * du numéro de l'expéditeur connecté.
 */
export function differentPhoneValidator(
  currentPhone: string,
  controlName = 'destination'
): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const destination = group.get(controlName)?.value;
    if (!destination || !currentPhone) return null;
    return destination.trim() === currentPhone.trim() ? { sameAsSender: true } : null;
  };
}
