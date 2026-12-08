import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CarteService, CarteVisite } from '../../services/carte.service';

const MOCK_CARTE: any = {
  slug: 'youssef-benali',
  prenom: 'Youssef',
  nom: 'Benali',
  fonction: 'Head of Product — SphèreCard',
  presentation:
    'Accompagnement des équipes et entreprises dans le networking digital, les cartes NFC et le partage instantané de contacts.',
  telephone: '+212661234567',
  whatsapp: '212661234567',
  email: 'youssef.benali@spherecard.ma',
  site_web: 'https://spherecard.ma',
  linkedin: 'https://linkedin.com/in/youssef-benali',
  brochure_url: 'https://spherecard.ma/brochure-spherecard.pdf',
  documents: [
    { titre: 'Présentation SphèreCard (PDF)', url: 'https://spherecard.ma/brochure-spherecard.pdf' },
  ],
  langue: 'fr',
  entreprise: {
    nom: 'SphèreCard',
    activite: 'Cartes de visite numériques & NFC',
    site_web: 'https://spherecard.ma',
  },
};

@Component({
  selector: 'app-carte-publique',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styles: [`
    :host {
      display: block;
      min-height: 100dvh;
      font-family: "Poppins", -apple-system, BlinkMacSystemFont, sans-serif;
      color: #090d16;
    }

    .cp-page {
      position: relative;
      min-height: 100dvh;
      background-color: #fafbfc;
      background-image:
        radial-gradient(ellipse 80% 45% at 50% -10%, rgba(79, 70, 229, 0.11), transparent 70%),
        radial-gradient(rgba(15, 23, 42, 0.06) 1px, transparent 1px);
      background-size: 100% 100%, 24px 24px;
      padding-bottom: 3.5rem;
    }

    .cp-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
    }

    .cp-bg svg {
      width: 100%;
      height: 100%;
      min-height: 900px;
      object-fit: cover;
    }

    .cp-nav {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(250, 251, 252, 0.85);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid rgba(15, 23, 42, 0.07);
    }

    .cp-nav-inner {
      max-width: 1180px;
      margin: 0 auto;
      padding: 0.85rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .cp-brand {
      text-decoration: none;
      color: #090d16;
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      font-weight: 800;
      font-size: 1.15rem;
      letter-spacing: -0.03em;
    }

    .cp-brand-mark {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: linear-gradient(135deg, #4f46e5, #3730a3);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 700;
    }

    .cp-nav-links {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      font-size: 0.9rem;
      font-weight: 500;
      color: #475569;
    }

    .cp-nav-links a {
      text-decoration: none;
      color: inherit;
      transition: color 0.15s ease;
    }

    .cp-nav-links a:hover {
      color: #090d16;
    }

    @media (max-width: 720px) {
      .cp-nav-links {
        display: none;
      }
    }

    .cp-nav-actions {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      flex-wrap: wrap;
    }

    .lang-switcher {
      display: inline-flex;
      background: #f1f5f9;
      border: 1px solid rgba(15, 23, 42, 0.08);
      border-radius: 9px;
      padding: 2px;
    }

    .lang-btn {
      border: none;
      border-radius: 7px;
      padding: 0.3rem 0.65rem;
      font-family: "Poppins", sans-serif;
      font-size: 0.76rem;
      font-weight: 700;
      cursor: pointer;
      background: transparent;
      color: #64748b;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .lang-btn:hover {
      color: #090d16;
    }

    .lang-btn.active {
      background: #ffffff;
      color: #090d16;
    }

    .cp-btn-ghost {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      background: #ffffff;
      color: #090d16;
      border: 1px solid rgba(15, 23, 42, 0.12);
      border-radius: 10px;
      padding: 0.45rem 0.85rem;
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.15s ease, transform 0.15s ease;
    }

    .cp-btn-ghost:hover {
      background: #f8fafc;
      transform: translateY(-1px);
    }

    .page-wrap {
      position: relative;
      z-index: 1;
      max-width: 1180px;
      margin: 0 auto;
      padding: 2rem 1.5rem 0;
    }

    .cp-layout-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
      gap: 1.5rem;
      align-items: start;
    }

    @media (max-width: 960px) {
      .cp-layout-grid {
        grid-template-columns: 1fr;
        max-width: 560px;
        margin: 0 auto;
      }
    }

    .cp-side-stack {
      display: grid;
      gap: 1.25rem;
    }

    .card {
      background: #ffffff;
      border: 1px solid rgba(15, 23, 42, 0.08);
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 12px 30px -12px rgba(15, 23, 42, 0.09);
    }

    .card-header-band {
      height: 104px;
      background: linear-gradient(135deg, #4f46e5 0%, #4338ca 62%, #090d16 100%);
    }

    .card-content {
      padding: 0 1.6rem 1.75rem;
    }

    .cp-panel {
      background: #ffffff;
      border: 1px solid rgba(15, 23, 42, 0.08);
      border-radius: 22px;
      padding: 1.6rem;
      box-shadow: 0 10px 25px -12px rgba(15, 23, 42, 0.07);
    }

    .cp-panel-kicker {
      font-size: 0.72rem;
      font-weight: 700;
      color: #4f46e5;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 0.25rem;
    }

    .identity-row {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 0.75rem;
      margin-top: -48px;
      margin-bottom: 0.95rem;
      flex-wrap: wrap;
    }

    .avatar {
      width: 92px;
      height: 92px;
      border-radius: 20px;
      background: linear-gradient(135deg, #4f46e5, #3730a3);
      color: #ffffff;
      border: 4px solid #ffffff;
      box-shadow: 0 8px 18px rgba(79, 70, 229, 0.22);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.75rem;
      font-weight: 800;
      object-fit: cover;
      flex-shrink: 0;
    }

    .company-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background: #eef2ff;
      color: #4338ca;
      border: 1px solid rgba(79, 70, 229, 0.2);
      padding: 0.36rem 0.82rem;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .company-logo {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      object-fit: contain;
    }

    .full-name {
      margin: 0;
      font-size: 1.55rem;
      font-weight: 800;
      color: #090d16;
      letter-spacing: -0.025em;
    }

    .job-title {
      margin: 0.25rem 0 0;
      font-size: 0.95rem;
      font-weight: 500;
      color: #475569;
    }

    .bio {
      margin: 0.9rem 0 0;
      font-size: 0.92rem;
      line-height: 1.65;
      color: #334155;
    }

    .cp-info-list {
      display: grid;
      gap: 0.6rem;
      margin-top: 1.15rem;
    }

    .cp-info-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.65rem 0.85rem;
      border-radius: 12px;
      background: #fafbfc;
      border: 1px solid rgba(15, 23, 42, 0.07);
      font-size: 0.86rem;
    }

    .cp-info-row-label {
      color: #64748b;
      font-weight: 600;
    }

    .cp-info-row-val {
      color: #090d16;
      font-weight: 600;
      text-align: end;
      word-break: break-word;
    }

    .mini-actions {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.55rem;
      margin-top: 1.2rem;
    }

    .mini-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      padding: 0.64rem 0.55rem;
      border-radius: 10px;
      border: 1px solid rgba(15, 23, 42, 0.12);
      background: #fafbfc;
      color: #090d16;
      font-size: 0.84rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.15s ease;
    }

    .mini-btn:hover {
      border-color: rgba(79, 70, 229, 0.3);
      background: #eef2ff;
      color: #4338ca;
    }

    .btn-primary-saas {
      width: 100%;
      margin-top: 0.7rem;
      padding: 0.82rem 1.1rem;
      border-radius: 10px;
      background: linear-gradient(180deg, #4f46e5, #4338ca);
      border: 1px solid #3730a3;
      color: #ffffff;
      font-size: 0.92rem;
      font-weight: 600;
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      box-sizing: border-box;
      transition: filter 0.15s ease, transform 0.15s ease;
    }

    .btn-primary-saas:hover {
      filter: brightness(1.05);
      transform: translateY(-1px);
    }

    .links-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.95rem;
    }

    .link-tag {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.42rem 0.75rem;
      border-radius: 9px;
      background: #fafbfc;
      border: 1px solid rgba(15, 23, 42, 0.1);
      color: #334155;
      font-size: 0.8rem;
      font-weight: 500;
      text-decoration: none;
      transition: background-color 0.15s ease, border-color 0.15s ease;
    }

    .link-tag:hover {
      border-color: rgba(79, 70, 229, 0.28);
      background: #eef2ff;
      color: #4338ca;
    }

    .docs-box {
      margin-top: 1rem;
      padding-top: 0.9rem;
      border-top: 1px solid rgba(15, 23, 42, 0.08);
    }

    .docs-title {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #64748b;
      margin-bottom: 0.5rem;
    }

    .docs-list {
      display: grid;
      gap: 0.45rem;
    }

    .doc-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.55rem 0.75rem;
      border-radius: 10px;
      background: #f8faff;
      border: 1px solid rgba(79, 70, 229, 0.15);
      color: #3730a3;
      font-size: 0.84rem;
      font-weight: 600;
      text-decoration: none;
    }

    .doc-link:hover {
      background: #eef2ff;
    }

    .cp-qr-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.9rem;
      border-radius: 14px;
      background: #f8faff;
      border: 1px solid rgba(15, 23, 42, 0.08);
      flex-wrap: wrap;
    }

    .cp-qr-img {
      width: 96px;
      height: 96px;
      border-radius: 10px;
      background: #ffffff;
      padding: 5px;
      border: 1px solid rgba(15, 23, 42, 0.08);
      flex-shrink: 0;
    }

    .section-title {
      margin: 0 0 0.25rem;
      font-size: 1.15rem;
      font-weight: 800;
      color: #090d16;
      letter-spacing: -0.02em;
    }

    .section-sub {
      margin: 0 0 1rem;
      font-size: 0.88rem;
      color: #64748b;
    }

    .form-group {
      margin-bottom: 0.75rem;
    }

    .input,
    .textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 0.7rem 0.9rem;
      border-radius: 10px;
      border: 1px solid rgba(15, 23, 42, 0.12);
      background: #fafbfc;
      color: #090d16;
      font-size: 0.9rem;
      font-family: "Poppins", sans-serif;
      transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
    }

    .input:focus,
    .textarea:focus {
      outline: none;
      background: #ffffff;
      border-color: #4f46e5;
      box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.14);
    }

    .textarea {
      min-height: 84px;
      resize: vertical;
    }

    .consent {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      margin: 0.75rem 0 1rem;
      font-size: 0.84rem;
      line-height: 1.45;
      color: #475569;
      cursor: pointer;
    }

    .consent input {
      margin-top: 0.2rem;
      accent-color: #4f46e5;
      cursor: pointer;
    }

    .btn-indigo {
      width: 100%;
      padding: 0.82rem 1.1rem;
      border: 1px solid #3730a3;
      border-radius: 10px;
      background: linear-gradient(180deg, #4f46e5, #4338ca);
      color: #ffffff;
      font-size: 0.92rem;
      font-weight: 600;
      font-family: "Poppins", sans-serif;
      cursor: pointer;
      transition: filter 0.15s ease, transform 0.15s ease, opacity 0.15s ease;
    }

    .btn-indigo:hover:not(:disabled) {
      filter: brightness(1.05);
      transform: translateY(-1px);
    }

    .btn-indigo:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }

    .state-card {
      background: #ffffff;
      border: 1px solid rgba(15, 23, 42, 0.08);
      border-radius: 18px;
      padding: 1.75rem 1.25rem;
      text-align: center;
      font-size: 0.94rem;
    }

    .alert-success {
      margin-top: 0.75rem;
      padding: 0.7rem 0.9rem;
      border-radius: 10px;
      background: #ecfdf5;
      border: 1px solid rgba(16, 185, 129, 0.28);
      color: #047857;
      font-size: 0.86rem;
      font-weight: 600;
    }

    .alert-error {
      margin-top: 0.75rem;
      padding: 0.7rem 0.9rem;
      border-radius: 10px;
      background: #fef2f2;
      border: 1px solid rgba(220, 38, 38, 0.2);
      color: #dc2626;
      font-size: 0.86rem;
      font-weight: 600;
    }
  `],
  template: `
    <div class="cp-page" [dir]="lang === 'ar' ? 'rtl' : 'ltr'">
      <div class="cp-bg" aria-hidden="true">
        <svg viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="1180" cy="140" r="300" fill="url(#cpGlowA)" />
          <circle cx="240" cy="640" r="260" fill="url(#cpGlowB)" />
          <defs>
            <radialGradient id="cpGlowA" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1180 140) rotate(90) scale(300)">
              <stop stop-color="#4F46E5" stop-opacity="0.18" />
              <stop offset="1" stop-color="#4F46E5" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="cpGlowB" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(240 640) rotate(90) scale(260)">
              <stop stop-color="#6366F1" stop-opacity="0.14" />
              <stop offset="1" stop-color="#6366F1" stop-opacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <header class="cp-nav">
        <div class="cp-nav-inner">
          <a routerLink="/" class="cp-brand">
            <span class="cp-brand-mark">SC</span>
            <span>SphèreCard</span>
          </a>

          <nav class="cp-nav-links" aria-label="Navigation">
            <a routerLink="/">{{ labels[lang].home }}</a>
            <a href="#exchange-form">{{ labels[lang].exchangeTitle }}</a>
          </nav>

          <div class="cp-nav-actions">
            <div class="lang-switcher">
              <button type="button" class="lang-btn" [class.active]="lang === 'fr'" (click)="setLang('fr')">FR</button>
              <button type="button" class="lang-btn" [class.active]="lang === 'en'" (click)="setLang('en')">EN</button>
              <button type="button" class="lang-btn" [class.active]="lang === 'ar'" (click)="setLang('ar')">AR</button>
            </div>

            <a routerLink="/dashboard" class="cp-btn-ghost">
              {{ labels[lang].dashboard }}
            </a>
          </div>
        </div>
      </header>

      <div class="page-wrap">
        <div *ngIf="loading" class="state-card" style="color:#475569;">
          {{ labels[lang].loading }}
        </div>

        <div *ngIf="!loading && notFound" class="state-card" style="color:#dc2626;font-weight:600;">
          {{ labels[lang].notFound }}
        </div>

        <div *ngIf="!loading && carte" class="cp-layout-grid">
          <!-- LEFT COLUMN: MAIN CARD & DETAILS -->
          <div class="card">
            <div class="card-header-band"></div>

            <div class="card-content">
              <div class="identity-row">
                <img *ngIf="carteData?.photo; else initialsBox"
                     [src]="carteData.photo"
                     [alt]="carte.prenom + ' ' + carte.nom"
                     class="avatar" />
                <ng-template #initialsBox>
                  <div class="avatar">{{ initials }}</div>
                </ng-template>

                <span *ngIf="carte.entreprise?.nom" class="company-pill">
                  <img *ngIf="carteData?.entreprise?.logo"
                       [src]="carteData.entreprise.logo"
                       [alt]="carte.entreprise?.nom"
                       class="company-logo" />
                  <span>{{ carte.entreprise?.nom }}</span>
                </span>
              </div>

              <h1 class="full-name">{{ carte.prenom }} {{ carte.nom }}</h1>
              <p class="job-title" *ngIf="carte.fonction">{{ carte.fonction }}</p>
              <p class="bio" *ngIf="carte.presentation">{{ carte.presentation }}</p>

              <div class="mini-actions">
                <a *ngIf="carte.telephone" [href]="'tel:' + carte.telephone" class="mini-btn">
                  <span>{{ labels[lang].call }}</span>
                </a>
                <a *ngIf="carte.whatsapp"
                   [href]="'https://wa.me/' + cleanPhone(carte.whatsapp)"
                   target="_blank"
                   rel="noopener"
                   class="mini-btn">
                  <span>{{ labels[lang].whatsapp }}</span>
                </a>
                <a *ngIf="primaryPdfUrl; else emailFallback"
                   [href]="primaryPdfUrl"
                   target="_blank"
                   rel="noopener"
                   class="mini-btn">
                  <span>{{ labels[lang].pdfDoc }}</span>
                </a>
                <ng-template #emailFallback>
                  <a *ngIf="carteData?.email" [href]="'mailto:' + carteData.email" class="mini-btn">
                    <span>{{ labels[lang].emailAction }}</span>
                  </a>
                </ng-template>
              </div>

              <a [href]="carteService.getVcfUrl(carte.slug)" class="btn-primary-saas">
                <span>{{ labels[lang].saveVcf }}</span>
              </a>

              <div class="cp-info-list" *ngIf="carte.entreprise?.activite || carte.telephone || carteData?.email">
                <div *ngIf="carte.entreprise?.activite" class="cp-info-row">
                  <span class="cp-info-row-label">{{ labels[lang].activity }}</span>
                  <span class="cp-info-row-val">{{ carte.entreprise?.activite }}</span>
                </div>
                <div *ngIf="carte.telephone" class="cp-info-row">
                  <span class="cp-info-row-label">{{ labels[lang].phone }}</span>
                  <span class="cp-info-row-val">{{ carte.telephone }}</span>
                </div>
                <div *ngIf="carteData?.email" class="cp-info-row">
                  <span class="cp-info-row-label">{{ labels[lang].email }}</span>
                  <span class="cp-info-row-val">{{ carteData.email }}</span>
                </div>
              </div>

              <div class="links-row" *ngIf="carteData?.email || carte.site_web || carte.linkedin">
                <a *ngIf="carteData?.email" [href]="'mailto:' + carteData.email" class="link-tag">
                  {{ carteData.email }}
                </a>
                <a *ngIf="carte.site_web" [href]="carte.site_web" target="_blank" rel="noopener" class="link-tag">
                  {{ labels[lang].website }}
                </a>
                <a *ngIf="carte.linkedin" [href]="carte.linkedin" target="_blank" rel="noopener" class="link-tag">
                  LinkedIn
                </a>
              </div>

              <div class="docs-box" *ngIf="pdfDocuments.length > 0">
                <div class="docs-title">{{ labels[lang].docsSection }}</div>
                <div class="docs-list">
                  <a *ngFor="let doc of pdfDocuments"
                     [href]="doc.url"
                     target="_blank"
                     rel="noopener"
                     class="doc-link">
                    <span>{{ doc.titre }}</span>
                    <span>PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT COLUMN: EXCHANGE FORM + QR SHARE -->
          <div class="cp-side-stack">
            <div id="exchange-form" class="cp-panel">
              <div class="cp-panel-kicker">{{ labels[lang].networkingBadge }}</div>
              <h2 class="section-title">{{ labels[lang].exchangeTitle }}</h2>
              <p class="section-sub">{{ labels[lang].exchangeSub }}</p>

              <form (ngSubmit)="submitContact()">
                <div class="form-group">
                  <input type="text"
                         [(ngModel)]="contactForm.nom_complet"
                         name="nom_complet"
                         [placeholder]="labels[lang].fullName"
                         required
                         class="input" />
                </div>

                <div class="form-group">
                  <input type="email"
                         [(ngModel)]="contactForm.email"
                         name="email"
                         [placeholder]="labels[lang].email"
                         class="input" />
                </div>

                <div class="form-group">
                  <input type="text"
                         [(ngModel)]="contactForm.telephone"
                         name="telephone"
                         [placeholder]="labels[lang].phone"
                         class="input" />
                </div>

                <div class="form-group">
                  <textarea [(ngModel)]="contactForm.notes"
                            name="notes"
                            [placeholder]="labels[lang].notes"
                            class="textarea"></textarea>
                </div>

                <label class="consent">
                  <input type="checkbox"
                         [(ngModel)]="contactForm.consentement_collecte"
                         name="consentement_collecte"
                         required />
                  <span>{{ labels[lang].consent }}</span>
                </label>

                <button type="submit" [disabled]="sendingContact" class="btn-indigo">
                  {{ sendingContact ? labels[lang].sending : labels[lang].send }}
                </button>

                <div *ngIf="contactSuccess" class="alert-success">{{ contactSuccess }}</div>
                <div *ngIf="contactError" class="alert-error">{{ contactError }}</div>
              </form>
            </div>

            <div class="cp-panel">
              <div class="cp-panel-kicker">{{ labels[lang].shareBadge }}</div>
              <div class="cp-qr-card">
                <img
                  [src]="'https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=' + encodeUrl(currentCardUrl)"
                  alt="QR Code"
                  class="cp-qr-img"
                />
                <div style="flex:1;min-width:180px;">
                  <div class="section-title" style="font-size:1rem;">{{ labels[lang].qrTitle }}</div>
                  <p class="section-sub" style="margin-bottom:0.65rem;">{{ currentCardUrl }}</p>
                  <button type="button" class="cp-btn-ghost" (click)="copyCardLink()">
                    {{ copied ? labels[lang].copied : labels[lang].copyLink }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class CartePubliqueComponent implements OnInit {
  private route = inject(ActivatedRoute);
  carteService = inject(CarteService);

  carte: CarteVisite | null = null;
  lang: 'fr' | 'en' | 'ar' = 'fr';
  loading = true;
  notFound = false;
  copied = false;

  labels = {
    fr: {
      home: 'Accueil',
      dashboard: 'Espace Pro',
      loading: 'Chargement de la carte...',
      notFound: 'Carte introuvable ou désactivée.',
      saveVcf: 'Enregistrer le contact (.VCF)',
      call: 'Appeler',
      whatsapp: 'WhatsApp',
      pdfDoc: 'PDF Doc',
      emailAction: 'Email',
      activity: 'Activité',
      website: 'Site web',
      docsSection: 'Documents PDF',
      networkingBadge: 'Contact direct',
      exchangeTitle: 'Échanger mes coordonnées',
      exchangeSub: 'Partagez vos informations en un clic.',
      fullName: 'Nom complet *',
      email: 'Email',
      phone: 'Téléphone',
      notes: 'Note / contexte de rencontre',
      consent: "J'accepte le partage et l'enregistrement de mes coordonnées.",
      send: 'Envoyer mes coordonnées',
      sending: 'Envoi...',
      sentDefault: 'Coordonnées envoyées.',
      errorDefault: 'Veuillez vérifier vos informations et le consentement.',
      shareBadge: 'Partage instantané',
      qrTitle: 'Scanner le QR Code',
      copyLink: 'Copier le lien',
      copied: 'Lien copié !',
    },
    en: {
      home: 'Home',
      dashboard: 'Pro Space',
      loading: 'Loading card...',
      notFound: 'Card not found or disabled.',
      saveVcf: 'Save contact (.VCF)',
      call: 'Call',
      whatsapp: 'WhatsApp',
      pdfDoc: 'PDF Doc',
      emailAction: 'Email',
      activity: 'Activity',
      website: 'Website',
      docsSection: 'PDF Documents',
      networkingBadge: 'Direct contact',
      exchangeTitle: 'Share my contact details',
      exchangeSub: 'Leave your details in one click.',
      fullName: 'Full name *',
      email: 'Email',
      phone: 'Phone',
      notes: 'Note / meeting context',
      consent: 'I agree to share and store my contact information.',
      send: 'Send my contact details',
      sending: 'Sending...',
      sentDefault: 'Contact details sent.',
      errorDefault: 'Please check your details and consent.',
      shareBadge: 'Instant share',
      qrTitle: 'Scan QR Code',
      copyLink: 'Copy link',
      copied: 'Link copied!',
    },
    ar: {
      home: 'الرئيسية',
      dashboard: 'الفضاء المهني',
      loading: 'جاري تحميل البطاقة...',
      notFound: 'البطاقة غير موجودة أو غير مفعلة.',
      saveVcf: 'حفظ جهة الاتصال (.VCF)',
      call: 'اتصال',
      whatsapp: 'واتساب',
      pdfDoc: 'ملف PDF',
      emailAction: 'البريد',
      activity: 'النشاط',
      website: 'الموقع',
      docsSection: 'ملفات PDF',
      networkingBadge: 'تواصل مباشر',
      exchangeTitle: 'تبادل بيانات الاتصال',
      exchangeSub: 'اترك بياناتك للتواصل بسهولة.',
      fullName: 'الاسم الكامل *',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      notes: 'ملاحظة / سياق اللقاء',
      consent: 'أوافق على مشاركة وحفظ بيانات الاتصال الخاصة بي.',
      send: 'إرسال بياناتي',
      sending: 'جاري الإرسال...',
      sentDefault: 'تم إرسال بيانات الاتصال.',
      errorDefault: 'يرجى التحقق من البيانات والموافقة.',
      shareBadge: 'مشاركة فورية',
      qrTitle: 'مسح رمز QR',
      copyLink: 'نسخ الرابط',
      copied: 'تم النسخ!',
    },
  } as const;

  sendingContact = false;
  contactSuccess = '';
  contactError = '';

  contactForm = {
    nom_complet: '',
    email: '',
    telephone: '',
    notes: '',
    consentement_collecte: false,
  };

  get carteData(): any {
    return this.carte;
  }

  get pdfDocuments(): { titre: string; url: string }[] {
    const raw = this.carteData?.documents || this.carteData?.pdfs || [];
    if (Array.isArray(raw) && raw.length > 0) {
      return raw
        .map((item: any) => ({
          titre: item.titre || item.title || item.name || 'Document PDF',
          url: item.url || item.path || '',
        }))
        .filter((d: any) => Boolean(d.url));
    }
    if (this.carteData?.brochure_url) {
      return [{ titre: 'Brochure PDF', url: this.carteData.brochure_url }];
    }
    return [];
  }

  get primaryPdfUrl(): string {
    return this.pdfDocuments[0]?.url || this.carteData?.brochure_url || '';
  }

  get initials(): string {
    const p = this.carte?.prenom?.trim()?.[0] || '';
    const n = this.carte?.nom?.trim()?.[0] || '';
    return (p + n).toUpperCase() || 'SC';
  }

  get currentCardUrl(): string {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return this.carte?.slug ? `https://spherecard.ma/carte/${this.carte.slug}` : 'https://spherecard.ma';
  }

  setLang(nextLang: 'fr' | 'en' | 'ar'): void {
    this.lang = nextLang;
    if (typeof document !== 'undefined') {
      document.documentElement.lang = nextLang;
      document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
    }
  }

  encodeUrl(val: string): string {
    return encodeURIComponent(val);
  }

  cleanPhone(phone: string): string {
    return phone.replace(/[^0-9]/g, '');
  }

  copyCardLink(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(this.currentCardUrl).then(() => {
        this.copied = true;
        setTimeout(() => (this.copied = false), 2000);
      });
    }
  }

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') || '';
    const uid = this.route.snapshot.paramMap.get('uid') || '';

    if (slug === 'demo' || slug === 'youssef-benali') {
      this.carte = MOCK_CARTE;
      this.setLang(MOCK_CARTE.langue || 'fr');
      this.loading = false;
      return;
    }

    const request$ = uid && typeof (this.carteService as any).getCarteByNfc === 'function'
      ? (this.carteService as any).getCarteByNfc(uid)
      : this.carteService.getCartePublique(slug);

    request$.subscribe({
      next: (res: any) => {
        this.carte = res?.data ?? res;
        this.setLang((this.carte as any)?.langue || 'fr');
        this.loading = false;
      },
      error: () => {
        this.notFound = true;
        this.loading = false;
      },
    });
  }

  submitContact(): void {
    if (!this.carte) return;
    this.contactSuccess = '';
    this.contactError = '';
    this.sendingContact = true;

    this.carteService.envoyerContact(this.carte.slug, this.contactForm).subscribe({
      next: (res) => {
        this.sendingContact = false;
        this.contactSuccess = res.message || this.labels[this.lang].sentDefault;
        this.contactForm = {
          nom_complet: '',
          email: '',
          telephone: '',
          notes: '',
          consentement_collecte: false,
        };
      },
      error: (err) => {
        this.sendingContact = false;
        this.contactError = err?.error?.message || this.labels[this.lang].errorDefault;
      },
    });
  }
}