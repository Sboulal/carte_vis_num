import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CarteService, CarteVisite } from '../../services/carte.service';

@Component({
  selector: 'app-carte-publique',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div [dir]="lang === 'ar' ? 'rtl' : 'ltr'"
         style="max-width:560px;margin:2rem auto;padding:1.5rem;border:1px solid #e5e7eb;border-radius:14px;font-family:sans-serif;">
      <div style="display:flex;justify-content:flex-end;gap:0.4rem;margin-bottom:1rem;">
        <button type="button" (click)="lang = 'fr'">FR</button>
        <button type="button" (click)="lang = 'en'">EN</button>
        <button type="button" (click)="lang = 'ar'">AR</button>
      </div>

      <p *ngIf="loading">Chargement...</p>
      <p *ngIf="notFound" style="color:#dc2626;">Carte introuvable ou désactivée.</p>

      <div *ngIf="carte">
        <h2 style="margin:0;">{{ carte.prenom }} {{ carte.nom }}</h2>
        <p style="color:#4b5563;margin:0.25rem 0;">{{ carte.fonction }} {{ carte.entreprise ? '— ' + carte.entreprise.nom : '' }}</p>
        <p *ngIf="carte.presentation">{{ carte.presentation }}</p>

        <div style="margin:1rem 0;display:flex;flex-wrap:wrap;gap:0.75rem;">
          <a [href]="carteService.getVcfUrl(carte.slug)"
             style="padding:0.6rem 1rem;background:#111827;color:#fff;text-decoration:none;border-radius:8px;">
            Enregistrer le contact (.VCF)
          </a>
          <a *ngIf="carte.telephone" [href]="'tel:' + carte.telephone"
             style="padding:0.6rem 1rem;border:1px solid #d1d5db;color:#111827;text-decoration:none;border-radius:8px;">
            Appeler
          </a>
          <a *ngIf="carte.whatsapp" [href]="'https://wa.me/' + carte.whatsapp" target="_blank"
             style="padding:0.6rem 1rem;border:1px solid #d1d5db;color:#111827;text-decoration:none;border-radius:8px;">
            WhatsApp
          </a>
        </div>

        <hr style="margin:1.5rem 0;border:none;border-top:1px solid #e5e7eb;" />

        <h3>Échanger mes coordonnées</h3>
        <form (ngSubmit)="submitContact()">
          <div style="margin-bottom:0.75rem;">
            <input type="text" [(ngModel)]="contactForm.nom_complet" name="nom_complet" placeholder="Nom complet *" required
                   style="width:100%;padding:0.55rem;box-sizing:border-box;" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <input type="email" [(ngModel)]="contactForm.email" name="email" placeholder="Email"
                   style="width:100%;padding:0.55rem;box-sizing:border-box;" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <input type="text" [(ngModel)]="contactForm.telephone" name="telephone" placeholder="Téléphone"
                   style="width:100%;padding:0.55rem;box-sizing:border-box;" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <textarea [(ngModel)]="contactForm.notes" name="notes" placeholder="Note / contexte de rencontre"
                      style="width:100%;padding:0.55rem;box-sizing:border-box;"></textarea>
          </div>
          <label style="display:flex;align-items:center;gap:0.5rem;margin-bottom:1rem;font-size:0.9rem;">
            <input type="checkbox" [(ngModel)]="contactForm.consentement_collecte" name="consentement_collecte" required />
            J'accepte le partage et l'enregistrement de mes coordonnées.
          </label>
          <button type="submit" [disabled]="sendingContact"
                  style="padding:0.65rem 1.2rem;background:#2563eb;color:#fff;border:none;border-radius:8px;cursor:pointer;">
            {{ sendingContact ? 'Envoi...' : 'Envoyer mes coordonnées' }}
          </button>
          <p *ngIf="contactSuccess" style="color:#15803d;margin-top:0.75rem;">{{ contactSuccess }}</p>
          <p *ngIf="contactError" style="color:#dc2626;margin-top:0.75rem;">{{ contactError }}</p>
        </form>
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
    notFound: 'Carte introuvable ou désactivée.',
    saveVcf: 'Enregistrer le contact (.VCF)',
    call: 'Appeler',
    whatsapp: 'WhatsApp',
    exchangeTitle: 'Échanger mes coordonnées',
    fullName: 'Nom complet *',
    email: 'Email',
    phone: 'Téléphone',
    notes: 'Note / contexte de rencontre',
    consent: "J'accepte le partage et l'enregistrement de mes coordonnées.",
    send: 'Envoyer mes coordonnées',
    sending: 'Envoi...',
  },
  en: {
    notFound: 'Card not found or disabled.',
    saveVcf: 'Save contact (.VCF)',
    call: 'Call',
    whatsapp: 'WhatsApp',
    exchangeTitle: 'Share my contact details',
    fullName: 'Full name *',
    email: 'Email',
    phone: 'Phone',
    notes: 'Note / meeting context',
    consent: 'I agree to share and store my contact information.',
    send: 'Send my contact details',
    sending: 'Sending...',
  },
  ar: {
    notFound: 'البطاقة غير موجودة أو غير مفعلة.',
    saveVcf: 'حفظ جهة الاتصال (.VCF)',
    call: 'اتصال',
    whatsapp: 'واتساب',
    exchangeTitle: 'تبادل بيانات الاتصال',
    fullName: 'الاسم الكامل *',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    notes: 'ملاحظة / سياق اللقاء',
    consent: 'أوافق على مشاركة وحفظ بيانات الاتصال الخاصة بي.',
    send: 'إرسال بياناتي',
    sending: 'جاري الإرسال...',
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

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') || '';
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
        this.contactSuccess = res.message || 'Coordonnées envoyées.';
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
        this.contactError = err?.error?.message || 'Veuillez vérifier vos informations et le consentement.';
      },
    });
  }
}