import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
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
  imports: [CommonModule, FormsModule],
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: #f8fafc;
      padding: 1.5rem 1rem 3rem;
      font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
    }

    .page-wrap {
      max-width: 480px;
      margin: 0 auto;
    }

    .top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1rem;
      gap: 0.75rem;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 700;
      font-size: 0.95rem;
      color: #0f172a;
    }

    .brand-badge {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: #4f46e5;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 800;
    }

    .lang-switcher {
      display: inline-flex;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 999px;
      padding: 0.2rem;
      gap: 0.15rem;
    }

    .lang-btn {
      border: none;
      background: transparent;
      color: #475569;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.3rem 0.65rem;
      border-radius: 999px;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .lang-btn.active {
      background: #4f46e5;
      color: #ffffff;
    }

    .card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 10px 25px -10px rgba(15, 23, 42, 0.08);
    }

    .card-header-band {
      height: 88px;
      background: linear-gradient(135deg, #4f46e5 0%, #4338ca 65%, #1e293b 100%);
    }

    .card-content {
      padding: 0 1.4rem 1.6rem;
    }

    .identity-row {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 0.75rem;
      margin-top: -42px;
      margin-bottom: 0.9rem;
    }

    .avatar {
      width: 84px;
      height: 84px;
      border-radius: 18px;
      background: #4f46e5;
      color: #ffffff;
      border: 4px solid #ffffff;
      box-shadow: 0 8px 18px rgba(79, 70, 229, 0.22);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.65rem;
      font-weight: 800;
      object-fit: cover;
      flex-shrink: 0;
    }

    .company-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: #eef2ff;
      color: #4338ca;
      border: 1px solid #c7d2fe;
      padding: 0.3rem 0.7rem;
      border-radius: 999px;
      font-size: 0.78rem;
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
      font-size: 1.4rem;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.02em;
    }

    .job-title {
      margin: 0.25rem 0 0;
      font-size: 0.9rem;
      font-weight: 500;
      color: #475569;
    }

    .bio {
      margin: 0.85rem 0 0;
      font-size: 0.88rem;
      line-height: 1.55;
      color: #334155;
    }

    .mini-actions {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.5rem;
      margin-top: 1.15rem;
    }

    .mini-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      padding: 0.55rem 0.5rem;
      border-radius: 10px;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      color: #0f172a;
      font-size: 0.8rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.15s ease;
    }

    .mini-btn:hover {
      border-color: #c7d2fe;
      background: #eef2ff;
      color: #4338ca;
    }

    .btn-primary-dark {
      width: 100%;
      margin-top: 0.65rem;
      padding: 0.78rem 1rem;
      border-radius: 12px;
      background: #0f172a;
      color: #ffffff;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      box-sizing: border-box;
      transition: background 0.15s ease;
    }

    .btn-primary-dark:hover {
      background: #1e293b;
    }

    .links-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-top: 0.85rem;
    }

    .link-tag {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.38rem 0.7rem;
      border-radius: 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      color: #334155;
      font-size: 0.78rem;
      font-weight: 500;
      text-decoration: none;
    }

    .link-tag:hover {
      border-color: #cbd5e1;
      background: #f1f5f9;
    }

    .divider {
      border: none;
      border-top: 1px solid #e2e8f0;
      margin: 1.4rem 0;
    }

    .section-title {
      margin: 0 0 0.25rem;
      font-size: 1.05rem;
      font-weight: 700;
      color: #0f172a;
    }

    .section-sub {
      margin: 0 0 0.9rem;
      font-size: 0.82rem;
      color: #64748b;
    }

    .form-group {
      margin-bottom: 0.7rem;
    }

    .input,
    .textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 0.65rem 0.85rem;
      border-radius: 10px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #0f172a;
      font-size: 0.88rem;
      font-family: inherit;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }

    .input:focus,
    .textarea:focus {
      outline: none;
      border-color: #4f46e5;
      box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
    }

    .textarea {
      min-height: 78px;
      resize: vertical;
    }

    .consent {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      margin: 0.75rem 0 1rem;
      font-size: 0.8rem;
      line-height: 1.4;
      color: #475569;
      cursor: pointer;
    }

    .consent input {
      margin-top: 0.15rem;
      accent-color: #4f46e5;
      cursor: pointer;
    }

    .btn-indigo {
      width: 100%;
      padding: 0.78rem 1rem;
      border: none;
      border-radius: 12px;
      background: #4f46e5;
      color: #ffffff;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease, opacity 0.15s ease;
    }

    .btn-indigo:hover:not(:disabled) {
      background: #4338ca;
    }

    .btn-indigo:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }

    .state-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 18px;
      padding: 1.75rem 1.25rem;
      text-align: center;
      font-size: 0.9rem;
    }

    .alert-success {
      margin-top: 0.75rem;
      padding: 0.65rem 0.85rem;
      border-radius: 10px;
      background: #eef2ff;
      border: 1px solid #c7d2fe;
      color: #3730a3;
      font-size: 0.84rem;
      font-weight: 500;
    }

    .alert-error {
      margin-top: 0.75rem;
      padding: 0.65rem 0.85rem;
      border-radius: 10px;
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #dc2626;
      font-size: 0.84rem;
      font-weight: 500;
    }
  `],
  template: `
    <div class="page-wrap" [dir]="lang === 'ar' ? 'rtl' : 'ltr'">
      <div class="top-bar">
        <div class="brand">
          <span class="brand-badge">SC</span>
          <span>SphèreCard</span>
        </div>

        <div class="lang-switcher">
          <button type="button" class="lang-btn" [class.active]="lang === 'fr'" (click)="lang = 'fr'">FR</button>
          <button type="button" class="lang-btn" [class.active]="lang === 'en'" (click)="lang = 'en'">EN</button>
          <button type="button" class="lang-btn" [class.active]="lang === 'ar'" (click)="lang = 'ar'">AR</button>
        </div>
      </div>

      <div *ngIf="loading" class="state-card" style="color:#475569;">
        {{ labels[lang].loading }}
      </div>

      <div *ngIf="!loading && notFound" class="state-card" style="color:#dc2626;font-weight:600;">
        {{ labels[lang].notFound }}
      </div>

      <div *ngIf="!loading && carte" class="card">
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
            <a *ngIf="carteData?.brochure_url; else emailFallback"
               [href]="carteData.brochure_url"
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

          <a [href]="carteService.getVcfUrl(carte.slug)" class="btn-primary-dark">
            <span>{{ labels[lang].saveVcf }}</span>
          </a>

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

          <hr class="divider" />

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

  labels = {
    fr: {
      loading: 'Chargement de la carte...',
      notFound: 'Carte introuvable ou désactivée.',
      saveVcf: 'Enregistrer le contact (.VCF)',
      call: 'Appeler',
      whatsapp: 'WhatsApp',
      pdfDoc: 'PDF Doc',
      emailAction: 'Email',
      website: 'Site web',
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
    },
    en: {
      loading: 'Loading card...',
      notFound: 'Card not found or disabled.',
      saveVcf: 'Save contact (.VCF)',
      call: 'Call',
      whatsapp: 'WhatsApp',
      pdfDoc: 'PDF Doc',
      emailAction: 'Email',
      website: 'Website',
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
    },
    ar: {
      loading: 'جاري تحميل البطاقة...',
      notFound: 'البطاقة غير موجودة أو غير مفعلة.',
      saveVcf: 'حفظ جهة الاتصال (.VCF)',
      call: 'اتصال',
      whatsapp: 'واتساب',
      pdfDoc: 'ملف PDF',
      emailAction: 'البريد',
      website: 'الموقع',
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

  get initials(): string {
    const p = this.carte?.prenom?.trim()?.[0] || '';
    const n = this.carte?.nom?.trim()?.[0] || '';
    return (p + n).toUpperCase() || 'SC';
  }

  cleanPhone(phone: string): string {
    return phone.replace(/[^0-9]/g, '');
  }

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') || '';

    if (slug === 'demo' || slug === 'youssef-benali') {
      this.carte = MOCK_CARTE;
      this.lang = MOCK_CARTE.langue || 'fr';
      this.loading = false;
      return;
    }

    this.carteService.getCartePublique(slug).subscribe({
      next: (res) => {
        this.carte = res.data;
        this.lang = res.data.langue || 'fr';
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