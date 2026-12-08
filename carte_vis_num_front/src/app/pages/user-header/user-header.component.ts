import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export type AppLang = 'fr' | 'en' | 'ar';

export interface HeaderNavItem {
  label: string;
  route: string;
  exact?: boolean;
  icon: 'profile' | 'nfc' | 'networking' | 'billing';
}

@Component({
  selector: 'app-user-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styles: [`
    :host {
      display: block;
      position: sticky;
      top: 0;
      z-index: 40;
    }

    .sc-nav {
      background: rgba(250, 251, 252, 0.85);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid rgba(15, 23, 42, 0.07);
      font-family: "Poppins", -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .sc-nav-inner {
      max-width: 1180px;
      margin: 0 auto;
      padding: 0.9rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .sc-brand {
      text-decoration: none;
      color: #090d16;
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      font-weight: 800;
      font-size: 1.2rem;
      letter-spacing: -0.03em;
    }

    .sc-brand-mark {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: linear-gradient(135deg, #4f46e5, #3730a3);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      font-weight: 700;
      flex-shrink: 0;
    }

    .sc-nav-links {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.9rem;
      font-weight: 500;
      color: #475569;
      flex-wrap: wrap;
    }

    .sc-nav-link {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      text-decoration: none;
      color: inherit;
      padding: 0.45rem 0.72rem;
      border-radius: 9px;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .sc-nav-link:hover {
      color: #090d16;
      background: rgba(15, 23, 42, 0.04);
    }

    .sc-nav-link.is-active {
      color: #4338ca;
      background: #eef2ff;
      font-weight: 600;
    }

    .sc-nav-icon {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      stroke-width: 1.9;
    }

    .sc-nav-actions {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      flex-wrap: wrap;
    }

    .sc-lang-switcher {
      display: inline-flex;
      background: #f1f5f9;
      border: 1px solid rgba(15, 23, 42, 0.08);
      border-radius: 9px;
      padding: 2px;
    }

    .sc-lang-btn {
      border: none;
      border-radius: 7px;
      padding: 0.32rem 0.68rem;
      font-family: "Poppins", sans-serif;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      background: transparent;
      color: #64748b;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .sc-lang-btn:hover {
      color: #090d16;
    }

    .sc-lang-btn.is-active {
      background: #ffffff;
      color: #090d16;
    }

    .sc-btn-ghost-saas {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      background: #ffffff;
      color: #0f172a;
      border: 1px solid rgba(15, 23, 42, 0.12);
      border-radius: 10px;
      padding: 0.56rem 0.98rem;
      font-family: "Poppins", sans-serif;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.15s ease, transform 0.15s ease;
    }

    .sc-btn-ghost-saas:hover {
      background: #f8fafc;
      transform: translateY(-1px);
    }

    .sc-btn-danger-saas {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      background: #fef2f2;
      color: #dc2626;
      border: 1px solid rgba(220, 38, 38, 0.2);
      border-radius: 10px;
      padding: 0.56rem 0.98rem;
      font-family: "Poppins", sans-serif;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.15s ease, transform 0.15s ease;
    }

    .sc-btn-danger-saas:hover {
      background: #fee2e2;
      transform: translateY(-1px);
    }

    .sc-btn--sm {
      padding: 0.56rem 0.98rem;
      font-size: 0.88rem;
    }

    @media (max-width: 640px) {
      .sc-nav-links {
        width: 100%;
        order: 3;
        gap: 0.25rem;
      }

      .sc-nav-link {
        font-size: 0.82rem;
        padding: 0.4rem 0.56rem;
      }
    }
  `],
  template: `
    <header class="sc-nav">
      <div class="sc-nav-inner">
        <a routerLink="/" class="sc-brand">
          <span class="sc-brand-mark">{{ brandMark }}</span>
          <span>{{ brandName }}</span>
        </a>

        <nav class="sc-nav-links" aria-label="Navigation utilisateur">
          <a
            *ngFor="let item of navItems"
            [routerLink]="item.route"
            routerLinkActive="is-active"
            [routerLinkActiveOptions]="{ exact: !!item.exact }"
            class="sc-nav-link"
          >
            <ng-container [ngSwitch]="item.icon">
              <svg *ngSwitchCase="'profile'" class="sc-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
              </svg>

              <svg *ngSwitchCase="'nfc'" class="sc-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="M9.5 9.5a4 4 0 0 1 0 5" />
                <path d="M12.5 8a6.5 6.5 0 0 1 0 8" />
              </svg>

              <svg *ngSwitchCase="'networking'" class="sc-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M16 11c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3Z" />
                <path d="M8 12c1.9 0 3.5-1.6 3.5-3.5S9.9 5 8 5 4.5 6.6 4.5 8.5 6.1 12 8 12Z" />
                <path d="M13.5 19c.5-2 2.3-3.5 4.5-3.5 1.5 0 2.9.7 3.7 1.8" />
                <path d="M2 19.5c.4-2.8 2.9-5 6-5s5.6 2.2 6 5" />
              </svg>

              <svg *ngSwitchCase="'billing'" class="sc-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
                <path d="M2.5 10h19" />
                <path d="M6.5 15h4" />
              </svg>
            </ng-container>

            <span>{{ item.label }}</span>
          </a>
        </nav>

        <div class="sc-nav-actions">
          <div class="sc-lang-switcher" role="group" aria-label="Language">
            <button
              *ngFor="let l of langs"
              type="button"
              (click)="changeLang(l)"
              class="sc-lang-btn"
              [class.is-active]="lang === l"
            >
              {{ l.toUpperCase() }}
            </button>
          </div>

          <a
            *ngIf="slug"
            [routerLink]="['/carte', slug]"
            target="_blank"
            class="sc-btn-ghost-saas sc-btn--sm"
          >
            {{ viewPublicCardLabel }}
          </a>

          <button
            type="button"
            (click)="logout.emit()"
            class="sc-btn-danger-saas sc-btn--sm"
          >
            {{ logoutLabel }}
          </button>
        </div>
      </div>
    </header>
  `,
})
export class UserHeaderComponent {
  @Input() brandName = 'SphèreCard';
  @Input() brandMark = 'CP';
  @Input() slug = '';
  @Input() lang: AppLang = 'fr';
  @Input() viewPublicCardLabel = 'Voir la carte publique';
  @Input() logoutLabel = 'Déconnexion';

  @Input() navItems: HeaderNavItem[] = [
    { label: 'Profil & Coordonnées', route: '/dashboard', exact: true, icon: 'profile' },
    { label: 'NFC & Documents PDF', route: '/mes-cartes-nfc', icon: 'nfc' },
    { label: 'Networking & Suivi', route: '/networking', icon: 'networking' },
    { label: 'Abonnements & Commandes', route: '/abonnements', icon: 'billing' },
  ];

  @Output() langChange = new EventEmitter<AppLang>();
  @Output() logout = new EventEmitter<void>();

  readonly langs: AppLang[] = ['fr', 'en', 'ar'];

  changeLang(nextLang: AppLang): void {
    this.lang = nextLang;
    this.langChange.emit(nextLang);
  }
}