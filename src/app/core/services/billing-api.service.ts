import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Facture } from '../models';

/**
 * Centralise les appels vers le proxy /api/external/factures/* exposé par badwallet-api,
 * lui-même relayé vers le payment-service (port 8081).
 */
@Injectable({ providedIn: 'root' })
export class BillingApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/external/factures`;

  /** GET /api/external/factures/{walletCode}/current?unite= */
  getCurrentFactures(walletCode: string, unite?: string): Observable<Facture[]> {
    let params = new HttpParams();
    if (unite) {
      params = params.set('unite', unite);
    }
    return this.http.get<Facture[]>(`${this.base}/${encodeURIComponent(walletCode)}/current`, { params });
  }

  /** GET /api/external/factures/{walletCode}/periode?debut=&fin= */
  getFacturesByPeriod(walletCode: string, debut: string, fin: string): Observable<Facture[]> {
    const params = new HttpParams().set('debut', debut).set('fin', fin);
    return this.http.get<Facture[]>(`${this.base}/${encodeURIComponent(walletCode)}/periode`, { params });
  }
}
