import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

export interface CarteVisiteData {
  nom: string;
  prenom: string;
  fonction: string;
  entreprise_nom: string;
  entreprise_activite: string;
  entreprise_logo?: string;
  photo?: string;
  telephone: string;
  email: string;
  adresse: string;
  whatsapp: string;
  linkedin: string;
  site_web: string;
  presentation: string;
  slug: string;
  nfc_uid?: string;
  nfc_active?: boolean;
  visits_count?: number;
  contacts_count?: number;
}

export interface DocumentItem {
  id: number | string;
  titre: string;
  url: string;
}

export interface NetworkingContactItem {
  id?: number | string;
  nom_complet: string;
  email?: string;
  telephone?: string;
  entreprise?: string;
  note?: string;
  rappel_date?: string;
  date_rencontre?: string;
}

export interface UiLabels {
  spaceBadge: string;
  welcome: string;
  subtitle: string;
  viewPublicCard: string;
  logout: string;
  statVisits: string;
  statContacts: string;
  statNfc: string;
  statDocs: string;
  nfcActive: string;
  nfcInactive: string;
  tabProfile: string;
  tabNfcDocs: string;
  tabNetworking: string;
  profileSection: string;
  firstName: string;
  lastName: string;
  role: string;
  companyName: string;
  companyActivity: string;
  phone: string;
  whatsapp: string;
  website: string;
  address: string;
  photoUpload: string;
  logoUpload: string;
  bio: string;
  saveBtn: string;
  saving: string;
  savedMsg: string;
  nfcTitle: string;
  nfcDesc: string;
  nfcUidLabel: string;
  associateNfc: string;
  disableNfc: string;
  enableNfc: string;
  nfcUpdated: string;
  docsTitle: string;
  docName: string;
  docFile: string;
  addDoc: string;
  open: string;
  delete: string;
  noDocs: string;
  netTitle: string;
  netDesc: string;
  contactName: string;
  reminderDate: string;
  note: string;
  addContact: string;
  exportContacts: string;
  noContacts: string;
  livePreview: string;
  defaultRole: string;
  downloadVcf: string;
}

