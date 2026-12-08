import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserHeaderComponent, HeaderNavItem } from '../user-header/user-header.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, UserHeaderComponent],
  styleUrls: ['./dashboard.component.scss'],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  langs: Array<'fr' | 'en' | 'ar'> = ['fr', 'en', 'ar'];
  lang: 'fr' | 'en' | 'ar' = 'fr';
  activeTab: 'profile' | 'nfc_docs' | 'networking' = 'profile';
  saving = false;
  statusMsg = '';
  photoPreview: string | null = null;
  logoPreview: string | null = null;

  newDocTitle = '';
  selectedPdf: File | null = null;

  documents: Array<{ id: number | string; titre: string; url: string }> = [];
  contacts: Array<{
    nom_complet: string;
    telephone?: string;
    email?: string;
    entreprise?: string;
    rappel_date?: string;
    note?: string;
  }> = [];

  newContact = {
    nom_complet: '',
    telephone: '',
    email: '',
    entreprise: '',
    rappel_date: '',
    note: '',
  };

  carte: {
    slug: string;
    prenom: string;
    nom: string;
    fonction?: string;
    entreprise_nom?: string;
    entreprise_activite?: string;
    telephone?: string;
    email?: string;
    whatsapp?: string;
    linkedin?: string;
    site_web?: string;
    adresse?: string;
    photo?: string;
    logo?: string;
    presentation?: string;
    nfc_uid?: string;
    nfc_active?: boolean;
    visits_count?: number;
    contacts_count?: number;
  } = {
    slug: 'youssef-benali',
    prenom: 'Youssef',
    nom: 'Benali',
    fonction: 'Consultant Produit & Digital',
    entreprise_nom: 'SphèreCard Studio',
    entreprise_activite: 'Solutions NFC & Cartes Numériques',
    telephone: '+212 6 00 00 00 00',
    email: 'youssef@spherecard.ma',
    whatsapp: 'https://wa.me/212600000000',
    linkedin: 'https://linkedin.com',
    site_web: 'https://spherecard.ma',
    adresse: 'Casablanca, Maroc',
    presentation: 'Carte de visite numérique mise à jour instantanément sans changer votre QR Code ni votre carte NFC.',
    nfc_active: true,
    visits_count: 128,
    contacts_count: 0,
  };

  ui = {
    brandName: 'SphèreCard',
    navUser: 'Espace Utilisateur',
    navEntreprise: 'Espace Entreprise',
    navAdmin: 'Administration',
    menuOpen: 'Menu',
    viewPublicCard: 'Voir la carte publique',
    logout: 'Déconnexion',
    spaceBadge: 'Espace Utilisateur Individuel',
    welcome: 'Bonjour',
    subtitle: 'Modifiez votre carte numérique en temps réel sans changer votre QR Code ni votre carte NFC.',
    statVisits: 'Visites de la carte',
    statContacts: 'Contacts collectés',
    statNfc: 'État carte NFC',
    nfcActive: 'Active',
    nfcInactive: 'Inactive',
    statDocs: 'Documents PDF',
    tabProfile: 'Profil & Coordonnées',
    tabNfcDocs: 'NFC & Documents PDF',
    tabNetworking: 'Networking & Suivi',
    profileSection: 'Informations profil, entreprise et liens',
    firstName: 'Prénom',
    lastName: 'Nom',
    role: 'Fonction',
    companyName: "Nom de l'entreprise",
    companyActivity: 'Activité',
    phone: 'Téléphone',
    whatsapp: 'Lien WhatsApp',
    website: 'Site web',
    address: 'Adresse',
    photoUpload: 'Photo de profil',
    logoUpload: "Logo de l'entreprise",
    bio: 'Présentation',
    saving: 'Enregistrement...',
    saveBtn: 'Enregistrer les modifications',
    nfcTitle: 'Carte physique NFC',
    nfcDesc: 'Associez ou désactivez votre carte NFC à distance.',
    nfcUidLabel: 'UID de la carte NFC',
    associateNfc: 'Associer la carte',
    disableNfc: 'Désactiver NFC',
    enableNfc: 'Activer NFC',
    docsTitle: 'Brochures & Documents PDF',
    docName: 'Titre du document',
    docFile: 'Fichier PDF',
    addDoc: 'Ajouter PDF',
    open: 'Ouvrir',
    delete: 'Supprimer',
    noDocs: 'Aucun document PDF ajouté pour le moment.',
    netTitle: 'Contacts collectés & Rappels',
    netDesc: 'Enregistrez les personnes rencontrées et planifiez un suivi.',
    exportContacts: 'Exporter CSV',
    contactName: 'Nom complet',
    reminderDate: 'Date de rappel',
    note: 'Note / Commentaire',
    addContact: 'Ajouter le contact',
    noContacts: 'Aucun contact enregistré pour le moment.',
    livePreview: 'Aperçu carte numérique',
    defaultRole: 'Fonction professionnelle',
    downloadVcf: 'Télécharger la fiche contact (.VCF)',
  };

  get navItems(): HeaderNavItem[] {
    return [
      { label: this.ui.tabProfile, route: '/dashboard', exact: true, icon: 'profile' },
      { label: this.ui.tabNfcDocs, route: '/mes-cartes-nfc', icon: 'nfc' },
      { label: this.ui.tabNetworking, route: '/networking', icon: 'networking' },
      { label: 'Abonnements & Commandes', route: '/abonnements', icon: 'billing' },
    ];
  }

  constructor(private router: Router) {}

  get publicCardUrl(): string {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `${origin}/carte/${this.carte.slug}`;
  }

  encodeUrl(url: string): string {
    return encodeURIComponent(url || '');
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  saveCarte(): void {
    this.saving = true;
    this.statusMsg = 'Modifications enregistrées.';
    this.saving = false;
  }

  onFileSelected(event: Event, type: 'photo' | 'logo'): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (type === 'photo') {
      this.photoPreview = URL.createObjectURL(file);
    } else {
      this.logoPreview = URL.createObjectURL(file);
    }
  }

  associateNfc(): void {
    this.statusMsg = 'Carte NFC associée.';
  }

  toggleNfc(): void {
    this.carte.nfc_active = !this.carte.nfc_active;
    this.statusMsg = this.carte.nfc_active ? 'Carte NFC activée.' : 'Carte NFC désactivée.';
  }

  onPdfSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedPdf = input.files?.[0] || null;
  }

  uploadDocument(): void {
    if (!this.newDocTitle.trim() && !this.selectedPdf) return;
    this.documents.push({
      id: Date.now(),
      titre: this.newDocTitle.trim() || this.selectedPdf?.name || 'Document.pdf',
      url: this.selectedPdf ? URL.createObjectURL(this.selectedPdf) : '#',
    });
    this.newDocTitle = '';
    this.selectedPdf = null;
  }

  deleteDocument(id: number | string): void {
    this.documents = this.documents.filter((d) => d.id !== id);
  }

  addContact(): void {
    if (!this.newContact.nom_complet.trim()) return;
    this.contacts.unshift({ ...this.newContact });
    this.newContact = {
      nom_complet: '',
      telephone: '',
      email: '',
      entreprise: '',
      rappel_date: '',
      note: '',
    };
  }

  exportContactsCsv(): void {
    const headers = ['Nom', 'Telephone', 'Email', 'Entreprise', 'Rappel', 'Note'];
    const rows = this.contacts.map((c) => [
      c.nom_complet,
      c.telephone || '',
      c.email || '',
      c.entreprise || '',
      c.rappel_date || '',
      c.note || '',
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'contacts.csv';
    a.click();
  }

  downloadVcf(): void {
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${this.carte.nom || ''};${this.carte.prenom || ''};;;`,
      `FN:${this.carte.prenom || ''} ${this.carte.nom || ''}`.trim(),
      this.carte.entreprise_nom ? `ORG:${this.carte.entreprise_nom}` : '',
      this.carte.fonction ? `TITLE:${this.carte.fonction}` : '',
      this.carte.telephone ? `TEL;TYPE=CELL:${this.carte.telephone}` : '',
      this.carte.email ? `EMAIL:${this.carte.email}` : '',
      this.carte.site_web ? `URL:${this.carte.site_web}` : '',
      'END:VCARD',
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${this.carte.slug || 'contact'}.vcf`;
    a.click();
  }
}