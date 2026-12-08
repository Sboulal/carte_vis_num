import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SphereCardApiService {
  private readonly baseUrl = '/api';

  constructor(private http: HttpClient) {}

  private authHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  // Cartes NFC
  getNfcCards(): Observable<any> {
    return this.http.get(`${this.baseUrl}/cartes-nfc`, { headers: this.authHeaders() });
  }

  createNfcCard(payload: { uid: string; material: string; slug?: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/cartes-nfc`, payload, { headers: this.authHeaders() });
  }

  assignNfcCard(id: number, slug: string): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/cartes-nfc/${id}/assign`,
      { slug },
      { headers: this.authHeaders() }
    );
  }

  toggleNfcCard(id: number): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/cartes-nfc/${id}/disable`,
      {},
      { headers: this.authHeaders() }
    );
  }

  // Networking & Suivi
  getNetworkingContacts(): Observable<any> {
    return this.http.get(`${this.baseUrl}/contacts-networking`, { headers: this.authHeaders() });
  }

  updateContact(id: number, payload: Record<string, any>): Observable<any> {
    return this.http.patch(`${this.baseUrl}/contacts-networking/${id}`, payload, {
      headers: this.authHeaders(),
    });
  }

  deleteContact(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/contacts-networking/${id}`, {
      headers: this.authHeaders(),
    });
  }

  exportContactsCsv(): Observable<Blob> {
    const token = localStorage.getItem('token') || '';
    const headers = token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : undefined;
    return this.http.get(`${this.baseUrl}/contacts-networking/export`, {
      headers,
      responseType: 'blob',
    });
  }

  // Abonnements & Commandes
  getSubscriptions(): Observable<any> {
    return this.http.get(`${this.baseUrl}/abonnements`, { headers: this.authHeaders() });
  }

  subscribePlan(planId: number): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/abonnements`,
      { abonnement_id: planId, plan_id: planId },
      { headers: this.authHeaders() }
    );
  }

  getOrders(): Observable<any> {
    return this.http.get(`${this.baseUrl}/commandes`, { headers: this.authHeaders() });
  }

  createOrder(payload: { quantity: number; material: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/commandes`, payload, { headers: this.authHeaders() });
  }
}