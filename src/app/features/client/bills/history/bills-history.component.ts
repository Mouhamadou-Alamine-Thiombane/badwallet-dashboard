import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BillingApiService } from '../../../../core/services';
import { UserStore } from '../../../../core/state';
import { Facture } from '../../../../core/models';
import { XofPipe, DateFormatPipe } from '../../../../shared/pipes';
import { LoaderComponent } from '../../../../shared/components';

function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

@Component({
  selector: 'app-bills-history',
  standalone: true,
  imports: [CommonModule, FormsModule, XofPipe, DateFormatPipe, LoaderComponent],
  templateUrl: './bills-history.component.html',
  styleUrls: [ './bills-history.component.css'],
})
export class BillsHistoryComponent implements OnInit {
  private readonly billingApi = inject(BillingApiService);
  private readonly userStore = inject(UserStore);

  readonly factures = signal<Facture[]>([]);
  readonly loading = signal(false);
  readonly onlyPaid = signal(true);

  readonly debut = signal(isoDate(new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)));
  readonly fin = signal(isoDate(new Date()));

  readonly filtered = computed(() => {
    const list = this.factures();
    return this.onlyPaid() ? list.filter((f) => f.status === 'PAID') : list;
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const walletCode = this.userStore.user()?.walletCode;
    if (!walletCode) return;

    this.loading.set(true);
    this.billingApi.getFacturesByPeriod(walletCode, this.debut(), this.fin()).subscribe({
      next: (list) => {
        this.factures.set(list ?? []);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