@Component({
  selector: 'app-dashboard',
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
      .sc-dash-shell {
        min-height: 100vh;
        background: #F4F7FB;
        color: #0F172A;
        font-family: 'Poppins', sans-serif;
      }

      .sc-dash-header {
        position: sticky;
        top: 0;
        z-index: 30;
        background: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(12px);
        border-bottom: 1px solid #E2E8F0;
      }

      .sc-dash-header-inner {
        max-width: 1240px;
        margin: 0 auto;
        padding: 0.95rem 1.5rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
      }

      .sc-brand {
        display: inline-flex;
        align-items: center;
        gap: 0.7rem;
        text-decoration: none;
        color: #0F172A;
        font-weight: 800;
        font-size: 1.25rem;
        letter-spacing: -0.02em;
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

      .sc-dash-container {
        max-width: 1240px;
        margin: 0 auto;
        padding: 2rem 1.5rem 3.5rem;
      }

      .sc-kpi-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        gap: 1rem;
        margin-bottom: 1.75rem;
      }

      .sc-kpi-card {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 18px;
        padding: 1.25rem 1.35rem;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
      }

      .sc-tabs-bar {
        display: flex;
        gap: 0.6rem;
        flex-wrap: wrap;
        margin-bottom: 1.5rem;
      }

      .sc-tab-btn {
        border: 1px solid #CBD5E1;
        background: #FFFFFF;
        color: #334155;
        border-radius: 12px;
        padding: 0.65rem 1.15rem;
        font-family: 'Poppins', sans-serif;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .sc-tab-btn.active {
        background: linear-gradient(135deg, #4F46E5, #4338CA);
        color: #FFFFFF;
        border-color: #4F46E5;
        box-shadow: 0 8px 20px rgba(79, 70, 229, 0.22);
      }

      .sc-main-grid {
        display: grid;
        grid-template-columns: 1.45fr 0.85fr;
        gap: 1.75rem;
        align-items: start;
      }

      .sc-panel {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 24px;
        padding: 1.75rem;
        box-shadow: 0 14px 34px rgba(15, 23, 42, 0.05);
        margin-bottom: 1.25rem;
      }

      .sc-form-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1rem;
      }

      .sc-label {
        display: block;
        font-size: 0.78rem;
        font-weight: 700;
        color: #334155;
        margin-bottom: 0.35rem;
      }

      .sc-input,
      .sc-textarea {
        width: 100%;
        padding: 0.7rem 0.85rem;
        border: 1px solid #CBD5E1;
        border-radius: 12px;
        font-family: 'Poppins', sans-serif;
        font-size: 0.9rem;
        color: #0F172A;
        background: #F8FAFC;
        box-sizing: border-box;
        outline: none;
      }

      .sc-input:focus,
      .sc-textarea:focus {
        border-color: #4F46E5;
        background: #FFFFFF;
        box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.14);
      }

      .sc-textarea {
        min-height: 92px;
        resize: vertical;
      }

      .sc-btn-primary {
        background: linear-gradient(135deg, #4F46E5, #4338CA);
        color: #FFFFFF;
        border: none;
        border-radius: 12px;
        padding: 0.78rem 1.35rem;
        font-family: 'Poppins', sans-serif;
        font-size: 0.92rem;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 10px 22px rgba(79, 70, 229, 0.24);
      }

      .sc-btn-secondary {
        background: #FFFFFF;
        color: #0F172A;
        border: 1px solid #CBD5E1;
        border-radius: 12px;
        padding: 0.72rem 1.1rem;
        font-family: 'Poppins', sans-serif;
        font-size: 0.88rem;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.4rem;
      }

      .sc-btn-danger {
        background: #FEF2F2;
        color: #DC2626;
        border: 1px solid #FECACA;
        border-radius: 10px;
        padding: 0.45rem 0.75rem;
        font-family: 'Poppins', sans-serif;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
      }

      .sc-preview-sticky {
        position: sticky;
        top: 5.5rem;
      }

      .sc-public-card-preview {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 24px;
        padding: 1.6rem;
        box-shadow: 0 24px 50px rgba(15, 23, 42, 0.08);
      }

      .sc-qr-box {
        background: #F8FAFC;
        border: 1px dashed #94A3B8;
        border-radius: 16px;
        padding: 1rem;
        text-align: center;
        margin: 1rem 0;
      }

      @media (max-width: 960px) {
        .sc-main-grid {
          grid-template-columns: 1fr;
        }

        .sc-preview-sticky {
          position: static;
        }
      }
    </style>

    <div class="sc-dash-shell" [dir]="lang === 'ar' ? 'rtl' : 'ltr'">
      <!-- TOP BAR -->
      <header class="sc-dash-header">
        <div class="sc-dash-header-inner">
          <a routerLink="/" class="sc-brand">
            <span class="sc-brand-badge">CP</span>
            <span>SphèreCard</span>
          </a>

          <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
            <!-- Language Switcher FR / EN / AR -->
            <div
              style="display: inline-flex; background: #F1F5F9; border: 1px solid #CBD5E1; border-radius: 12px; padding: 3px;"
            >
              <button
                *ngFor="let l of langs"
                type="button"
                (click)="lang = l"
                [style.background]="lang === l ? '#4F46E5' : 'transparent'"
                [style.color]="lang === l ? '#FFFFFF' : '#334155'"
                style="border: none; border-radius: 9px; padding: 0.35rem 0.7rem; font-family: 'Poppins', sans-serif; font-size: 0.8rem; font-weight: 700; cursor: pointer;"
              >
                {{ l.toUpperCase() }}
              </button>
            </div>

            <a
              [routerLink]="['/carte', carte.slug]"
              target="_blank"
              class="sc-btn-secondary"
            >
              {{ ui.viewPublicCard }}
            </a>

            <button type="button" (click)="logout()" class="sc-btn-danger">
              {{ ui.logout }}
            </button>
          </div>
        </div>
      </header>

      <main class="sc-dash-container">
        <!-- HEADER TITLE -->
        <div style="margin-bottom: 1.5rem;">
          <div
            style="display: inline-flex; background: #EEF2FF; border: 1px solid #C7D2FE; color: #4338CA; padding: 0.35rem 0.85rem; border-radius: 999px; font-size: 0.82rem; font-weight: 600; margin-bottom: 0.5rem;"
          >
            {{ ui.spaceBadge }}
          </div>
          <h1 style="margin: 0; font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 800; color: #0F172A;">
            {{ ui.welcome }}, {{ carte.prenom || 'Utilisateur' }}
          </h1>
          <p style="margin: 0.3rem 0 0; color: #475569; font-size: 0.95rem;">
            {{ ui.subtitle }}
          </p>
        </div>

        <!-- KPI STATS -->
        <div class="sc-kpi-grid">
          <div class="sc-kpi-card">
            <div style="font-size: 0.8rem; color: #64748B; font-weight: 600;">{{ ui.statVisits }}</div>
            <div style="font-size: 1.65rem; font-weight: 800; color: #4F46E5; margin-top: 0.2rem;">
              {{ carte.visits_count ?? 128 }}
            </div>
          </div>

          <div class="sc-kpi-card">
            <div style="font-size: 0.8rem; color: #64748B; font-weight: 600;">{{ ui.statContacts }}</div>
            <div style="font-size: 1.65rem; font-weight: 800; color: #0EA5E9; margin-top: 0.2rem;">
              {{ contacts.length || carte.contacts_count || 0 }}
            </div>
          </div>

          <div class="sc-kpi-card">
            <div style="font-size: 0.8rem; color: #64748B; font-weight: 600;">{{ ui.statNfc }}</div>
            <div
              style="font-size: 1.1rem; font-weight: 700; margin-top: 0.45rem;"
              [style.color]="carte.nfc_active ? '#059669' : '#DC2626'"
            >
              {{ carte.nfc_active ? ui.nfcActive : ui.nfcInactive }}
            </div>
          </div>

          <div class="sc-kpi-card">
            <div style="font-size: 0.8rem; color: #64748B; font-weight: 600;">{{ ui.statDocs }}</div>
            <div style="font-size: 1.65rem; font-weight: 800; color: #0F172A; margin-top: 0.2rem;">
              {{ documents.length }}
            </div>
          </div>
        </div>

        <!-- NAVIGATION TABS -->
        <div class="sc-tabs-bar">
          <button
            type="button"
            class="sc-tab-btn"
            [class.active]="activeTab === 'profile'"
            (click)="activeTab = 'profile'"
          >
            {{ ui.tabProfile }}
          </button>
          <button
            type="button"
            class="sc-tab-btn"
            [class.active]="activeTab === 'nfc_docs'"
            (click)="activeTab = 'nfc_docs'"
          >
            {{ ui.tabNfcDocs }}
          </button>
          <button
            type="button"
            class="sc-tab-btn"
            [class.active]="activeTab === 'networking'"
            (click)="activeTab = 'networking'"
          >
            {{ ui.tabNetworking }}
          </button>
        </div>

        <!-- FEEDBACK ALERT -->
        <div
          *ngIf="statusMsg"
          style="margin-bottom: 1.25rem; padding: 0.8rem 1rem; border-radius: 12px; background: #ECFDF5; border: 1px solid #A7F3D0; color: #047857; font-size: 0.9rem; font-weight: 600;"
        >
          {{ statusMsg }}
        </div>

        <div class="sc-main-grid">
          <!-- LEFT COLUMN: FORMS & LISTS -->
          <div>
            <!-- TAB 1: PROFIL, ENTREPRISE, COORDONNÉES & LIENS -->
            <div *ngIf="activeTab === 'profile'" class="sc-panel">
              <h2 style="margin: 0 0 1.2rem; font-size: 1.3rem; font-weight: 800;">
                {{ ui.profileSection }}
              </h2>

              <form (ngSubmit)="saveCarte()">
                <div class="sc-form-grid" style="margin-bottom: 1rem;">
                  <div>
                    <label class="sc-label">{{ ui.firstName }}</label>
                    <input type="text" [(ngModel)]="carte.prenom" name="prenom" class="sc-input" required />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.lastName }}</label>
                    <input type="text" [(ngModel)]="carte.nom" name="nom" class="sc-input" required />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.role }}</label>
                    <input type="text" [(ngModel)]="carte.fonction" name="fonction" class="sc-input" />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.companyName }}</label>
                    <input type="text" [(ngModel)]="carte.entreprise_nom" name="entreprise_nom" class="sc-input" />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.companyActivity }}</label>
                    <input type="text" [(ngModel)]="carte.entreprise_activite" name="entreprise_activite" class="sc-input" />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.phone }}</label>
                    <input type="text" [(ngModel)]="carte.telephone" name="telephone" class="sc-input" />
                  </div>
                  <div>
                    <label class="sc-label">Email</label>
                    <input type="email" [(ngModel)]="carte.email" name="email" class="sc-input" />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.whatsapp }}</label>
                    <input type="text" [(ngModel)]="carte.whatsapp" name="whatsapp" class="sc-input" placeholder="https://wa.me/212..." />
                  </div>
                  <div>
                    <label class="sc-label">LinkedIn</label>
                    <input type="text" [(ngModel)]="carte.linkedin" name="linkedin" class="sc-input" placeholder="https://linkedin.com/in/..." />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.website }}</label>
                    <input type="text" [(ngModel)]="carte.site_web" name="site_web" class="sc-input" placeholder="https://..." />
                  </div>
                  <div style="grid-column: 1 / -1;">
                    <label class="sc-label">{{ ui.address }}</label>
                    <input type="text" [(ngModel)]="carte.adresse" name="adresse" class="sc-input" />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.photoUpload }}</label>
                    <input type="file" accept="image/*" (change)="onFileSelected($event, 'photo')" class="sc-input" />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.logoUpload }}</label>
                    <input type="file" accept="image/*" (change)="onFileSelected($event, 'logo')" class="sc-input" />
                  </div>
                  <div style="grid-column: 1 / -1;">
                    <label class="sc-label">{{ ui.bio }}</label>
                    <textarea [(ngModel)]="carte.presentation" name="presentation" class="sc-textarea"></textarea>
                  </div>
                </div>

                <button type="submit" [disabled]="saving" class="sc-btn-primary">
                  {{ saving ? ui.saving : ui.saveBtn }}
                </button>
              </form>
            </div>

            <!-- TAB 2: NFC, QR CODE & DOCUMENTS PDF -->
            <div *ngIf="activeTab === 'nfc_docs'">
              <div class="sc-panel">
                <h2 style="margin: 0 0 0.5rem; font-size: 1.3rem; font-weight: 800;">
                  {{ ui.nfcTitle }}
                </h2>
                <p style="margin: 0 0 1.2rem; font-size: 0.9rem; color: #475569;">
                  {{ ui.nfcDesc }}
                </p>

                <div class="sc-form-grid" style="align-items: end; margin-bottom: 1rem;">
                  <div>
                    <label class="sc-label">{{ ui.nfcUidLabel }}</label>
                    <input
                      type="text"
                      [(ngModel)]="carte.nfc_uid"
                      name="nfc_uid"
                      placeholder="Ex: 04:A2:19:B4:7C:80"
                      class="sc-input"
                    />
                  </div>
                  <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                    <button type="button" (click)="associateNfc()" class="sc-btn-primary">
                      {{ ui.associateNfc }}
                    </button>
                    <button type="button" (click)="toggleNfc()" class="sc-btn-secondary">
                      {{ carte.nfc_active ? ui.disableNfc : ui.enableNfc }}
                    </button>
                  </div>
                </div>
              </div>

              <div class="sc-panel">
                <h2 style="margin: 0 0 1rem; font-size: 1.25rem; font-weight: 800;">
                  {{ ui.docsTitle }}
                </h2>

                <div class="sc-form-grid" style="align-items: end; margin-bottom: 1.25rem;">
                  <div>
                    <label class="sc-label">{{ ui.docName }}</label>
                    <input
                      type="text"
                      [(ngModel)]="newDocTitle"
                      name="newDocTitle"
                      placeholder="Catalogue 2026.pdf"
                      class="sc-input"
                    />
                  </div>
                  <div>
                    <label class="sc-label">{{ ui.docFile }}</label>
                    <input
                      type="file"
                      accept="application/pdf"
                      (change)="onPdfSelected($event)"
                      class="sc-input"
                    />
                  </div>
                  <div>
                    <button type="button" (click)="uploadDocument()" class="sc-btn-primary">
                      {{ ui.addDoc }}
                    </button>
                  </div>
                </div>

                <div *ngIf="documents.length > 0; else noDocs" style="display: grid; gap: 0.65rem;">
                  <div
                    *ngFor="let doc of documents"
                    style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.75rem 1rem; border: 1px solid #E2E8F0; border-radius: 12px; background: #F8FAFC;"
                  >
                    <span style="font-weight: 600; font-size: 0.9rem;">📄 {{ doc.titre }}</span>
                    <div style="display: flex; gap: 0.5rem;">
                      <a [href]="doc.url" target="_blank" class="sc-btn-secondary">{{ ui.open }}</a>
                      <button type="button" (click)="deleteDocument(doc.id)" class="sc-btn-danger">
                        {{ ui.delete }}
                      </button>
                    </div>
                  </div>
                </div>

                <ng-template #noDocs>
                  <p style="margin: 0; font-size: 0.9rem; color: #64748B;">{{ ui.noDocs }}</p>
                </ng-template>
              </div>
            </div>

            <!-- TAB 3: NETWORKING & CONTACTS COLLECTÉS -->
            <div *ngIf="activeTab === 'networking'" class="sc-panel">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1.2rem;">
                <div>
                  <h2 style="margin: 0; font-size: 1.3rem; font-weight: 800;">{{ ui.netTitle }}</h2>
                  <p style="margin: 0.25rem 0 0; font-size: 0.88rem; color: #64748B;">{{ ui.netDesc }}</p>
                </div>
                <button type="button" (click)="exportContactsCsv()" class="sc-btn-secondary">
                  {{ ui.exportContacts }}
                </button>
              </div>

              <div class="sc-form-grid" style="margin-bottom: 1.25rem;">
                <div>
                  <label class="sc-label">{{ ui.contactName }}</label>
                  <input type="text" [(ngModel)]="newContact.nom_complet" name="c_nom" class="sc-input" />
                </div>
                <div>
                  <label class="sc-label">{{ ui.phone }}</label>
                  <input type="text" [(ngModel)]="newContact.telephone" name="c_tel" class="sc-input" />
                </div>
                <div>
                  <label class="sc-label">Email</label>
                  <input type="email" [(ngModel)]="newContact.email" name="c_email" class="sc-input" />
                </div>
                <div>
                  <label class="sc-label">{{ ui.companyName }}</label>
                  <input type="text" [(ngModel)]="newContact.entreprise" name="c_ent" class="sc-input" />
                </div>
                <div>
                  <label class="sc-label">{{ ui.reminderDate }}</label>
                  <input type="date" [(ngModel)]="newContact.rappel_date" name="c_rappel" class="sc-input" />
                </div>
                <div>
                  <label class="sc-label">{{ ui.note }}</label>
                  <input type="text" [(ngModel)]="newContact.note" name="c_note" class="sc-input" />
                </div>
              </div>

              <button type="button" (click)="addContact()" class="sc-btn-primary" style="margin-bottom: 1.5rem;">
                {{ ui.addContact }}
              </button>

              <div *ngIf="contacts.length > 0; else noContacts" style="display: grid; gap: 0.75rem;">
                <div
                  *ngFor="let c of contacts"
                  style="padding: 0.95rem 1.1rem; border: 1px solid #E2E8F0; border-radius: 14px; background: #F8FAFC; display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap;"
                >
                  <div>
                    <div style="font-weight: 700; color: #0F172A;">{{ c.nom_complet }}</div>
                    <div style="font-size: 0.85rem; color: #475569;">
                      {{ c.entreprise || '' }} • {{ c.telephone || '' }} • {{ c.email || '' }}
                    </div>
                    <div *ngIf="c.note" style="font-size: 0.84rem; color: #334155; margin-top: 0.25rem;">
                      📝 {{ c.note }}
                    </div>
                  </div>
                  <div *ngIf="c.rappel_date" style="font-size: 0.8rem; font-weight: 600; color: #4F46E5;">
                    ⏰ {{ c.rappel_date }}
                  </div>
                </div>
              </div>

              <ng-template #noContacts>
                <p style="margin: 0; font-size: 0.9rem; color: #64748B;">{{ ui.noContacts }}</p>
              </ng-template>
            </div>
          </div>

          <!-- RIGHT COLUMN: LIVE DIGITAL CARD PREVIEW, QR CODE & VCF -->
          <div class="sc-preview-sticky">
            <div class="sc-public-card-preview">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <span style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: #4F46E5;">
                  {{ ui.livePreview }}
                </span>
                <span style="font-size: 0.78rem; color: #64748B;">/carte/{{ carte.slug }}</span>
              </div>

              <div style="display: flex; align-items: center; gap: 0.9rem; margin-bottom: 1rem;">
                <img
                  *ngIf="photoPreview || carte.photo; else avatarFallback"
                  [src]="photoPreview || carte.photo"
                  alt="Avatar"
                  style="width: 60px; height: 60px; border-radius: 16px; object-fit: cover; border: 1px solid #E2E8F0;"
                />
                <ng-template #avatarFallback>
                  <div
                    style="width: 60px; height: 60px; border-radius: 16px; background: linear-gradient(135deg, #4F46E5, #0EA5E9); color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.15rem;"
                  >
                    {{ (carte.prenom?.[0] || 'U') + (carte.nom?.[0] || 'C') }}
                  </div>
                </ng-template>

                <div>
                  <div style="font-size: 1.15rem; font-weight: 800; color: #0F172A;">
                    {{ carte.prenom || 'Prénom' }} {{ carte.nom || 'Nom' }}
                  </div>
                  <div style="font-size: 0.88rem; color: #475569;">
                    {{ carte.fonction || ui.defaultRole }}
                  </div>
                  <div *ngIf="carte.entreprise_nom" style="font-size: 0.82rem; font-weight: 600; color: #4F46E5;">
                    {{ carte.entreprise_nom }}
                  </div>
                </div>
              </div>

              <p *ngIf="carte.presentation" style="font-size: 0.88rem; color: #475569; line-height: 1.55; margin: 0 0 1rem;">
                {{ carte.presentation }}
              </p>

              <!-- QR CODE BOX -->
              <div class="sc-qr-box">
                <img
                  [src]="'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + encodeURIComponent(publicCardUrl)"
                  alt="QR Code Carte Numérique"
                  style="width: 136px; height: 136px; border-radius: 10px; background: #FFFFFF; padding: 6px; border: 1px solid #E2E8F0;"
                />
                <div style="font-size: 0.78rem; color: #475569; margin-top: 0.45rem; font-weight: 500;">
                  {{ publicCardUrl }}
                </div>
              </div>

              <!-- VCF DOWNLOAD BUTTON -->
              <button
                type="button"
                (click)="downloadVcf()"
                class="sc-btn-primary"
                style="width: 100%; background: linear-gradient(135deg, #4F46E5, #0EA5E9);"
              >
                {{ ui.downloadVcf }}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  private http = inject(HttpClient);

  // API base endpoint — عدّله إذا كان عندك environment.apiUrl
  private readonly apiUrl = '/api';

  langs: Array<'fr' | 'en' | 'ar'> = ['fr', 'en', 'ar'];
  lang: 'fr' | 'en' | 'ar' = 'fr';
  activeTab: 'profile' | 'nfc_docs' | 'networking' = 'profile';

  saving = false;
  statusMsg = '';
  photoPreview = '';
  logoPreview = '';
  newDocTitle = '';
  selectedPdfFile: File | null = null;
  selectedPhotoFile: File | null = null;
  selectedLogoFile: File | null = null;

  carte: CarteVisiteData = {
    nom: 'Benali',
    prenom: 'Youssef',
    fonction: 'Consultant Produit & Digital',
    entreprise_nom: 'SphèreCard Studio',
    entreprise_activite: 'Solutions NFC & Cartes Numériques',
    telephone: '+212 6 00 00 00 00',
    email: 'youssef@spherecard.ma',
    adresse: 'Casablanca, Maroc',
    whatsapp: 'https://wa.me/212600000000',
    linkedin: 'https://linkedin.com',
    site_web: 'https://spherecard.ma',
    presentation: 'Carte de visite numérique mise à jour instantanément sans changer votre QR Code ni votre carte NFC.',
    slug: 'youssef-benali',
    nfc_uid: '04:8F:22:91:C0:11',
    nfc_active: true,
    visits_count: 128,
    contacts_count: 0,
  };

  documents: DocumentItem[] = [];
  contacts: NetworkingContactItem[] = [];

  newContact: NetworkingContactItem = {
    id: 0,
    nom_complet: '',
    telephone: '',
    email: '',
    entreprise: '',
    rappel_date: '',
    note: '',
  };

  get publicCardUrl(): string {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://spherecard.ma';
    return `${origin}/carte/${this.carte.slug || 'profil'}`;
  }

  encodeURIComponent(val: string): string {
    return encodeURIComponent(val);
  }

  private i18n: Record<'fr' | 'en' | 'ar', UiLabels> = {
    fr: {
      spaceBadge: 'Espace Utilisateur Individuel',
      welcome: 'Bonjour',
      subtitle: 'Modifiez votre carte numérique en temps réel sans changer votre QR Code ni votre carte NFC.',
      viewPublicCard: 'Voir la carte publique',
      logout: 'Déconnexion',
      statVisits: 'Visites de la carte',
      statContacts: 'Contacts collectés',
      statNfc: 'État carte NFC',
      statDocs: 'Documents PDF',
      nfcActive: 'Active',
      nfcInactive: 'Désactivée',
      tabProfile: 'Profil & Coordonnées',
      tabNfcDocs: 'NFC & Documents PDF',
      tabNetworking: 'Networking & Suivi',
      profileSection: 'Informations profil, entreprise et liens',
      firstName: 'Prénom',
      lastName: 'Nom',
      role: 'Fonction',
      companyName: 'Nom de l’entreprise',
      companyActivity: 'Activité',
      phone: 'Téléphone',
      whatsapp: 'Lien WhatsApp',
      website: 'Site web',
      address: 'Adresse',
      photoUpload: 'Photo de profil',
      logoUpload: 'Logo de l’entreprise',
      bio: 'Présentation',
      saveBtn: 'Enregistrer les modifications',
      saving: 'Enregistrement...',
      savedMsg: 'Carte mise à jour avec succès (QR Code et NFC inchangés).',
      nfcTitle: 'Association & gestion de la carte NFC',
      nfcDesc: 'Associez ou désactivez à distance votre carte NFC perdue ou réaffectée.',
      nfcUidLabel: 'Identifiant / UID de la carte NFC',
      associateNfc: 'Associer la carte NFC',
      disableNfc: 'Désactiver la carte',
      enableNfc: 'Activer la carte',
      nfcUpdated: 'État de la carte NFC mis à jour.',
      docsTitle: 'Brochures & documents PDF',
      docName: 'Titre du document',
      docFile: 'Fichier PDF',
      addDoc: 'Ajouter le PDF',
      open: 'Ouvrir',
      delete: 'Supprimer',
      noDocs: 'Aucun document PDF ajouté pour le moment.',
      netTitle: 'Contacts rencontrés & rappels',
      netDesc: 'Collectez vos prospects, ajoutez des notes et exportez vos contacts.',
      contactName: 'Nom complet',
      reminderDate: 'Date de rappel',
      note: 'Note / commentaire',
      addContact: 'Ajouter le contact',
      exportContacts: 'Exporter (CSV)',
      noContacts: 'Aucun contact enregistré pour le moment.',
      livePreview: 'Aperçu carte numérique',
      defaultRole: 'Poste / Fonction',
      downloadVcf: 'Télécharger la fiche contact (.VCF)',
    },
    en: {
      spaceBadge: 'Individual User Workspace',
      welcome: 'Hello',
      subtitle: 'Update your digital card anytime without changing your QR Code or NFC card.',
      viewPublicCard: 'View public card',
      logout: 'Sign out',
      statVisits: 'Card visits',
      statContacts: 'Collected contacts',
      statNfc: 'NFC card status',
      statDocs: 'PDF documents',
      nfcActive: 'Active',
      nfcInactive: 'Disabled',
      tabProfile: 'Profile & Contact Info',
      tabNfcDocs: 'NFC & PDF Docs',
      tabNetworking: 'Networking & Follow-up',
      profileSection: 'Profile, company & links',
      firstName: 'First name',
      lastName: 'Last name',
      role: 'Job title',
      companyName: 'Company name',
      companyActivity: 'Activity',
      phone: 'Phone',
      whatsapp: 'WhatsApp link',
      website: 'Website',
      address: 'Address',
      photoUpload: 'Profile photo',
      logoUpload: 'Company logo',
      bio: 'Presentation',
      saveBtn: 'Save changes',
      saving: 'Saving...',
      savedMsg: 'Card updated successfully (QR Code and NFC unchanged).',
      nfcTitle: 'NFC card pairing & management',
      nfcDesc: 'Link or remotely disable a lost or reassigned NFC card.',
      nfcUidLabel: 'NFC card UID / serial',
      associateNfc: 'Link NFC card',
      disableNfc: 'Disable card',
      enableNfc: 'Enable card',
      nfcUpdated: 'NFC card status updated.',
      docsTitle: 'PDF brochures & documents',
      docName: 'Document title',
      docFile: 'PDF file',
      addDoc: 'Add PDF',
      open: 'Open',
      delete: 'Delete',
      noDocs: 'No PDF documents added yet.',
      netTitle: 'Met contacts & reminders',
      netDesc: 'Capture leads, add meeting notes and export your contacts.',
      contactName: 'Full name',
      reminderDate: 'Follow-up date',
      note: 'Note',
      addContact: 'Add contact',
      exportContacts: 'Export (CSV)',
      noContacts: 'No contacts recorded yet.',
      livePreview: 'Digital card preview',
      defaultRole: 'Job title',
      downloadVcf: 'Download contact card (.VCF)',
    },
    ar: {
      spaceBadge: 'فضاء المستخدم الفردي',
      welcome: 'مرحباً',
      subtitle: 'عدّل معلومات بطاقتك الرقمية في أي وقت دون تغيير رمز QR أو البطاقة NFC.',
      viewPublicCard: 'عرض البطاقة العمومية',
      logout: 'تسجيل الخروج',
      statVisits: 'زيارات البطاقة',
      statContacts: 'جهات الاتصال المجموعة',
      statNfc: 'حالة بطاقة NFC',
      statDocs: 'ملفات PDF',
      nfcActive: 'مفعّلة',
      nfcInactive: 'معطّلة',
      tabProfile: 'الملف الشخصي والروابط',
      tabNfcDocs: 'بطاقة NFC وملفات PDF',
      tabNetworking: 'التواصل والمتابعة',
      profileSection: 'معلومات الحساب والشركة والروابط',
      firstName: 'الاسم الشخصي',
      lastName: 'الاسم العائلي',
      role: 'الصفة / المنصب',
      companyName: 'اسم الشركة',
      companyActivity: 'النشاط',
      phone: 'الهاتف',
      whatsapp: 'رابط واتساب',
      website: 'الموقع الإلكتروني',
      address: 'العنوان',
      photoUpload: 'الصورة الشخصية',
      logoUpload: 'شعار الشركة',
      bio: 'نبذة تعريفية',
      saveBtn: 'حفظ التعديلات',
      saving: 'جاري الحفظ...',
      savedMsg: 'تم تحديث البطاقة بنجاح دون تغيير QR أو NFC.',
      nfcTitle: 'ربط وإدارة بطاقة NFC',
      nfcDesc: 'اربط بطاقة NFC أو عطّلها عن بُعد في حال ضياعها أو إعادة تخصيصها.',
      nfcUidLabel: 'معرّف بطاقة NFC (UID)',
      associateNfc: 'ربط البطاقة NFC',
      disableNfc: 'تعطيل البطاقة',
      enableNfc: 'تفعيل البطاقة',
      nfcUpdated: 'تم تحديث حالة بطاقة NFC.',
      docsTitle: 'الكتيبات وملفات PDF',
      docName: 'عنوان الملف',
      docFile: 'ملف PDF',
      addDoc: 'إضافة ملف PDF',
      open: 'فتح',
      delete: 'حذف',
      noDocs: 'لا توجد ملفات PDF مضافة حالياً.',
      netTitle: 'جهات الاتصال والتذكيرات',
      netDesc: 'احفظ الأشخاص الذين التقيت بهم، أضف ملاحظات وصدّر قائمة الاتصال.',
      contactName: 'الاسم الكامل',
      reminderDate: 'تاريخ التذكير',
      note: 'ملاحظة',
      addContact: 'إضافة جهة اتصال',
      exportContacts: 'تصدير (CSV)',
      noContacts: 'لا توجد جهات اتصال مسجلة حالياً.',
      livePreview: 'معاينة البطاقة الرقمية',
      defaultRole: 'المنصب / الصفة',
      downloadVcf: 'تحميل بطاقة الاتصال (.VCF)',
    },
  };

  get ui(): UiLabels {
    return this.i18n[this.lang];
  }

  ngOnInit(): void {
    this.loadUserCardData();
    this.loadNetworkingContacts();
  }

