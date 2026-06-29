import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { WalletApiService, NotificationService } from '../../../core/services';
import { phoneValidator, amountValidator } from '../../../shared/validators';
import { ButtonComponent } from '../../../shared/components';

@Component({
  selector: 'app-withdraw',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent],
  templateUrl: './withdraw.component.html',
  styleUrls: [ './withdraw.component.css'],
})
export class WithdrawComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly walletApi = inject(WalletApiService);
  private readonly notifications = inject(NotificationService);
  private readonly route = inject(ActivatedRoute);

  readonly submitting = signal(false);

  readonly form = this.fb.group({
    phoneNumber: ['', [Validators.required, phoneValidator()]],
    amount: [null as number | null, [Validators.required, amountValidator(100, 100)]],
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

    this.submitting.set(true);
    const { phoneNumber, amount } = this.form.getRawValue();

    this.walletApi.withdraw({ phoneNumber: phoneNumber!.trim(), amount: amount! }).subscribe({
      next: () => {
        this.notifications.success('Retrait effectué avec succès.');
        this.submitting.set(false);
        this.form.patchValue({ amount: null });
      },
      error: () => this.submitting.set(false),
    });
  }
}
