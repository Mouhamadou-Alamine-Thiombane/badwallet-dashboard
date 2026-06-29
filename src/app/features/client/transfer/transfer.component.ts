import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WalletApiService, NotificationService } from '../../../core/services';
import { BalanceStore, TransactionsStore, UserStore } from '../../../core/state';
import {
  amountValidator,
  differentPhoneValidator,
  phoneValidator,
  sufficientBalanceValidator,
} from '../../../shared/validators';
import { ButtonComponent } from '../../../shared/components';
import { XofPipe } from '../../../shared/pipes';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent, XofPipe],
  templateUrl: './transfer.component.html',
  styleUrls: [ './transfer.component.css'],
})
export class TransferComponent {
  private readonly fb = inject(FormBuilder);
  private readonly walletApi = inject(WalletApiService);
  private readonly notifications = inject(NotificationService);
  readonly balanceStore = inject(BalanceStore);
  private readonly transactionsStore = inject(TransactionsStore);
  private readonly userStore = inject(UserStore);

  readonly submitting = signal(false);
  private readonly currentPhone = this.userStore.user()?.phone ?? '';

  readonly form = this.fb.group(
    {
      destination: ['', [Validators.required, phoneValidator()]],
      amount: [null as number | null, [Validators.required, amountValidator(100, 100)]],
      description: ['', [Validators.maxLength(100)]],
    },
    {
      validators: [
        differentPhoneValidator(this.currentPhone),
        sufficientBalanceValidator(() => this.balanceStore.balance()),
      ],
    }
  );

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { destination, amount, description } = this.form.getRawValue();
    this.submitting.set(true);

    this.walletApi
      .transfer({
        senderPhone: this.currentPhone,
        receiverPhone: destination!.trim(),
        amount: amount!,
        description: description ?? undefined,
      })
      .subscribe({
        next: () => {
          this.notifications.success(`Transfert de ${amount} XOF effectué avec succès.`);
          this.balanceStore.applyDelta(-amount!);
          this.balanceStore.refresh(this.currentPhone);
          this.transactionsStore.loadTransactions(this.currentPhone);
          this.submitting.set(false);
          this.form.reset();
        },
        error: () => this.submitting.set(false),
      });
  }
}