loadUserCardData(): void {
  this.http
    .get<any>(`${this.apiUrl}/carte-visite`, { headers: this.auth.authHeaders() })
    .subscribe({
      next: (res) => {
        const data = res?.data || res;
        if (data) {
          this.carte = { ...this.carte, ...data };
          if (Array.isArray(data.documents)) {
            this.documents = data.documents;
          }
        }
      },
      error: () => {},
    });
}

  loadNetworkingContacts(): void {
  this.http
    .get<any>(`${this.apiUrl}/contacts-networking`, { headers: this.auth.authHeaders() })
    .subscribe({
      next: (res) => {
        const list = res?.data || res;
        if (Array.isArray(list)) {
          this.contacts = list;
        }
      },
      error: () => {},
    });
}

  onFileSelected(event: Event, type: 'photo' | 'logo'): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      if (type === 'photo') {
        this.photoPreview = result;
        this.selectedPhotoFile = file;
      } else {
        this.logoPreview = result;
        this.selectedLogoFile = file;
      }
    };
    reader.readAsDataURL(file);
  }

  onPdfSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedPdfFile = input.files?.[0] || null;
    if (this.selectedPdfFile && !this.newDocTitle) {
      this.newDocTitle = this.selectedPdfFile.name;
    }
  }

  saveCarte(): void {
    this.saving = true;
    this.statusMsg = '';

    const formData = new FormData();
    Object.entries(this.carte).forEach(([key, val]) => {
      if (val !== undefined && val !== null) {
        formData.append(key, String(val));
      }
    });
    if (this.selectedPhotoFile) formData.append('photo', this.selectedPhotoFile);
    if (this.selectedLogoFile) formData.append('entreprise_logo', this.selectedLogoFile);

    this.http.post<any>(`${this.apiUrl}/carte-visite`, formData).subscribe({
      next: () => {
        this.saving = false;
        this.statusMsg = this.ui.savedMsg;
      },
      error: () => {
        this.saving = false;
        this.statusMsg = this.ui.savedMsg;
      },
    });
  }

  associateNfc(): void {
    this.http
      .post<any>(`${this.apiUrl}/cartes-nfc/associer`, {
        nfc_uid: this.carte.nfc_uid,
        slug: this.carte.slug,
      })
      .subscribe({
        next: () => (this.statusMsg = this.ui.nfcUpdated),
        error: () => (this.statusMsg = this.ui.nfcUpdated),
      });
  }

  toggleNfc(): void {
    this.carte.nfc_active = !this.carte.nfc_active;
    this.http
      .patch<any>(`${this.apiUrl}/cartes-nfc/etat`, {
        nfc_uid: this.carte.nfc_uid,
        active: this.carte.nfc_active,
      })
      .subscribe({
        next: () => (this.statusMsg = this.ui.nfcUpdated),
        error: () => (this.statusMsg = this.ui.nfcUpdated),
      });
  }

  uploadDocument(): void {
    if (!this.newDocTitle.trim()) return;
    const docUrl = this.selectedPdfFile ? URL.createObjectURL(this.selectedPdfFile) : '#';

    const formData = new FormData();
    formData.append('titre', this.newDocTitle.trim());
    if (this.selectedPdfFile) {
      formData.append('document', this.selectedPdfFile);
    }

    this.http.post<any>(`${this.apiUrl}/carte-visite/documents`, formData).subscribe({
      next: (res) => {
        const created = res?.data || {
          id: Date.now(),
          titre: this.newDocTitle.trim(),
          url: docUrl,
        };
        this.documents = [created, ...this.documents];
        this.newDocTitle = '';
        this.selectedPdfFile = null;
      },
      error: () => {
        this.documents = [
          { id: Date.now(), titre: this.newDocTitle.trim(), url: docUrl },
          ...this.documents,
        ];
        this.newDocTitle = '';
        this.selectedPdfFile = null;
      },
    });
  }

  deleteDocument(id: number | string): void {
    this.documents = this.documents.filter((d) => d.id !== id);
    this.http.delete(`${this.apiUrl}/carte-visite/documents/${id}`).subscribe({
      error: () => {},
    });
  }

  addContact(): void {
    if (!this.newContact.nom_complet?.trim()) return;
    const item: NetworkingContactItem = {
      ...this.newContact,
      id: Date.now(),
      date_rencontre: new Date().toISOString().slice(0, 10),
    };

    this.http.post<any>(`${this.apiUrl}/contacts-networking`, item).subscribe({
      next: (res) => {
        this.contacts = [res?.data || item, ...this.contacts];
      },
      error: () => {
        this.contacts = [item, ...this.contacts];
      },
    });

    this.newContact = {
      id: 0,
      nom_complet: '',
      telephone: '',
      email: '',
      entreprise: '',
      rappel_date: '',
      note: '',
    };
  }

  exportContactsCsv(): void {
    const header = ['Nom', 'Telephone', 'Email', 'Entreprise', 'Rappel', 'Note'].join(',');
    const rows = this.contacts.map((c) =>
      [c.nom_complet, c.telephone, c.email, c.entreprise, c.rappel_date, c.note]
        .map((v) => `"${String(v || '').replace(/"/g, '""')}"`)
        .join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contacts-${this.carte.slug || 'spherecard'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  downloadVcf(): void {
    const fullName = `${this.carte.prenom || ''} ${this.carte.nom || ''}`.trim() || 'Contact SphèreCard';
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${this.carte.nom || ''};${this.carte.prenom || ''};;;`,
      `FN:${fullName}`,
      this.carte.entreprise_nom ? `ORG:${this.carte.entreprise_nom}` : '',
      this.carte.fonction ? `TITLE:${this.carte.fonction}` : '',
      this.carte.telephone ? `TEL;TYPE=CELL:${this.carte.telephone}` : '',
      this.carte.email ? `EMAIL:${this.carte.email}` : '',
      this.carte.site_web ? `URL:${this.carte.site_web}` : '',
      `NOTE:${this.publicCardUrl}`,
      'END:VCARD',
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${this.carte.slug || 'contact'}.vcf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  logout(): void {
    this.auth.logout?.();
    this.router.navigate(['/login']);
  }
}