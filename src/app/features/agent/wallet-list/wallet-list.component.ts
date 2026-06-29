import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { WalletApiService } from '../../../core/services';
import { Wallet } from '../../../core/models';
import { XofPipe, PhonePipe, DateFormatPipe } from '../../../shared/pipes';
import { LoaderComponent, PaginationComponent } from '../../../shared/components';
import { HighlightDirective } from '../../../shared/directives';

@Component({
  selector: 'app-wallet-list',
  standalone: true,
  imports: [CommonModule, XofPipe, PhonePipe, DateFormatPipe, LoaderComponent, PaginationComponent, HighlightDirective],
  templateUrl: './wallet-list.component.html',
  styleUrls: [ './wallet-list.component.css'],
})
export class WalletListComponent implements OnInit {
  private readonly walletApi = inject(WalletApiService);

  readonly wallets = signal<Wallet[]>([]);
  readonly loading = signal(false);
  readonly page = signal(0);
  readonly totalPages = signal(1);
  readonly pageSize = 10;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.walletApi.listWallets(this.page(), this.pageSize).subscribe({
      next: (res) => {
        this.wallets.set(res.content ?? []);
        this.totalPages.set(res.totalPages ?? 1);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  onPageChange(page: number): void {
    this.page.set(page);
    this.load();
  }
}
