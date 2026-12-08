import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-user-topbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="bg-white border-b border-slate-200/80">
      <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div class="flex items-center gap-6">
          <a routerLink="/dashboard" class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-sm">
              SC
            </span>
            <span class="font-semibold text-slate-900">SphèreCard</span>
          </a>

          <nav class="hidden md:flex items-center gap-1 text-sm">
            <a
              routerLink="/dashboard"
              routerLinkActive="bg-indigo-50 text-indigo-700 font-medium"
              [routerLinkActiveOptions]="{ exact: true }"
              class="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900"
            >
              Profil & Carte
            </a>
            <a
              routerLink="/mes-cartes-nfc"
              routerLinkActive="bg-indigo-50 text-indigo-700 font-medium"
              class="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900"
            >
              NFC & PDF
            </a>
            <a
              routerLink="/networking"
              routerLinkActive="bg-indigo-50 text-indigo-700 font-medium"
              class="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900"
            >
              Networking
            </a>
            <a
              routerLink="/abonnements"
              routerLinkActive="bg-indigo-50 text-indigo-700 font-medium"
              class="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900"
            >
              Abonnements & Commandes
            </a>
          </nav>
        </div>

        <div class="flex items-center gap-2">
          <div class="flex items-center border border-slate-200 rounded-lg overflow-hidden text-xs font-semibold">
            <button
              type="button"
              (click)="setLang('fr')"
              [class]="lang === 'fr' ? 'px-2.5 py-1 bg-indigo-600 text-white' : 'px-2.5 py-1 text-slate-600 hover:bg-slate-50'"
            >
              FR
            </button>
            <button
              type="button"
              (click)="setLang('en')"
              [class]="lang === 'en' ? 'px-2.5 py-1 bg-indigo-600 text-white' : 'px-2.5 py-1 text-slate-600 hover:bg-slate-50'"
            >
              EN
            </button>
            <button
              type="button"
              (click)="setLang('ar')"
              [class]="lang === 'ar' ? 'px-2.5 py-1 bg-indigo-600 text-white' : 'px-2.5 py-1 text-slate-600 hover:bg-slate-50'"
            >
              AR
            </button>
          </div>

          <a
            *ngIf="slug"
            [routerLink]="['/carte', slug]"
            target="_blank"
            class="hidden sm:inline-flex px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            Voir la carte publique
          </a>

          <button
            type="button"
            (click)="logout()"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </header>
  `,
})
export class UserTopbarComponent {
  @Input() slug = 'youssef-benali';
  lang: 'fr' | 'en' | 'ar' = 'fr';

  constructor(private router: Router) {}

  setLang(nextLang: 'fr' | 'en' | 'ar'): void {
    this.lang = nextLang;
    document.documentElement.lang = nextLang;
    document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}