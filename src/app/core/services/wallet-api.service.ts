import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreateWalletDto,
  DepositDto,
  PagedResponse,
  PayFactureDto,
  PayFacturesDto,
  Transaction,
  TransferDto,
  Wallet,
  WithdrawDto,
} from '../models';

/**
 * Centralise tous les appels HTTP vers /api/wallets/*.
 */
@Injectable({ providedIn: 'root' })
export class WalletApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/wallets`;

  /** GET /api/wallets?page=&size= */
  listWallets(page = 0, size = 10): Observable<PagedResponse<Wallet>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PagedResponse<Wallet>>(this.base, { params });
  }

  /** POST /api/wallets */
  createWallet(payload: CreateWalletDto): Observable<Wallet> {
    return this.http.post<Wallet>(this.base, payload);
  }

  /** GET /api/wallets/{phone} */
  getWallet(phone: string): Observable<Wallet> {
    return this.http.get<Wallet>(`${this.base}/${encodeURIComponent(phone)}`);
  }

  /** GET /api/wallets/{phone}/balance */
  getBalance(phone: string): Observable<number> {
    return this.http.get<number>(`${this.base}/${encodeURIComponent(phone)}/balance`);
  }

  /** POST /api/wallets/{id}/deposit */
  deposit(walletId: number, payload: DepositDto): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.base}/${walletId}/deposit`, payload);
  }

  /** POST /api/wallets/withdraw (frais de 1%, plafond 5000 XOF) */
  withdraw(payload: WithdrawDto): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.base}/withdraw`, payload);
  }

  /** POST /api/wallets/transfer */
  transfer(payload: TransferDto): Observable<void> {
    return this.http.post<void>(`${this.base}/transfer`, payload);
  }

  /** POST /api/wallets/pay (paiement d'une facture en cours, montant libre) */
  payFacture(payload: PayFactureDto): Observable<unknown> {
    return this.http.post(`${this.base}/pay`, payload);
  }

  /** POST /api/wallets/pay-factures (paiement de factures référencées) */
  payFactures(payload: PayFacturesDto): Observable<unknown> {
    return this.http.post(`${this.base}/pay-factures`, payload);
  }

  /** GET /api/wallets/{phone}/transactions */
  getTransactions(phone: string): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.base}/${encodeURIComponent(phone)}/transactions`);
  }

  /** POST /api/wallets/seed?numWallets=&eventsPerWallet= (utilitaire de développement) */
  seed(numWallets = 10, eventsPerWallet = 100): Observable<unknown> {
    const params = new HttpParams()
      .set('numWallets', numWallets)
      .set('eventsPerWallet', eventsPerWallet);
    return this.http.post(`${this.base}/seed`, null, { params });
  }
}
