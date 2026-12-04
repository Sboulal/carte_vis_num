import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type Lang = 'fr' | 'en' | 'ar';
type ModeKey = 'pro' | 'team' | 'venue';

interface CapabilityItem {
  tag: string;
  title: string;
  desc: string;
  img?: string;
}

interface ModeItem {
  key: ModeKey;
  label: string;
  heading: string;
  text: string;
  bullets: string[];
}

interface SupportCardItem {
  name: string;
  detail: string;
  img?: string;
}

interface TranslationPack {
  navCaps: string;
  navModes: string;
  navCards: string;
  signIn: string;
  getStarted: string;
  pill: string;
  heroTitle: string;
  heroSubtitle: string;
  meta1: string;
  meta2: string;
  meta3: string;
  previewLabel: string;
  previewRole: string;
  btnCall: string;
  btnVcf: string;
  slugHint: string;
  editableHint: string;
  capsEyebrow: string;
  capsTitle: string;
  capabilities: CapabilityItem[];
  modesTitle: string;
  modesSub: string;
  modes: ModeItem[];
  cardsTitle: string;
  cards: SupportCardItem[];
  bottomTitle: string;
  bottomSub: string;
  legalNote: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />

    <style>
      :host {
        display: block;
        font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
        color: #090d16;
        background: #fafbfc;
        -webkit-font-smoothing: antialiased;
      }
      @keyframes scCardGlide {
        0%, 15% { transform: translate3d(0, 0, 0) rotate(-1.5deg) scale(1); }
        40%, 60% { transform: translate3d(74px, -22px, 0) rotate(0deg) scale(1.02); }
        85%, 100% { transform: translate3d(0, 0, 0) rotate(-1.5deg) scale(1); }
      }
      @keyframes scLockFade {
        0%, 18% { opacity: 0; pointer-events: none; }
        30%, 58% { opacity: 1; }
        72%, 100% { opacity: 0; }
      }
      @keyframes scSavedBadge {
        0%, 34% { opacity: 0; transform: translateY(-6px); }
        44%, 76% { opacity: 1; transform: translateY(0); }
        88%, 100% { opacity: 0; transform: translateY(-6px); }
      }
      .sc-page {
        min-height: 100dvh;
        background:
          radial-gradient(ellipse 80% 45% at 50% -10%, rgba(79, 70, 229, 0.08), transparent 70%),
          #fafbfc;
      }
      .sc-container { max-width: 1180px; margin: 0 auto; padding-inline: 1.5rem; }
      .sc-nav {
        position: sticky; top: 0; z-index: 40;
        background: rgba(250, 251, 252, 0.8); backdrop-filter: blur(14px);
        border-bottom: 1px solid rgba(15, 23, 42, 0.07);
      }
      .sc-nav-inner {
        max-width: 1180px; margin: 0 auto; padding: 0.85rem 1.5rem;
        display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;
      }
      .sc-brand {
        text-decoration: none; color: #090d16; display: inline-flex; align-items: center; gap: 0.65rem;
        font-weight: 800; font-size: 1.12rem; letter-spacing: -0.03em;
      }
      .sc-brand-mark {
        width: 34px; height: 34px; border-radius: 10px;
        background: linear-gradient(135deg, #4f46e5, #3730a3); color: #fff;
        display: inline-flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 700;
      }
      .sc-nav-links { display: flex; align-items: center; gap: 1.75rem; font-size: 0.875rem; font-weight: 500; color: #475569; }
      .sc-nav-links a { text-decoration: none; color: inherit; transition: color 0.15s; }
      .sc-nav-links a:hover { color: #090d16; }
      .sc-btn-primary-saas {
        display: inline-flex; align-items: center; justify-content: center; text-decoration: none;
        background: linear-gradient(180deg, #4f46e5, #4338ca); color: #fff; border: 1px solid #3730a3;
        border-radius: 10px; font-weight: 600; transition: transform 0.15s, filter 0.15s; cursor: pointer;
      }
      .sc-btn-primary-saas:hover { filter: brightness(1.05); transform: translateY(-1px); }
      .sc-btn-ghost-saas {
        display: inline-flex; align-items: center; justify-content: center; text-decoration: none;
        background: #fff; color: #0f172a; border: 1px solid rgba(15, 23, 42, 0.12);
        border-radius: 10px; font-weight: 600; transition: background-color 0.15s, transform 0.15s; cursor: pointer;
      }
      .sc-btn-ghost-saas:hover { background: #f8fafc; transform: translateY(-1px); }
      .sc-hero-grid {
        display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
        gap: 2.5rem; align-items: start; padding: 2.5rem 0 3.25rem;
      }
      .sc-pill {
        display: inline-flex; align-items: center; gap: 0.45rem; background: #fff;
        border: 1px solid rgba(79, 70, 229, 0.2); color: #4338ca; padding: 0.32rem 0.8rem;
        border-radius: 999px; font-size: 0.75rem; font-weight: 600; margin-bottom: 1rem;
      }
      .sc-pill-dot { width: 6px; height: 6px; border-radius: 999px; background: #4f46e5; }
      .sc-hero-title {
        font-size: clamp(2.25rem, 4.3vw, 3.35rem); line-height: 1.08;
        margin: 0 0 1.1rem; font-weight: 800; letter-spacing: -0.035em; color: #090d16;
      }
      .sc-hero-sub { font-size: 1rem; line-height: 1.68; color: #475569; margin: 0 0 1.75rem; max-width: 540px; }
      .sc-bento-mini { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; max-width: 540px; margin-bottom: 1rem; }
      .sc-stat-tile {
        background: #fff; border: 1px solid rgba(15, 23, 42, 0.08); border-radius: 14px;
        padding: 0.9rem 1rem; transition: border-color 0.18s, transform 0.18s;
      }
      .sc-stat-tile:hover { border-color: rgba(79, 70, 229, 0.28); transform: translateY(-1px); }
      .sc-checklist-card {
        background: #fff; border: 1px solid rgba(15, 23, 42, 0.08); border-radius: 14px;
        padding: 0.95rem 1.1rem; max-width: 540px; display: grid; gap: 0.45rem; font-size: 0.82rem; color: #334155;
      }
      .sc-stage {
        position: relative; width: 100%; min-height: 455px; border-radius: 20px;
        border: 1px solid rgba(15, 23, 42, 0.09);
        background: radial-gradient(circle at 20% 20%, rgba(79, 70, 229, 0.09), transparent 55%), #fff;
        padding: 1.5rem 1.25rem; box-shadow: 0 20px 40px -24px rgba(15, 23, 42, 0.14);
        overflow: hidden; display: flex; align-items: center; justify-content: center; box-sizing: border-box;
      }
      .sc-float-badge {
        position: absolute; background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(8px);
        border: 1px solid rgba(15, 23, 42, 0.08); border-radius: 12px; padding: 0.6rem 0.78rem;
        box-shadow: 0 10px 24px -10px rgba(15, 23, 42, 0.12); display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 0.18rem; z-index: 2;
        color: #4338ca; font-size: 0.68rem; font-weight: 600; line-height: 1.15; text-align: center;
      }
      .sc-badge-nfc { left: 18px; top: 72px; }
      .sc-badge-qr { right: 18px; bottom: 116px; }
      .sc-toast-saved {
        position: absolute; top: 18px; right: 18px; background: #0f172a; color: #fff;
        border-radius: 999px; padding: 0.4rem 0.8rem; font-size: 0.7rem; font-weight: 600;
        display: inline-flex; align-items: center; gap: 0.35rem; z-index: 6;
        animation: scSavedBadge 8.5s ease-in-out infinite;
      }
      .sc-phone-device {
        position: relative; width: 228px; margin-left: 34px;
        background: linear-gradient(155deg, #27303f, #090d16 52%, #18202c);
        border-radius: 40px; padding: 8px; border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 24px 46px -14px rgba(15, 23, 42, 0.28); z-index: 2;
      }
      .sc-phone-display {
        position: relative; width: 100%; height: 416px; border-radius: 32px; overflow: hidden;
        background: #fff; padding: 0.65rem 0.85rem 0.6rem; box-sizing: border-box;
        display: flex; flex-direction: column; align-items: center;
      }
      .sc-status-bar {
        width: 100%; display: flex; align-items: center; justify-content: space-between;
        font-size: 0.62rem; font-weight: 700; color: #0f172a; margin-bottom: 0.5rem; padding: 0 0.25rem; z-index: 4;
      }
      .sc-dynamic-island {
        width: 66px; height: 16px; border-radius: 999px; background: #090d16;
        display: inline-flex; align-items: center; justify-content: flex-end; padding-right: 6px;
      }
      .sc-camera-dot { width: 5px; height: 5px; border-radius: 50%; background: #38bdf8; }
      .sc-avatar-vn {
        width: 54px; height: 54px; border-radius: 16px; background: linear-gradient(135deg, #4f46e5, #3730a3);
        color: #fff; font-weight: 700; font-size: 1.05rem; display: flex; align-items: center;
        justify-content: center; margin: 0.2rem 0 0.45rem;
      }
      .sc-profile-name { font-size: 0.9rem; font-weight: 700; color: #090d16; line-height: 1.2; }
      .sc-profile-role { font-size: 0.62rem; color: #64748b; margin: 0.16rem 0 0.7rem; text-align: center; }
      .sc-btn-primary {
        width: 100%; background: #4f46e5; color: #fff; border-radius: 10px;
        padding: 0.52rem 0.6rem; font-size: 0.68rem; font-weight: 600; text-align: center; margin-bottom: 0.45rem;
      }
      .sc-btn-secondary {
        width: 100%; background: #f8fafc; border: 1px solid rgba(15, 23, 42, 0.08);
        color: #1e293b; border-radius: 9px; padding: 0.46rem 0.55rem; font-size: 0.64rem;
        font-weight: 600; text-align: center; margin-bottom: 0.38rem;
      }
      .sc-info-list {
        width: 100%; background: #f8fafc; border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 10px; padding: 0.46rem 0.6rem; font-size: 0.58rem; color: #475569;
        display: flex; flex-direction: column; gap: 0.2rem; margin-top: auto; margin-bottom: 0.4rem;
      }
      .sc-home-bar { width: 74px; height: 3.5px; border-radius: 999px; background: #090d16; opacity: 0.65; margin-top: auto; }
      .sc-nfc-lock-screen {
        position: absolute; inset: 0; background: #090d16; color: #fff; display: flex;
        flex-direction: column; align-items: center; justify-content: center; text-align: center;
        padding: 1rem; opacity: 0; animation: scLockFade 8.5s ease-in-out infinite; z-index: 3;
      }
      .sc-nfc-card-item {
        position: absolute; left: 20px; bottom: 52px; width: 174px; height: 106px; border-radius: 14px;
        background: linear-gradient(135deg, #111827, #1e1b4b); border: 1px solid rgba(255, 255, 255, 0.18);
        box-shadow: 0 20px 34px -10px rgba(15, 23, 42, 0.42); padding: 0.8rem 0.9rem; color: #fff;
        display: flex; flex-direction: column; justify-content: space-between; z-index: 4;
        animation: scCardGlide 8.5s cubic-bezier(0.22, 1, 0.36, 1) infinite;
      }
      .sc-preview-panel {
        background: #fff; border: 1px solid rgba(15, 23, 42, 0.08); border-radius: 20px; padding: 1.4rem;
      }
      .sc-feature-card {
        background: #fff; border: 1px solid rgba(15, 23, 42, 0.08); border-radius: 16px;
        overflow: hidden; display: flex; flex-direction: column; transition: transform 0.2s, border-color 0.2s;
      }
      .sc-feature-card:hover { transform: translateY(-3px); border-color: rgba(79, 70, 229, 0.28); }
      .sc-card-visual { width: 100%; height: 192px; object-fit: cover; object-position: center; border-bottom: 1px solid rgba(15, 23, 42, 0.07); display: block; }
      .sc-card-body { padding: 1.2rem 1.25rem 1.3rem; }
      .sc-mode-pill {
        border: none; border-radius: 9px; padding: 0.48rem 0.95rem;
        font-family: 'Poppins', sans-serif; font-size: 0.84rem; font-weight: 600; cursor: pointer;
      }
      .sc-mode-pill--active { background: #090d16; color: #fff; }
      .sc-mode-pill--idle { background: transparent; color: #475569; }
      @media (max-width: 960px) { .sc-hero-grid { grid-template-columns: 1fr; padding-top: 1.75rem; } }
      @media (max-width: 480px) {
        .sc-stage { min-height: 410px; padding: 1.1rem 0.65rem; }
        .sc-phone-device { width: 192px; margin-left: 44px; border-radius: 36px; }
        .sc-phone-display { height: 356px; border-radius: 28px; }
        .sc-nfc-card-item { width: 142px; height: 86px; left: 10px; bottom: 42px; }
      }
    </style>

    <div class="sc-page" [dir]="lang === 'ar' ? 'rtl' : 'ltr'">
      <header class="sc-nav">
        <div class="sc-nav-inner">
          <a routerLink="/" class="sc-brand">
            <span class="sc-brand-mark">CP</span>
            <span>SphèreCard</span>
          </a>

          <nav class="sc-nav-links">
            <a href="#capabilities">{{ t.navCaps }}</a>
            <a href="#modes">{{ t.navModes }}</a>
            <a href="#cards">{{ t.navCards }}</a>
          </nav>

          <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
            <div style="display:inline-flex;background:#f1f5f9;border:1px solid rgba(15,23,42,0.08);border-radius:9px;padding:2px;">
              <button
                *ngFor="let l of langs"
                type="button"
                (click)="lang = l"
                [style.background]="lang === l ? '#ffffff' : 'transparent'"
                [style.color]="lang === l ? '#090d16' : '#64748b'"
                style="border:none;border-radius:7px;padding:0.28rem 0.6rem;font-family:'Poppins',sans-serif;font-size:0.72rem;font-weight:700;cursor:pointer;"
              >
                {{ l.toUpperCase() }}
              </button>
            </div>

            <a routerLink="/login" class="sc-btn-ghost-saas" style="padding:0.5rem 0.9rem;font-size:0.84rem;">
              {{ t.signIn }}
            </a>
            <a routerLink="/login" class="sc-btn-primary-saas" style="padding:0.52rem 1rem;font-size:0.84rem;">
              {{ t.getStarted }}
            </a>
          </div>
        </div>
      </header>

      <section class="sc-container sc-hero-grid">
        <div>
          <div class="sc-pill">
            <span class="sc-pill-dot"></span>
            <span>{{ t.pill }}</span>
          </div>
          <h1 class="sc-hero-title">{{ t.heroTitle }}</h1>
          <p class="sc-hero-sub">{{ t.heroSubtitle }}</p>

          <div style="display:flex;gap:0.7rem;flex-wrap:wrap;margin-bottom:1.65rem;">
            <a routerLink="/login" class="sc-btn-primary-saas" style="padding:0.78rem 1.35rem;font-size:0.9rem;">
              {{ t.getStarted }}
            </a>
            <a routerLink="/login" class="sc-btn-ghost-saas" style="padding:0.78rem 1.25rem;font-size:0.9rem;">
              {{ t.signIn }}
            </a>
          </div>

          <div style="display:flex;gap:1.25rem;flex-wrap:wrap;font-size:0.82rem;color:#64748b;font-weight:500;margin-bottom:1.5rem;">
            <div><strong style="color:#090d16;font-weight:700;">NFC & QR</strong> • {{ t.meta1 }}</div>
            <div><strong style="color:#090d16;font-weight:700;">.VCF</strong> • {{ t.meta2 }}</div>
            <div><strong style="color:#090d16;font-weight:700;">FR / EN / AR</strong> • {{ t.meta3 }}</div>
          </div>

          <div class="sc-bento-mini">
            <div class="sc-stat-tile">
              <div style="font-size:1.05rem;font-weight:800;color:#4f46e5;">1 clic</div>
              <div style="font-size:0.78rem;color:#475569;margin-top:0.18rem;">Enregistrement direct du contact</div>
            </div>
            <div class="sc-stat-tile">
              <div style="font-size:1.05rem;font-weight:800;color:#090d16;">100% Live</div>
              <div style="font-size:0.78rem;color:#475569;margin-top:0.18rem;">Mise à jour sans réimprimer</div>
            </div>
            <div class="sc-stat-tile">
              <div style="font-size:1.05rem;font-weight:800;color:#090d16;">Sans app</div>
              <div style="font-size:0.78rem;color:#475569;margin-top:0.18rem;">Ouverture instantanée via NFC ou QR</div>
            </div>
            <div class="sc-stat-tile">
              <div style="font-size:1.05rem;font-weight:800;color:#4f46e5;">Multi-profil</div>
              <div style="font-size:0.78rem;color:#475569;margin-top:0.18rem;">Liens, PDF, avis et réseaux sociaux</div>
            </div>
          </div>

          <div class="sc-checklist-card">
            <div><span style="color:#0d9488;font-weight:700;margin-inline-end:0.45rem;">✓</span> Compatible iPhone & Android sans installation</div>
            <div><span style="color:#0d9488;font-weight:700;margin-inline-end:0.45rem;">✓</span> Export fiche contact (.VCF) en un tap</div>
            <div><span style="color:#0d9488;font-weight:700;margin-inline-end:0.45rem;">✓</span> Idéal pour équipes, salons et rendez-vous terrain</div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:1.15rem;">
          <div class="sc-stage">
            <div class="sc-toast-saved">
              <span style="color:#34d399;font-weight:800;">✓</span>
              <span>Contact enregistré</span>
            </div>

            <div class="sc-float-badge sc-badge-nfc">
              <span style="font-size:0.92rem;font-weight:800;">)))</span>
              <span>NFC</span>
              <span style="color:#64748b;font-weight:500;">Approchez</span>
            </div>

            <div class="sc-float-badge sc-badge-qr">
              <span style="font-size:0.92rem;font-weight:800;">▦</span>
              <span style="color:#64748b;font-weight:500;">Ou scannez</span>
            </div>

            <div class="sc-nfc-card-item">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <span style="font-weight:800;font-size:0.84rem;color:#fff;">SphèreCard</span>
                <span style="font-size:0.74rem;font-weight:800;color:#a5b4fc;">)))</span>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <span style="font-size:0.62rem;color:#94a3b8;font-weight:600;">NFC • QR</span>
                <span style="background:#4f46e5;color:#fff;font-size:0.6rem;font-weight:700;padding:0.15rem 0.48rem;border-radius:999px;">.VCF</span>
              </div>
            </div>

            <div class="sc-phone-device">
              <div class="sc-phone-display">
                <div class="sc-status-bar">
                  <span>9:41</span>
                  <span class="sc-dynamic-island"><span class="sc-camera-dot"></span></span>
                  <span>5G 100%</span>
                </div>

                <div class="sc-nfc-lock-screen">
                  <div style="font-size:1.05rem;font-weight:600;color:#f8fafc;margin-bottom:1.1rem;">09:41</div>
                  <div style="font-size:1.4rem;font-weight:800;color:#818cf8;line-height:1;margin-bottom:0.45rem;">)))</div>
                  <div style="font-size:0.78rem;font-weight:700;color:#fff;margin-bottom:0.2rem;">Approchez la carte</div>
                  <div style="font-size:0.6rem;color:#94a3b8;">Aucune application requise</div>
                </div>

                <div class="sc-avatar-vn">VN</div>
                <div class="sc-profile-name">Votre Nom</div>
                <div class="sc-profile-role">Directeur · Votre entreprise</div>
                <div class="sc-btn-primary">+ Ajouter aux contacts</div>
                <div class="sc-btn-secondary"><span style="color:#4f46e5;">★★★★★</span> Laisser un avis</div>
                <div class="sc-btn-secondary">Menu · Réservation</div>
                <div class="sc-btn-secondary">WhatsApp · Instagram</div>
                <div class="sc-info-list">
                  <div><strong style="color:#090d16;">Tél :</strong> +212 6 00 00 00 00</div>
                  <div><strong style="color:#090d16;">Web :</strong> spherecard.ma</div>
                </div>
                <div class="sc-home-bar"></div>
              </div>
            </div>
          </div>

          <div class="sc-preview-panel">
            <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:0.95rem;border-bottom:1px solid rgba(15,23,42,0.07);margin-bottom:1rem;">
              <div>
                <div style="font-size:0.7rem;color:#4f46e5;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">{{ t.previewLabel }}</div>
                <div style="font-size:1.12rem;font-weight:700;margin-top:0.15rem;color:#090d16;">Youssef Benali</div>
                <div style="font-size:0.84rem;color:#64748b;margin-top:0.08rem;">{{ t.previewRole }}</div>
              </div>
              <span style="width:42px;height:42px;border-radius:12px;background:#090d16;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:0.88rem;">YB</span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.55rem;margin-bottom:0.8rem;">
              <div style="background:#f8fafc;border:1px solid rgba(15,23,42,0.08);border-radius:10px;padding:0.62rem;text-align:center;font-size:0.8rem;font-weight:600;color:#090d16;">{{ t.btnCall }}</div>
              <div style="background:#ecfdf5;border:1px solid rgba(16,185,129,0.28);color:#047857;border-radius:10px;padding:0.62rem;text-align:center;font-size:0.8rem;font-weight:600;">WhatsApp</div>
              <div style="background:#eef2ff;border:1px solid rgba(79,70,229,0.25);color:#4338ca;border-radius:10px;padding:0.62rem;text-align:center;font-size:0.8rem;font-weight:600;">PDF Doc</div>
            </div>

            <div class="sc-btn-primary-saas" style="width:100%;box-sizing:border-box;padding:0.75rem;font-size:0.86rem;margin-bottom:0.75rem;">
              {{ t.btnVcf }}
            </div>

            <div style="display:flex;justify-content:space-between;gap:0.75rem;font-size:0.76rem;color:#64748b;flex-wrap:wrap;">
              <span>{{ t.slugHint }}</span>
              <span style="color:#0d9488;font-weight:600;">{{ t.editableHint }}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities" class="sc-container" style="padding:2.5rem 1.5rem;">
        <div style="margin-bottom:1.6rem;">
          <div style="font-size:0.72rem;font-weight:700;color:#4f46e5;text-transform:uppercase;letter-spacing:0.09em;">{{ t.capsEyebrow }}</div>
          <h2 style="font-size:clamp(1.65rem,2.8vw,2.2rem);margin:0.3rem 0 0;font-weight:800;letter-spacing:-0.03em;color:#090d16;">{{ t.capsTitle }}</h2>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1rem;">
          <div *ngFor="let item of t.capabilities" class="sc-feature-card">
            <img *ngIf="item.img" [src]="item.img" [alt]="item.title" class="sc-card-visual" />
            <div class="sc-card-body">
              <div style="display:inline-block;background:#eef2ff;color:#4338ca;font-size:0.7rem;font-weight:700;padding:0.2rem 0.55rem;border-radius:6px;margin-bottom:0.65rem;">{{ item.tag }}</div>
              <h3 style="margin:0 0 0.4rem;font-size:1.02rem;font-weight:700;color:#090d16;">{{ item.title }}</h3>
              <p style="margin:0;font-size:0.88rem;line-height:1.58;color:#475569;">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="modes" class="sc-container" style="padding:1rem 1.5rem 2.75rem;">
        <div style="background:#fff;border:1px solid rgba(15,23,42,0.08);border-radius:20px;padding:1.75rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:1.25rem;flex-wrap:wrap;margin-bottom:1.4rem;">
            <div>
              <h2 style="margin:0;font-size:1.45rem;font-weight:800;color:#090d16;">{{ t.modesTitle }}</h2>
              <p style="margin:0.25rem 0 0;font-size:0.9rem;color:#64748b;">{{ t.modesSub }}</p>
            </div>
            <div style="display:inline-flex;gap:0.25rem;background:#f1f5f9;border-radius:12px;padding:0.25rem;flex-wrap:wrap;">
              <button
                *ngFor="let m of t.modes"
                type="button"
                (click)="activeMode = m.key"
                [class]="activeMode === m.key ? 'sc-mode-pill sc-mode-pill--active' : 'sc-mode-pill sc-mode-pill--idle'"
              >
                {{ m.label }}
              </button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;align-items:center;background:#fafbfc;border:1px solid rgba(15,23,42,0.07);border-radius:14px;padding:1.4rem;">
            <div>
              <h3 style="margin:0 0 0.45rem;font-size:1.12rem;font-weight:700;color:#090d16;">{{ currentMode.heading }}</h3>
              <p style="margin:0;font-size:0.9rem;line-height:1.62;color:#475569;">{{ currentMode.text }}</p>
            </div>
            <div style="display:grid;gap:0.55rem;">
              <div *ngFor="let b of currentMode.bullets" style="background:#fff;border:1px solid rgba(15,23,42,0.08);border-radius:10px;padding:0.65rem 0.9rem;font-size:0.86rem;font-weight:500;color:#090d16;">
                <span style="color:#0d9488;font-weight:700;margin-inline-end:0.45rem;">✓</span>
                <span>{{ b }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cards" class="sc-container" style="padding:0 1.5rem 3.25rem;">
        <h2 style="font-size:1.45rem;font-weight:800;margin:0 0 1.15rem;color:#090d16;">{{ t.cardsTitle }}</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;">
          <div *ngFor="let c of t.cards" class="sc-feature-card">
            <img *ngIf="c.img" [src]="c.img" [alt]="c.name" class="sc-card-visual" />
            <div class="sc-card-body">
              <div style="font-size:1rem;font-weight:700;margin-bottom:0.35rem;color:#090d16;">{{ c.name }}</div>
              <div style="font-size:0.86rem;color:#475569;line-height:1.55;">{{ c.detail }}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="sc-container" style="padding:0 1.5rem 2.75rem;">
        <div style="background:linear-gradient(135deg,#090d16,#1e1b4b);color:#fff;border-radius:20px;padding:1.85rem 2rem;display:flex;align-items:center;justify-content:space-between;gap:1.5rem;flex-wrap:wrap;">
          <div>
            <h2 style="margin:0 0 0.3rem;font-size:1.35rem;font-weight:800;">{{ t.bottomTitle }}</h2>
            <p style="margin:0;font-size:0.88rem;color:#cbd5e1;">{{ t.bottomSub }}</p>
          </div>
          <div style="display:flex;gap:0.7rem;flex-wrap:wrap;">
            <a routerLink="/login" class="sc-btn-primary-saas" style="padding:0.72rem 1.3rem;font-size:0.86rem;">{{ t.getStarted }}</a>
            <a routerLink="/login" style="text-decoration:none;background:rgba(255,255,255,0.08);color:#fff;border:1px solid rgba(255,255,255,0.18);padding:0.72rem 1.2rem;border-radius:10px;font-size:0.86rem;font-weight:600;">{{ t.signIn }}</a>
          </div>
        </div>
      </section>

      <footer style="width:100%;min-height:86px;border-top:1px solid rgba(15,23,42,0.08);background:#fff;padding:1.75rem 2rem;box-sizing:border-box;font-size:0.82rem;color:#64748b;display:flex;align-items:center;">
        <div style="max-width:1180px;width:100%;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
          <span style="font-weight:600;color:#090d16;">SphèreCard — NFC, QR Code & Digital Networking</span>
          <span>{{ t.legalNote }}</span>
        </div>
      </footer>
    </div>
  `,
})
export class LandingComponent {
  langs: Lang[] = ['fr', 'en', 'ar'];
  lang: Lang = 'fr';
  activeMode: ModeKey = 'pro';

  private packs: Record<Lang, TranslationPack> = {
    fr: {
      navCaps: 'Fonctionnalités',
      navModes: 'Usages',
      navCards: 'Supports',
      signIn: 'Connexion',
      getStarted: 'Commencer',
      pill: 'Carte de visite connectée • NFC & QR',
      heroTitle: 'Partagez votre profil pro en un simple geste.',
      heroSubtitle: 'Créez une carte de visite digitale instantanée, exportez votre fiche .VCF et mettez à jour vos liens en temps réel sans réimprimer.',
      meta1: 'Sans application',
      meta2: 'Ajout direct au répertoire',
      meta3: 'Interface multilingue',
      previewLabel: 'Aperçu profil live',
      previewRole: 'Head of Product · SphèreCard',
      btnCall: 'Appeler',
      btnVcf: 'Enregistrer le contact (.VCF)',
      slugHint: 'spherecard.ma/youssef-benali',
      editableHint: 'Édition instantanée',
      capsEyebrow: 'Plateforme',
      capsTitle: 'Tout pour un networking fluide et moderne',
      capabilities: [
        {
          tag: 'NFC & QR',
          title: 'Partage sans friction',
          desc: 'Approchez votre carte NFC ou laissez scanner votre QR Code pour ouvrir votre profil immédiatement.',
          img: '/capabilities/networking.jpg',
        },
        {
          tag: '.VCF Direct',
          title: 'Fiche contact prête à enregistrer',
          desc: 'Vos prospects ajoutent téléphone, email, société et liens en un clic sur iOS et Android.',
          img: '/capabilities/profil.jpg',
        },
        {
          tag: 'Temps réel',
          title: 'Mise à jour continue',
          desc: 'Changez de poste, numéro ou offre promotionnelle sans changer de support physique.',
          img: '/capabilities/acces.jpg',
        },
        {
          tag: 'Multi-liens',
          title: 'Centralisez vos actions clés',
          desc: 'WhatsApp direct, prise de rendez-vous, brochure PDF, réseaux sociaux ou avis clients.',
          img: '/capabilities/securite.jpg',
        },
      ],
      modesTitle: 'Conçu pour chaque contexte terrain',
      modesSub: 'Adaptez votre carte selon votre rôle ou votre activité.',
      modes: [
        {
          key: 'pro',
          label: 'Professionnels',
          heading: 'Un profil clair qui convertit chaque rencontre',
          text: 'Idéal en réunion, conférence ou rendez-vous client pour laisser une trace immédiate et actionnable.',
          bullets: ['Téléchargement .VCF en un clic', 'Accès direct WhatsApp, LinkedIn & site web', 'Profil modifiable à tout moment'],
        },
        {
          key: 'team',
          label: 'Équipes & Entreprises',
          heading: 'Harmonisez l’image de marque de vos équipes',
          text: 'Déployez des cartes cohérentes pour vos commerciaux, dirigeants et équipes événementielles.',
          bullets: ['Identité visuelle unifiée', 'Mise à jour centralisée des coordonnées', 'Parfait pour salons et prospection terrain'],
        },
        {
          key: 'venue',
          label: 'Commerces & Lieux',
          heading: 'Transformez chaque passage en action concrète',
          text: 'Placez un QR ou support NFC au comptoir, à l’accueil ou sur table pour guider vos visiteurs.',
          bullets: ['Lien direct vers avis, catalogue ou réservation', 'Aucune application à installer', 'Expérience rapide sur mobile'],
        },
      ],
      cardsTitle: 'Supports physiques & digitaux',
      cards: [
        {
          name: 'Carte NFC PVC',
          detail: 'Format portefeuille élégant à approcher simplement des smartphones compatibles.',
          img: '/cards/pvc.jpg',
        },
        {
          name: 'Carte NFC Métal & Bois',
          detail: 'Finitions premium métal ou bois pour une présentation distinctive.',
          img: '/cards/metal.jpg',
        },
        {
          name: 'QR Code Dynamique',
          detail: 'Intégrable sur badges, présentoirs, packagings ou signatures numériques.',
          img: '/cards/qr.jpg',
        },
      ],
      bottomTitle: 'Prêt à moderniser votre carte de visite ?',
      bottomSub: 'Connectez-vous à votre espace SphèreCard pour configurer votre profil.',
      legalNote: '© 2026 SphèreCard. Tous droits réservés.',
    },
    en: {
      navCaps: 'Capabilities',
      navModes: 'Use cases',
      navCards: 'Formats',
      signIn: 'Sign in',
      getStarted: 'Get started',
      pill: 'Smart digital business card • NFC & QR',
      heroTitle: 'Share your professional profile in a single tap.',
      heroSubtitle: 'Build an instant digital business card, share a one-tap .VCF contact file, and update your links live without reprinting.',
      meta1: 'No app needed',
      meta2: 'Instant address book save',
      meta3: 'Multilingual UI',
      previewLabel: 'Live profile preview',
      previewRole: 'Head of Product · SphèreCard',
      btnCall: 'Call',
      btnVcf: 'Save contact (.VCF)',
      slugHint: 'spherecard.ma/youssef-benali',
      editableHint: 'Instant updates',
      capsEyebrow: 'Platform',
      capsTitle: 'Everything for modern, frictionless networking',
      capabilities: [
        {
          tag: 'NFC & QR',
          title: 'Zero-friction sharing',
          desc: 'Tap your NFC card or let someone scan your QR code to open your profile right away.',
          img: '/capabilities/networking.jpg',
        },
        {
          tag: '.VCF Direct',
          title: 'One-tap contact save',
          desc: 'Visitors save phone, email, company, and links directly to iOS or Android contacts.',
          img: '/capabilities/profil.jpg',
        },
        {
          tag: 'Real-time',
          title: 'Always up to date',
          desc: 'Update your title, phone number, or featured link anytime without replacing hardware.',
          img: '/capabilities/acces.jpg',
        },
        {
          tag: 'Action hub',
          title: 'All key links in one place',
          desc: 'Direct WhatsApp, booking links, PDF decks, social profiles, and customer reviews.',
          img: '/capabilities/securite.jpg',
        },
      ],
      modesTitle: 'Built for every workflow',
      modesSub: 'Tailor how your card works across roles and environments.',
      modes: [
        {
          key: 'pro',
          label: 'Professionals',
          heading: 'Turn every handshake into a saved contact',
          text: 'Ideal for client meetings, networking events, and founder intros with zero paper waste.',
          bullets: ['One-click .VCF contact download', 'Direct WhatsApp, LinkedIn & portfolio links', 'Edit details anytime in seconds'],
        },
        {
          key: 'team',
          label: 'Teams & Orgs',
          heading: 'Keep every team member on-brand',
          text: 'Equip sales, leadership, and event staff with consistent cards and instant updates.',
          bullets: ['Consistent brand presentation', 'Fast updates when roles or info change', 'Built for trade shows and field teams'],
        },
        {
          key: 'venue',
          label: 'Venues & Retail',
          heading: 'Guide visitors to high-intent actions',
          text: 'Place NFC or QR touchpoints at front desks, tables, or counters for instant mobile access.',
          bullets: ['Direct links to reviews, menus, or bookings', 'No app download required', 'Fast mobile-first experience'],
        },
      ],
      cardsTitle: 'Physical & digital touchpoints',
      cards: [
        {
          name: 'PVC NFC Card',
          detail: 'Sleek wallet card that taps effortlessly against compatible smartphones.',
          img: '/cards/pvc.jpg',
        },
        {
          name: 'Metal & Wood NFC',
          detail: 'Distinctive metal and wood finishes crafted for high-impact meetings.',
          img: '/cards/metal.jpg',
        },
        {
          name: 'Dynamic QR Code',
          detail: 'Ready for badges, counter stands, packaging, and digital assets.',
          img: '/cards/qr.jpg',
        },
      ],
      bottomTitle: 'Ready to upgrade how you share your contact?',
      bottomSub: 'Sign in to your SphèreCard workspace and customize your profile.',
      legalNote: '© 2026 SphèreCard. All rights reserved.',
    },
    ar: {
      navCaps: 'المزايا',
      navModes: 'الاستخدامات',
      navCards: 'الصيغ',
      signIn: 'تسجيل الدخول',
      getStarted: 'ابدأ الآن',
      pill: 'بطاقة أعمال ذكية • NFC و QR',
      heroTitle: 'شارك ملفك المهني بلمسة واحدة سريعة.',
      heroSubtitle: 'أنشئ بطاقة أعمال رقمية فورية، وصدّر ملف الاتصال ‎.VCF بضغطة واحدة، وحدّث روابطك مباشرة دون إعادة الطباعة.',
      meta1: 'بدون تطبيق',
      meta2: 'حفظ مباشر في الهاتف',
      meta3: 'واجهة متعددة اللغات',
      previewLabel: 'معاينة مباشرة للملف',
      previewRole: 'مدير المنتج · SphèreCard',
      btnCall: 'اتصال',
      btnVcf: 'حفظ جهة الاتصال (.VCF)',
      slugHint: 'spherecard.ma/youssef-benali',
      editableHint: 'تعديل فوري',
      capsEyebrow: 'المنصة',
      capsTitle: 'كل ما تحتاجه لتواصل احترافي سلس',
      capabilities: [
        {
          tag: 'NFC و QR',
          title: 'مشاركة فورية بدون تعقيد',
          desc: 'قرّب بطاقة NFC أو دع الطرف الآخر يمسح رمز QR لفتح ملفك مباشرة.',
          img: '/capabilities/networking.jpg',
        },
        {
          tag: '.VCF مباشر',
          title: 'إضافة سريعة لجهات الاتصال',
          desc: 'يحفظ الزوار الهاتف والبريد والصفحة والروابط بنقرة واحدة على iOS و Android.',
          img: '/capabilities/profil.jpg',
        },
        {
          tag: 'تحديث حي',
          title: 'معلومات محدّثة دائماً',
          desc: 'غيّر المسمى الوظيفي أو الرقم أو الروابط في أي وقت دون الحاجة لطباعة بطاقة جديدة.',
          img: '/capabilities/acces.jpg',
        },
        {
          tag: 'روابط متعددة',
          title: 'جميع روابطك في مكان واحد',
          desc: 'واتساب مباشر، حجز المواعيد، ملفات PDF، شبكات التواصل، والتقييمات.',
          img: '/capabilities/securite.jpg',
        },
      ],
      modesTitle: 'مصممة لكل سيناريو عمل',
      modesSub: 'خصّص تجربة البطاقة حسب طبيعة عملك وفريقك.',
      modes: [
        {
          key: 'pro',
          label: 'المحترفون',
          heading: 'حوّل كل لقاء إلى جهة اتصال محفوظة فوراً',
          text: 'مثالية للاجتماعات والفعاليات واللقاءات المهنية بأسلوب عصري ومباشر.',
          bullets: ['تحميل ملف ‎.VCF بنقرة واحدة', 'روابط مباشرة لواتساب ولينكدإن والموقع', 'تعديل البيانات في أي وقت'],
        },
        {
          key: 'team',
          label: 'الفرق والشركات',
          heading: 'هوية موحدة لجميع أعضاء الفريق',
          text: 'زوّد فرق المبيعات والإدارة والمعارض ببطاقات متناسقة وسهلة التحديث.',
          bullets: ['مظهر احترافي موحد للشركة', 'تحديث سريع عند تغير البيانات', 'مناسبة للمعارض والعمل الميداني'],
        },
        {
          key: 'venue',
          label: 'المتاجر والخدمات',
          heading: 'وجّه الزوار نحو الخطوة التالية بسهولة',
          text: 'ضع نقاط NFC أو QR في الاستقبال أو الطاولات لفتح الصفحات فوراً على الهاتف.',
          bullets: ['وصول مباشر للتقييمات أو العروض أو الحجز', 'لا حاجة لتحميل أي تطبيق', 'تجربة سريعة ومتجاوبة على الجوال'],
        },
      ],
      cardsTitle: 'وسائل مشاركة رقمية وملموسة',
      cards: [
        {
          name: 'بطاقة NFC PVC',
          detail: 'بطاقة أنيقة تعمل بمجرد تقريبها من الهواتف الداعمة لـ NFC.',
          img: '/cards/pvc.jpg',
        },
        {
          name: 'بطاقة NFC معدنية وخشبية',
          detail: 'لمسات فاخرة من المعدن والخشب لحضور مهني مميز.',
          img: '/cards/metal.jpg',
        },
        {
          name: 'رمز QR ديناميكي',
          detail: 'مناسب للشارات والمنصات والعبوات والتوقيعات الرقمية.',
          img: '/cards/qr.jpg',
        },
      ],
      bottomTitle: 'هل أنت مستعد لتطوير بطاقة أعمالك؟',
      bottomSub: 'سجّل الدخول إلى مساحة SphèreCard وابدأ بتخصيص ملفك.',
      legalNote: '© 2026 SphèreCard. جميع الحقوق محفوظة.',
    },
  };

  get t(): TranslationPack {
    return this.packs[this.lang];
  }

  get currentMode(): ModeItem {
    return this.t.modes.find((m) => m.key === this.activeMode) ?? this.t.modes[0];
  }
}