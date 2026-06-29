import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { switchMap } from 'rxjs';
import { WalletApiService, NotificationService } from '../../../core/services';
import { phoneValidator, amountValidator } from '../../../shared/validators';
import { XofPipe } from '../../../shared/pipes';
import { ButtonComponent } from '../../../shared/components';

@Component({
  selector: 'app-deposit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent, XofPipe],
  templateUrl: './deposit.component.html',
  styleUrls: [ './deposit.component.css'],
})
export class DepositComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly walletApi = inject(WalletApiService);
  private readonly notifications = inject(NotificationService);
  private readonly route = inject(ActivatedRoute);

  readonly submitting = signal(false);

  readonly form = this.fb.group({
    phoneNumber: ['', [Validators.required, phoneValidator()]],
    amount: [null as number | null, [Validators.required, amountValidator(100, 100)]],
    paymentMethod: ['CREDIT_CARD', [Validators.required]],
  });

  ngOnInit(): void {
    const phone = this.route.snapshot.queryParamMap.get('phone');
    if (phone) {
      this.form.patchValue({ phoneNumber: phone });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { phoneNumber, amount, paymentMethod } = this.form.getRawValue();
    this.submitting.set(true);

    // L'API attend l'ID numérique du portefeuille pour le dépôt : on le résout
    // d'abord à partir du numéro de téléphone saisi par l'agent.
    this.walletApi
      .getWallet(phoneNumber!.trim())
      .pipe(
        switchMap((wallet) =>
          this.walletApi.deposit(wallet.id, { amount: amount!, paymentMethod: paymentMethod! })
        )
      )
      .subscribe({
        next: () => {
          this.notifications.success(`Dépôt effectué avec succès.`);
          this.submitting.set(false);
          this.form.patchValue({ amount: null });
        },
        error: () => this.submitting.set(false),
      });
  }
}
