import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface CarteVisite {
  id: string;
  slug: string;
  qr_token: string;
  nom: string;
  prenom: string;
  fonction?: string | null;
  telephone?: string | null;
  email_public?: string | null;
  whatsapp?: string | null;
  linkedin?: string | null;
  site_web?: string | null;
  presentation?: string | null;
  produits_services?: string | null;
  adresse?: string | null;
  langue: 'fr' | 'en' | 'ar';
  active: boolean;
  vues_count: number;
  entreprise?: {
    id: string;
    nom: string;
    activite?: string | null;
    site_web?: string | null;
  } | null;
}

@Injectable({ providedIn: 'root' })
export class CarteService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  getMesCartes(): Observable<{ data: CarteVisite[] }> {
    return this.http.get<{ data: CarteVisite[] }>('/api/cartes', {
      headers: this.auth.authHeaders(),
    });
  }

  createCarte(payload: Partial<CarteVisite>): Observable<{ message: string; data: CarteVisite }> {
    return this.http.post<{ message: string; data: CarteVisite }>('/api/cartes', payload, {
      headers: this.auth.authHeaders(),
    });
  }

  toggleCarte(id: string): Observable<{ message: string; data: CarteVisite }> {
    return this.http.patch<{ message: string; data: CarteVisite }>(`/api/cartes/${id}/toggle`, {}, {
      headers: this.auth.authHeaders(),
    });
  }

  getCartePublique(slug: string): Observable<{ data: CarteVisite }> {
    return this.http.get<{ data: CarteVisite }>(`/api/public/cartes/${slug}`);
  }

  getVcfUrl(slug: string): string {
    return `/api/public/cartes/${slug}/vcf`;
  }

  envoyerContact(
    slug: string,
    payload: {
      nom_complet: string;
      email?: string;
      telephone?: string;
      entreprise?: string;
      fonction?: string;
      notes?: string;
      consentement_collecte: boolean;
    }
  ): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`/api/public/cartes/${slug}/contacts`, payload);
  }
}