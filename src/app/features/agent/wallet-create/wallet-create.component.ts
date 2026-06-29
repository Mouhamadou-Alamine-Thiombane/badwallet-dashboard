import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WalletApiService, NotificationService } from '../../../core/services';
import { phoneValidator, amountValidator } from '../../../shared/validators';
import { ButtonComponent } from '../../../shared/components';

@Component({
  selector: 'app-wallet-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent],
  templateUrl: './wallet-create.component.html',
  styleUrls: [ './wallet-create.component.css'],
})
export class WalletCreateComponent {
  private readonly fb = inject(FormBuilder);
  private readonly walletApi = inject(WalletApiService);
  private readonly notifications = inject(NotificationService);

  readonly submitting = signal(false);

  readonly form = this.fb.group({
    phoneNumber: ['', [Validators.required, phoneValidator()]],
    email: ['', [Validators.required, Validators.email]],
    initialBalance: [0, [Validators.required, amountValidator(0, 1)]],
    code: ['', [Validators.required]],
    currency: ['XOF', [Validators.required]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.walletApi.createWallet(this.form.getRawValue() as any).subscribe({
      next: () => {
        this.notifications.success('Portefeuille créé avec succès.');
        this.submitting.set(false);
        this.form.reset({ currency: 'XOF', initialBalance: 0 });
      },
      error: () => this.submitting.set(false),
    });
  }
}
