import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

type AccountType = 'individual' | 'company';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />

    <style>
      .sc-auth-split {
        min-height: 100dvh;
        width: 100%;
        display: grid;
        grid-template-columns: 1.25fr 0.75fr;
        font-family: 'Poppins', sans-serif;
        background: #FFFFFF;
        color: #0F172A;
      }

      @media (min-width: 901px) {
        .sc-auth-split {
          height: 100dvh;
          min-height: 0;
          overflow: hidden;
        }

        .sc-auth-left,
        .sc-auth-right {
          height: 100%;
          overflow: hidden;
        }
      }

      .sc-auth-left {
        position: relative;
        background: #FFFFFF;
        padding: 1.5rem 2rem 1.75rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1rem;
        overflow: hidden;
        box-sizing: border-box;
      }

      .sc-auth-brand {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 0.7rem;
        text-decoration: none;
        color: #0F172A;
        font-weight: 800;
        font-size: 1.25rem;
        letter-spacing: -0.02em;
        width: fit-content;
        flex-shrink: 0;
      }

      .sc-auth-brand-badge {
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

      .sc-auth-art-wrap {
        position: relative;
        z-index: 1;
        flex: 1;
        width: 100%;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .sc-auth-art-img {
        width: 100%;
        height: 100%;
        max-height: 100%;
        object-fit: contain;
        display: block;
        filter: brightness(1.035) contrast(1.02);
        -webkit-mask-image:
          linear-gradient(to right, transparent 0%, #000 5%, #000 94%, transparent 100%),
          linear-gradient(to bottom, transparent 0%, #000 5%, #000 94%, transparent 100%);
        -webkit-mask-composite: source-in;
        mask-image:
          linear-gradient(to right, transparent 0%, #000 5%, #000 94%, transparent 100%),
          linear-gradient(to bottom, transparent 0%, #000 5%, #000 94%, transparent 100%);
        mask-composite: intersect;
      }

      .sc-auth-right {
        background: #FFFFFF;
        padding: 1.25rem 2rem;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        position: relative;
        box-sizing: border-box;
      }

      .sc-back-landing-btn {
        position: absolute;
        top: 1.25rem;
        right: 1.5rem;
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.45rem 0.85rem;
        border-radius: 10px;
        border: 1px solid #E2E8F0;
        background: #F8FAFC;
        color: #334155;
        text-decoration: none;
        font-size: 0.78rem;
        font-weight: 600;
        white-space: nowrap;
        flex-shrink: 0;
        z-index: 5;
        transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
      }

      .sc-back-landing-btn:hover {
        background: #EEF2FF;
        border-color: #C7D2FE;
        color: #4338CA;
      }

      .sc-auth-form-box {
        width: 100%;
        max-width: 410px;
        background: #FFFFFF;
        padding: 0.9rem 1.85rem;
        box-sizing: border-box;
      }

      .sc-auth-title {
        margin: 0 0 0.25rem;
        text-align: center;
        font-size: 1.55rem;
        font-weight: 800;
        color: #4338CA;
        letter-spacing: -0.025em;
      }

      .sc-auth-subtitle {
        margin: 0 0 1rem;
        text-align: center;
        font-size: 0.83rem;
        color: #475569;
        line-height: 1.45;
      }

      .sc-type-switch {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.45rem;
        background: #F1F5F9;
        border: 1px solid #E2E8F0;
        border-radius: 12px;
        padding: 3px;
        margin-bottom: 0.95rem;
      }

      .sc-type-btn {
        border: none;
        border-radius: 9px;
        padding: 0.45rem 0.6rem;
        font-family: 'Poppins', sans-serif;
        font-size: 0.78rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .sc-field-group {
        margin-bottom: 0.8rem;
      }

      .sc-field-label {
        display: block;
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #334155;
        margin-bottom: 0.28rem;
      }

      .sc-field-input {
        width: 100%;
        padding: 0.58rem 0.82rem;
        border: 1px solid #CBD5E1;
        border-radius: 11px;
        font-family: 'Poppins', sans-serif;
        font-size: 0.86rem;
        color: #0F172A;
        background: #F8FAFC;
        box-sizing: border-box;
        outline: none;
        transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
      }

      .sc-field-input::placeholder {
        color: #94A3B8;
        font-size: 0.8rem;
      }

      .sc-field-input:focus {
        border-color: #4F46E5;
        background: #FFFFFF;
        box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.14);
      }

      .sc-consent-row {
        display: flex;
        align-items: flex-start;
        gap: 0.45rem;
        margin: 0.65rem 0 0.95rem;
        font-size: 0.76rem;
        color: #475569;
        line-height: 1.38;
      }

      .sc-consent-label {
        display: inline-flex;
        align-items: flex-start;
        gap: 0.45rem;
        cursor: pointer;
        user-select: none;
        font-weight: 500;
      }

      .sc-submit-btn {
        width: 100%;
        padding: 0.74rem 1.1rem;
        background: linear-gradient(135deg, #4F46E5, #4338CA);
        color: #FFFFFF;
        border: none;
        border-radius: 12px;
        font-family: 'Poppins', sans-serif;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 10px 22px rgba(79, 70, 229, 0.25);
        transition: transform 0.18s ease, opacity 0.18s ease;
      }

      .sc-submit-btn:hover:not(:disabled) {
        transform: translateY(-1px);
      }

      .sc-submit-btn:disabled {
        opacity: 0.65;
        cursor: not-allowed;
      }

      .sc-error-box {
        margin: 0 0 0.7rem;
        padding: 0.52rem 0.75rem;
        border-radius: 10px;
        background: #FEF2F2;
        border: 1px solid #FECACA;
        color: #DC2626;
        font-size: 0.78rem;
        font-weight: 500;
      }

      .sc-bottom-link {
        margin-top: 0.9rem;
        text-align: center;
        font-size: 0.8rem;
        color: #64748B;
      }

      .sc-bottom-link a {
        color: #4F46E5;
        text-decoration: none;
        font-weight: 600;
      }

      @media (max-width: 900px) {
        .sc-auth-split {
          grid-template-columns: 1fr;
          height: auto;
          min-height: 100dvh;
          overflow-y: auto;
        }

        .sc-auth-left {
          padding: 1.5rem;
          min-height: auto;
          height: auto;
        }

        .sc-auth-art-img {
          height: auto;
          max-height: 360px;
        }

        .sc-auth-right {
          padding: 1.5rem 1.25rem 2.5rem;
          height: auto;
        }

        .sc-back-landing-btn {
          position: static;
          align-self: flex-start;
          margin-bottom: 0.5rem;
        }

        .sc-auth-form-box {
          padding: 1.25rem 1.25rem;
        }
      }
    </style>

    <div class="sc-auth-split">
      <!-- LEFT ILLUSTRATION PANEL -->
      <div class="sc-auth-left">
        <a routerLink="/" class="sc-auth-brand">
          <span class="sc-auth-brand-badge">CP</span>
          <span>SphèreCard</span>
        </a>

        <div class="sc-auth-art-wrap">
          <img
            src="/Gemini_Generated_Image_7tt8r37tt8r37tt8.jpg"
            alt="SphèreCard NFC, QR Code et fiche .VCF"
            class="sc-auth-art-img"
          />
        </div>
      </div>

      <!-- RIGHT REGISTER FORM PANEL -->
      <div class="sc-auth-right">
        <a routerLink="/" class="sc-back-landing-btn">
          <span>←</span>
          <span>Accueil</span>
        </a>

        <div class="sc-auth-form-box">
          <h2 class="sc-auth-title">Créer un compte</h2>
          <p class="sc-auth-subtitle">
            Lancez votre carte numérique SphèreCard (NFC, QR Code &amp; .VCF)
          </p>

          <div class="sc-type-switch">
            <button
              type="button"
              (click)="accountType = 'individual'"
              [style.background]="accountType === 'individual' ? '#FFFFFF' : 'transparent'"
              [style.color]="accountType === 'individual' ? '#4338CA' : '#475569'"
              [style.boxShadow]="accountType === 'individual' ? '0 1px 3px rgba(15,23,42,0.08)' : 'none'"
              class="sc-type-btn"
            >
              Individuel
            </button>
            <button
              type="button"
              (click)="accountType = 'company'"
              [style.background]="accountType === 'company' ? '#FFFFFF' : 'transparent'"
              [style.color]="accountType === 'company' ? '#4338CA' : '#475569'"
              [style.boxShadow]="accountType === 'company' ? '0 1px 3px rgba(15,23,42,0.08)' : 'none'"
              class="sc-type-btn"
            >
              Entreprise
            </button>
          </div>

          <form (ngSubmit)="onSubmit()">
            <div class="sc-field-group">
              <label for="fullName" class="sc-field-label">Nom complet</label>
              <input
                id="fullName"
                type="text"
                [(ngModel)]="fullName"
                name="fullName"
                required
                placeholder="Prénom & Nom"
                class="sc-field-input"
              />
            </div>

            <div *ngIf="accountType === 'company'" class="sc-field-group">
              <label for="companyName" class="sc-field-label">Nom de l'entreprise</label>
              <input
                id="companyName"
                type="text"
                [(ngModel)]="companyName"
                name="companyName"
                required
                placeholder="Votre entreprise"
                class="sc-field-input"
              />
            </div>

            <div class="sc-field-group">
              <label for="email" class="sc-field-label">Adresse e-mail</label>
              <input
                id="email"
                type="email"
                [(ngModel)]="email"
                name="email"
                required
                placeholder="nom@entreprise.ma"
                class="sc-field-input"
              />
            </div>

            <div class="sc-field-group">
              <label for="password" class="sc-field-label">Mot de passe</label>
              <input
                id="password"
                type="password"
                [(ngModel)]="password"
                name="password"
                required
                minlength="8"
                placeholder="••••••••••••"
                class="sc-field-input"
              />
            </div>

            <div class="sc-consent-row">
              <label class="sc-consent-label">
                <input
                  type="checkbox"
                  [(ngModel)]="acceptedPolicy"
                  name="acceptedPolicy"
                  required
                />
                <span>
                  J'accepte la politique de confidentialité et le traitement de mes données.
                </span>
              </label>
            </div>

            <p *ngIf="errorMsg" class="sc-error-box">
              {{ errorMsg }}
            </p>

            <button type="submit" [disabled]="loading" class="sc-submit-btn">
              {{ loading ? 'Création...' : 'Créer mon compte' }}
            </button>

            <div class="sc-bottom-link">
              Déjà un compte ?
              <a routerLink="/login">Se connecter</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  accountType: AccountType = 'individual';
  fullName = '';
  companyName = '';
  email = '';
  password = '';
  acceptedPolicy = false;
  loading = false;
  errorMsg = '';

  onSubmit(): void {
    this.errorMsg = '';

    if (!this.acceptedPolicy) {
      this.errorMsg = 'Veuillez accepter la politique de confidentialité.';
      return;
    }

    this.loading = true;

    const payload = {
      account_type: this.accountType,
      name: this.fullName,
      company_name: this.accountType === 'company' ? this.companyName : undefined,
      email: this.email,
      password: this.password,
      accepted_policy: this.acceptedPolicy,
    };

    const authAny = this.auth as unknown as {
      register?: (data: typeof payload) => {
        subscribe: (obs: {
          next: () => void;
          error: (err: { error?: { message?: string } }) => void;
        }) => void;
      };
    };

    if (authAny.register) {
      authAny.register(payload).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.loading = false;
          this.errorMsg = err?.error?.message || 'Impossible de créer le compte.';
        },
      });
    } else {
      this.loading = false;
      this.errorMsg = "La méthode register() n'est pas encore définie dans AuthService.";
    }
  }
}