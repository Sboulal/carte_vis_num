import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CarteService, CarteVisite } from '../../services/carte.service';
import { QrCodeBoxComponent } from '../../components/qr-code-box/qr-code-box.component';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink,QrCodeBoxComponent],
  template: `
    <div style="max-width:860px;margin:2rem auto;padding:1.5rem;font-family:sans-serif;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
        <h2 style="margin:0;">Mes cartes de visite numériques</h2>
        <button type="button" (click)="logout()"
                style="padding:0.5rem 0.9rem;border:1px solid #d1d5db;border-radius:8px;cursor:pointer;">
          Déconnexion
        </button>
      </div>

      <form (ngSubmit)="createCarte()"
            style="padding:1rem;border:1px solid #e5e7eb;border-radius:12px;margin-bottom:2rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0.75rem;">
        <input type="text" [(ngModel)]="form.prenom" name="prenom" placeholder="Prénom *" required style="padding:0.55rem;" />
        <input type="text" [(ngModel)]="form.nom" name="nom" placeholder="Nom *" required style="padding:0.55rem;" />
        <input type="text" [(ngModel)]="form.fonction" name="fonction" placeholder="Fonction" style="padding:0.55rem;" />
        <input type="text" [(ngModel)]="form.telephone" name="telephone" placeholder="Téléphone" style="padding:0.55rem;" />
        <input type="email" [(ngModel)]="form.email_public" name="email_public" placeholder="Email public" style="padding:0.55rem;" />
        <select [(ngModel)]="form.langue" name="langue" style="padding:0.55rem;">
          <option value="fr">Français (FR)</option>
          <option value="en">English (EN)</option>
          <option value="ar">العربية (AR)</option>
        </select>
        <button type="submit" [disabled]="creating"
                style="grid-column:1 / -1;padding:0.65rem 1rem;background:#111827;color:#fff;border:none;border-radius:8px;cursor:pointer;">
          {{ creating ? 'Création...' : 'Créer une carte' }}
        </button>
      </form>

      <p *ngIf="errorMsg" style="color:#dc2626;">{{ errorMsg }}</p>
      <p *ngIf="loading">Chargement des cartes...</p>

      <div *ngFor="let c of cartes"
           style="padding:1rem;border:1px solid #e5e7eb;border-radius:12px;margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
        <div>
          <strong>{{ c.prenom }} {{ c.nom }}</strong>
          <span style="margin-left:0.5rem;font-size:0.85rem;color:#4b5563;">({{ c.fonction || 'Sans fonction' }})</span>
          <div style="font-size:0.85rem;color:#6b7280;margin-top:0.25rem;">
            Slug: <code>{{ c.slug }}</code> · Vues: {{ c.vues_count }} · Langue: {{ c.langue.toUpperCase() }}
          </div>
          <div style="margin-top:0.4rem;display:flex;gap:0.75rem;font-size:0.9rem;">
            <a [routerLink]="['/c', c.slug]">Voir carte publique</a>
            <a [href]="carteService.getVcfUrl(c.slug)">Télécharger .VCF</a>
          </div>
        </div>

        <button type="button" (click)="toggle(c)"
                style="padding:0.5rem 0.9rem;border-radius:8px;border:1px solid #d1d5db;cursor:pointer;">
          {{ c.active ? 'Désactiver' : 'Activer' }}
        </button>
      </div>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  carteService = inject(CarteService);

  cartes: CarteVisite[] = [];
  loading = false;
  creating = false;
  errorMsg = '';

  form: {
    prenom: string;
    nom: string;
    fonction: string;
    telephone: string;
    email_public: string;
    langue: 'fr' | 'en' | 'ar';
  } = {
    prenom: '',
    nom: '',
    fonction: '',
    telephone: '',
    email_public: '',
    langue: 'fr',
  };

  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadCartes();
  }
  
  getPublicUrl(slug: string): string {
  return `${window.location.origin}/c/${slug}`;
}
  loadCartes(): void {
    this.loading = true;
    this.errorMsg = '';
    this.carteService.getMesCartes().subscribe({
      next: (res) => {
        this.cartes = res.data || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err?.status === 401) {
          this.auth.clearSession();
          this.router.navigate(['/login']);
          return;
        }
        this.errorMsg = err?.error?.message || 'Erreur lors du chargement des cartes.';
      },
    });
  }

  createCarte(): void {
    this.errorMsg = '';
    this.creating = true;
    this.carteService.createCarte(this.form).subscribe({
      next: (res) => {
        this.creating = false;
        this.cartes = [res.data, ...this.cartes];
        this.form = { prenom: '', nom: '', fonction: '', telephone: '', email_public: '', langue: 'fr' };
      },
      error: (err) => {
        this.creating = false;
        this.errorMsg = err?.error?.message || 'Erreur lors de la création.';
      },
    });
  }

  toggle(carte: CarteVisite): void {
    this.carteService.toggleCarte(carte.id).subscribe({
      next: (res) => {
        carte.active = res.data.active;
      },
      error: (err) => {
        this.errorMsg = err?.error?.message || 'Impossible de changer le statut.';
      },
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}