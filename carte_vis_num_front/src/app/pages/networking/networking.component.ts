import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SphereCardApiService } from '../../services/spherecard-api.service';
import { UserHeaderComponent } from '../../pages/user-header/user-header.component';

@Component({
  selector: 'app-networking',
  standalone: true,
  imports: [CommonModule, FormsModule, UserHeaderComponent],
  template: `
    <div class="sc-page">
      <app-user-header></app-user-header>

      <main class="sc-main">
        <div>
          <span class="sc-badge-pill" style="margin-bottom: 10px;">Espace Utilisateur</span>
          <h1 class="sc-page-title">Networking &amp; Suivi</h1>
          <p class="sc-page-subtitle">
            Consultez les contacts collectés avec consentement, ajoutez des notes de rencontre, planifiez vos relances et exportez vos données.
          </p>
        </div>

        <section class="sc-card">
          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;">
            <div>
              <h2 class="sc-section-title" style="margin-bottom: 4px;">Contacts collectés &amp; relances</h2>
              <p class="sc-section-desc" style="margin-bottom: 0;">
                Total : <strong>{{ contacts.length }}</strong> contact(s) enregistré(s)
              </p>
            </div>

            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px;">
              <input
                type="text"
                [(ngModel)]="query"
                placeholder="Rechercher un nom, société..."
                class="sc-input"
                style="width: 240px;"
              />
              <button type="button" (click)="exportCsv()" class="sc-btn-primary">
                Export CSV
              </button>
            </div>
          </div>
        </section>

        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div
            *ngFor="let contact of filteredContacts()"
            class="sc-subcard"
            style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;"
          >
            <div style="min-width: 240px; flex: 1;">
              <p class="sc-card-title" style="margin-bottom: 4px;">{{ contact.name || 'Contact' }}</p>
              <p style="font-size: 13px; color: var(--sc-muted); margin: 0 0 8px 0;">
                {{ contact.company || '' }}
                {{ contact.email ? '• ' + contact.email : '' }}
                {{ contact.phone ? '• ' + contact.phone : '' }}
              </p>
              <p style="font-size: 14px; color: var(--sc-text); margin: 0;">
                {{ contact.note || 'Aucune note' }}
              </p>
            </div>

            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px;">
              <input
                type="date"
                [ngModel]="contact.reminder_at || contact.follow_up_at || ''"
                (ngModelChange)="onReminderChange(contact, $event)"
                class="sc-input"
                style="width: auto; height: 36px; font-size: 13px;"
              />
              <button type="button" (click)="editNote(contact)" class="sc-btn-sm">
                Modifier note
              </button>
              <button type="button" (click)="removeContact(contact.id)" class="sc-btn-danger-sm">
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class NetworkingComponent implements OnInit {
  contacts: any[] = [];
  query = '';

  constructor(private api: SphereCardApiService) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.api.getNetworkingContacts().subscribe({
      next: (res) => {
        this.contacts = Array.isArray(res) ? res : res?.data || [];
      },
      error: () => {
        this.contacts = [];
      },
    });
  }

  filteredContacts(): any[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.contacts;
    return this.contacts.filter((c) =>
      `${c.name || ''} ${c.email || ''} ${c.company || ''}`.toLowerCase().includes(q)
    );
  }

  onReminderChange(contact: any, dateVal: string): void {
    this.api.updateContact(contact.id, { reminder_at: dateVal }).subscribe({
      next: () => {
        contact.reminder_at = dateVal;
      },
    });
  }

  editNote(contact: any): void {
    const note = window.prompt('Note de suivi :', contact.note || '');
    if (note === null) return;
    this.api.updateContact(contact.id, { note }).subscribe({
      next: () => {
        contact.note = note;
      },
    });
  }

  removeContact(id: number): void {
    this.api.deleteContact(id).subscribe({
      next: () => {
        this.contacts = this.contacts.filter((c) => c.id !== id);
      },
    });
  }

  exportCsv(): void {
    this.api.exportContactsCsv().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'contacts-networking.csv';
        a.click();
        window.URL.revokeObjectURL(url);
      },
    });
  }
}