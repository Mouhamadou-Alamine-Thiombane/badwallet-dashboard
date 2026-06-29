import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin, of } from 'rxjs';
import { BillingApiService, NotificationService, WalletApiService } from '../../../../core/services';
import { BalanceStore, UserStore } from '../../../../core/state';
import { Facture } from '../../../../core/models';
import { XofPipe, DateFormatPipe } from '../../../../shared/pipes';
import { LoaderComponent } from '../../../../shared/components';

const PROVIDERS = ['WOYAFAL', 'ISM'];

@Component({
  selector: 'app-current-bills',
  standalone: true,
  imports: [CommonModule, FormsModule, XofPipe, DateFormatPipe, LoaderComponent],
  templateUrl: './current-bills.component.html',
  styleUrls: [ './current-bills.component.css'],
})
export class CurrentBillsComponent implements OnInit {
  private readonly billingApi = inject(BillingApiService);
  private readonly walletApi = inject(WalletApiService);
  private readonly notifications = inject(NotificationService);
  private readonly userStore = inject(UserStore);
  readonly balanceStore = inject(BalanceStore);

  readonly providers = PROVIDERS;
  readonly selectedProvider = signal<string>('');
  readonly factures = signal<Facture[]>([]);
  readonly selectedRefs = signal<Set<string>>(new Set());
  readonly loading = signal(false);
  readonly paying = signal(false);

  readonly totalSelected = computed(() => {
    const refs = this.selectedRefs();
    return this.factures()
      .filter((f) => refs.has(f.reference))
      .reduce((sum, f) => sum + f.amount, 0);
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const walletCode = this.userStore.user()?.walletCode;
    if (!walletCode) return;

    this.loading.set(true);
    this.selectedRefs.set(new Set());
    this.billingApi.getCurrentFactures(walletCode, this.selectedProvider() || undefined).subscribe({
      next: (list) => {
        this.factures.set(list ?? []);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  onProviderChange(provider: string): void {
    this.selectedProvider.set(provider);
    this.load();
  }

  isSelected(ref: string): boolean {
    return this.selectedRefs().has(ref);
  }

  toggle(ref: string): void {
    const next = new Set(this.selectedRefs());
    next.has(ref) ? next.delete(ref) : next.add(ref);
    this.selectedRefs.set(next);
  }

  payerSelection(): void {
    const phoneNumber = this.userStore.user()?.phone;
    const refs = this.selectedRefs();
    if (!phoneNumber || refs.size === 0) return;

    // Les factures sélectionnées peuvent appartenir à plusieurs fournisseurs ;
    // l'API exige un appel par fournisseur (serviceName + factureReferences).
    const byProvider = new Map<string, string[]>();
    for (const facture of this.factures()) {
      if (refs.has(facture.reference)) {
        const group = byProvider.get(facture.unite) ?? [];
        group.push(facture.reference);
        byProvider.set(facture.unite, group);
      }
    }

    if (byProvider.size === 0) return;

    this.paying.set(true);
    const calls = Array.from(byProvider.entries()).map(([serviceName, factureReferences]) =>
      this.walletApi.payFactures({ phoneNumber, serviceName, factureReferences })
    );

    forkJoin(calls.length ? calls : [of(null)]).subscribe({
      next: () => {
        this.notifications.success('Factures payées avec succès.');
        this.balanceStore.refresh(phoneNumber);
        this.paying.set(false);
        this.load();
      },
      error: () => this.paying.set(false),
    });
  }
}
