import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

export type AppLang = 'fr' | 'en' | 'ar';
export type UserRole = 'user' | 'entreprise' | 'admin';

export interface NavItem {
  id: string;
  label: string;
  icon?: string;
  route?: string | any[];
  roles?: UserRole[]; // إلى خليتيه خاوي كيبان للجميع
  badge?: string;
  disabled?: boolean;
  children?: NavItem[];
}

export interface ShellUiLabels {
  brandName: string;
  logout: string;
  menuOpen: string;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  {
    id: 'user-space',
    label: 'Espace Utilisateur',
    icon: '👤',
    route: '/dashboard',
    roles: ['user', 'entreprise', 'admin'],
  },
  {
    id: 'entreprise-space',
    label: 'Espace Entreprise',
    icon: '🏢',
    route: '/entreprise',
    roles: ['entreprise', 'admin'],
  },
  {
    id: 'admin-space',
    label: 'Administration',
    icon: '🛡️',
    route: '/admin',
    roles: ['admin'],
  },
];

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />

    <style>
      .sc-shell {
        min-height: 100vh;
        display: flex;
        background: #F4F7FB;
        color: #0F172A;
        font-family: 'Poppins', sans-serif;
      }

      .sc-sidebar {
        width: 274px;
        flex-shrink: 0;
        background: #FFFFFF;
        border-inline-end: 1px solid #E2E8F0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 1.35rem 1rem;
        box-sizing: border-box;
        position: sticky;
        top: 0;
        height: 100vh;
        z-index: 40;
        transition: transform 0.22s ease;
        overflow-y: auto;
      }

      .sc-brand {
        display: inline-flex;
        align-items: center;
        gap: 0.7rem;
        text-decoration: none;
        color: #0F172A;
        font-weight: 800;
        font-size: 1.2rem;
        letter-spacing: -0.02em;
        padding: 0.25rem 0.5rem 1.15rem;
      }

      .sc-brand-badge {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        background: linear-gradient(135deg, #4F46E5, #0EA5E9);
        color: #FFFFFF;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 0.88rem;
        font-weight: 700;
        box-shadow: 0 8px 20px rgba(79, 70, 229, 0.25);
      }

      .sc-nav-list {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }

      .sc-nav-group {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }

      .sc-nav-link {
        width: 100%;
        box-sizing: border-box;
        border: none;
        background: transparent;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.65rem;
        padding: 0.72rem 0.9rem;
        border-radius: 12px;
        text-decoration: none;
        color: #334155;
        font-family: 'Poppins', sans-serif;
        font-size: 0.88rem;
        font-weight: 600;
        transition: all 0.18s ease;
        text-align: start;
      }

      .sc-nav-link-main {
        display: flex;
        align-items: center;
        gap: 0.65rem;
        min-width: 0;
      }

      .sc-nav-link:hover:not(.disabled) {
        background: #F1F5F9;
        color: #0F172A;
      }

      .sc-nav-link.active {
        background: linear-gradient(135deg, #4F46E5, #4338CA);
        color: #FFFFFF;
        box-shadow: 0 8px 20px rgba(79, 70, 229, 0.22);
      }

      .sc-nav-link.disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }

      .sc-nav-badge {
        font-size: 0.68rem;
        font-weight: 700;
        padding: 0.15rem 0.45rem;
        border-radius: 999px;
        background: #EEF2FF;
        color: #4F46E5;
        white-space: nowrap;
      }

      .sc-nav-link.active .sc-nav-badge {
        background: rgba(255, 255, 255, 0.22);
        color: #FFFFFF;
      }

      .sc-sub-list {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
        padding-inline-start: 1.45rem;
        margin-top: 0.15rem;
      }

      .sc-sub-link {
        padding: 0.52rem 0.75rem;
        font-size: 0.83rem;
        font-weight: 500;
      }

      .sc-shell-main {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
      }

      .sc-topbar {
        position: sticky;
        top: 0;
        z-index: 30;
        background: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(12px);
        border-bottom: 1px solid #E2E8F0;
        padding: 0.85rem 1.5rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
      }

      .sc-topbar-actions {
        display: flex;
        align-items: center;
        gap: 0.65rem;
        flex-wrap: wrap;
      }

      .sc-lang-group {
        display: inline-flex;
        background: #F1F5F9;
        border: 1px solid #CBD5E1;
        border-radius: 12px;
        padding: 3px;
      }

      .sc-lang-btn {
        border: none;
        border-radius: 9px;
        padding: 0.32rem 0.65rem;
        font-family: 'Poppins', sans-serif;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
        background: transparent;
        color: #334155;
      }

      .sc-lang-btn.active {
        background: #4F46E5;
        color: #FFFFFF;
      }

      .sc-logout-btn {
        background: #FEF2F2;
        color: #DC2626;
        border: 1px solid #FECACA;
        border-radius: 10px;
        padding: 0.45rem 0.8rem;
        font-family: 'Poppins', sans-serif;
        font-size: 0.82rem;
        font-weight: 600;
        cursor: pointer;
        margin-top: 1rem;
      }

      .sc-burger-btn {
        display: none;
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        border-radius: 10px;
        padding: 0.45rem 0.75rem;
        font-family: 'Poppins', sans-serif;
        font-size: 0.85rem;
        font-weight: 700;
        color: #0F172A;
        cursor: pointer;
      }

      .sc-backdrop {
        display: none;
      }

      .sc-content {
        flex: 1;
        padding: 1.75rem 1.5rem 3rem;
        max-width: 1280px;
        width: 100%;
        margin: 0 auto;
        box-sizing: border-box;
      }

      @media (max-width: 960px) {
        .sc-burger-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }

        .sc-sidebar {
          position: fixed;
          inset-inline-start: 0;
          top: 0;
          transform: translateX(-100%);
        }

        .sc-shell[dir='rtl'] .sc-sidebar {
          transform: translateX(100%);
        }

        .sc-sidebar.open {
          transform: translateX(0);
        }

        .sc-backdrop.open {
          display: block;
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.35);
          z-index: 35;
        }
      }
    </style>

    <div class="sc-shell" [dir]="lang === 'ar' ? 'rtl' : 'ltr'">
      <div
        class="sc-backdrop"
        [class.open]="mobileMenuOpen"
        (click)="mobileMenuOpen = false"
      ></div>

      <aside class="sc-sidebar" [class.open]="mobileMenuOpen">
        <div>
          <a routerLink="/" class="sc-brand" (click)="mobileMenuOpen = false">
            <span class="sc-brand-badge">CP</span>
            <span>{{ labels.brandName }}</span>
          </a>

          <nav class="sc-nav-list">
            <ng-container *ngFor="let item of visibleNavItems; trackBy: trackById">
              <div class="sc-nav-group">
                <!-- عنصر عادي برابط -->
                <a
                  *ngIf="item.route && !item.disabled"
                  [routerLink]="item.route"
                  routerLinkActive="active"
                  [routerLinkActiveOptions]="{ exact: item.route === '/' || item.route === '/dashboard' }"
                  class="sc-nav-link"
                  (click)="mobileMenuOpen = false"
                >
                  <span class="sc-nav-link-main">
                    <span *ngIf="item.icon">{{ item.icon }}</span>
                    <span>{{ item.label }}</span>
                  </span>
                  <span *ngIf="item.badge" class="sc-nav-badge">{{ item.badge }}</span>
                </a>

                <!-- عنصر فيه sub-menu ولا معطل -->
                <button
                  *ngIf="!item.route || item.disabled"
                  type="button"
                  class="sc-nav-link"
                  [class.disabled]="item.disabled"
                  [disabled]="item.disabled"
                  (click)="toggleGroup(item)"
                >
                  <span class="sc-nav-link-main">
                    <span *ngIf="item.icon">{{ item.icon }}</span>
                    <span>{{ item.label }}</span>
                  </span>
                  <span *ngIf="item.badge" class="sc-nav-badge">{{ item.badge }}</span>
                  <span *ngIf="item.children?.length">{{ isExpanded(item.id) ? '▾' : '▸' }}</span>
                </button>

                <!-- عناصر فرعية -->
                <div *ngIf="item.children?.length && isExpanded(item.id)" class="sc-sub-list">
                  <ng-container *ngFor="let child of filterByRoles(item.children); trackBy: trackById">
                    <a
                      *ngIf="child.route && !child.disabled"
                      [routerLink]="child.route"
                      routerLinkActive="active"
                      class="sc-nav-link sc-sub-link"
                      (click)="mobileMenuOpen = false"
                    >
                      <span class="sc-nav-link-main">
                        <span *ngIf="child.icon">{{ child.icon }}</span>
                        <span>{{ child.label }}</span>
                      </span>
                      <span *ngIf="child.badge" class="sc-nav-badge">{{ child.badge }}</span>
                    </a>
                  </ng-container>
                </div>
              </div>
            </ng-container>
          </nav>
        </div>

        <button type="button" (click)="logout()" class="sc-logout-btn" style="width: 100%;">
          {{ labels.logout }}
        </button>
      </aside>

      <div class="sc-shell-main">
        <header class="sc-topbar">
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <button
              type="button"
              class="sc-burger-btn"
              (click)="mobileMenuOpen = !mobileMenuOpen"
            >
              ☰ {{ labels.menuOpen }}
            </button>
          </div>

          <div class="sc-topbar-actions">
            <ng-content select="[shell-actions]"></ng-content>

            <div class="sc-lang-group">
              <button
                *ngFor="let l of langs"
                type="button"
                class="sc-lang-btn"
                [class.active]="lang === l"
                (click)="onLangSelect(l)"
              >
                {{ l.toUpperCase() }}
              </button>
            </div>
          </div>
        </header>

        <main class="sc-content">
          <ng-content></ng-content>
        </main>
      </div>
    </div>
  `,
})
export class AppShellComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  @Input() lang: AppLang = 'fr';
  @Output() langChange = new EventEmitter<AppLang>();

  @Input() currentRole: UserRole = 'user';
  @Input() navItems: NavItem[] = DEFAULT_NAV_ITEMS;

  @Input() labels: ShellUiLabels = {
    brandName: 'SphèreCard',
    logout: 'Déconnexion',
    menuOpen: 'Menu',
  };

  langs: AppLang[] = ['fr', 'en', 'ar'];
  mobileMenuOpen = false;
  expandedIds = new Set<string>(['entreprise-space', 'admin-space']);

  get visibleNavItems(): NavItem[] {
    return this.filterByRoles(this.navItems);
  }

  filterByRoles(items?: NavItem[]): NavItem[] {
    if (!items?.length) return [];
    return items.filter((item) => !item.roles?.length || item.roles.includes(this.currentRole));
  }

  toggleGroup(item: NavItem): void {
    if (item.disabled || !item.children?.length) return;
    if (this.expandedIds.has(item.id)) {
      this.expandedIds.delete(item.id);
    } else {
      this.expandedIds.add(item.id);
    }
  }

  isExpanded(id: string): boolean {
    return this.expandedIds.has(id);
  }

  trackById(_index: number, item: NavItem): string {
    return item.id;
  }

  onLangSelect(nextLang: AppLang): void {
    this.lang = nextLang;
    this.langChange.emit(nextLang);
  }

  logout(): void {
    this.auth.logout?.();
    this.router.navigate(['/login']);
  }
}