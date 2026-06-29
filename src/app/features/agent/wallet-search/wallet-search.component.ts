import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { WalletApiService } from '../../../core/services';
import { Wallet } from '../../../core/models';
import { XofPipe, PhonePipe, DateFormatPipe } from '../../../shared/pipes';
import { LoaderComponent, SearchBarComponent } from '../../../shared/components';

@Component({
  selector: 'app-wallet-search',
  standalone: true,
  imports: [CommonModule, XofPipe, PhonePipe, DateFormatPipe, LoaderComponent, SearchBarComponent],
  templateUrl: './wallet-search.component.html',
  styleUrls: [ './wallet-search.component.css'],
})
export class WalletSearchComponent {
  private readonly walletApi = inject(WalletApiService);
  private readonly router = inject(Router);

  readonly wallet = signal<Wallet | null>(null);
  readonly loading = signal(false);
  readonly notFound = signal(false);

  search(phone: string): void {
    if (!phone) return;
    this.loading.set(true);
    this.notFound.set(false);
    this.wallet.set(null);

    this.walletApi.getWallet(phone.trim()).subscribe({
      next: (wallet) => {
        this.wallet.set(wallet);
        this.loading.set(false);
      },
      error: () => {
        this.notFound.set(true);
        this.loading.set(false);
      },
    });
  }

  goToDeposit(): void {
    this.router.navigate(['/agent/deposit'], { queryParams: { phone: this.wallet()?.phoneNumber } });
  }

  goToWithdraw(): void {
    this.router.navigate(['/agent/withdraw'], { queryParams: { phone: this.wallet()?.phoneNumber } });
  }
}
