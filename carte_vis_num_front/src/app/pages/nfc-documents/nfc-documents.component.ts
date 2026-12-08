import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SphereCardApiService } from '../../services/spherecard-api.service';
import { UserHeaderComponent } from '../../pages/user-header/user-header.component';

@Component({
  selector: 'app-nfc-documents',
  standalone: true,
  imports: [CommonModule, FormsModule, UserHeaderComponent],
  styles: [`
    .sc-table-wrap {
      overflow-x: auto;
    }
    .sc-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
      text-align: left;
    }
    .sc-table th {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: var(--sc-muted, #64748b);
      border-bottom: 1px solid var(--sc-border, #e2e8f0);
      padding: 10px 12px;
    }
    .sc-table td {
      padding: 13px 12px;
      border-bottom: 1px solid var(--sc-surface-muted, #f1f5f9);
      color: var(--sc-text, #334155);
      vertical-align: middle;
    }
    .sc-mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 13px;
      color: var(--sc-ink, #0f172a);
    }
    .sc-actions-cell {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
    }
    .sc-dropzone {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      border: 2px dashed var(--sc-border, #cbd5e1);
      border-radius: var(--sc-radius-md, 12px);
      padding: 28px 16px;
      background: var(--sc-bg, #f8fafc);
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      color: var(--sc-ink, #0f172a);
      transition: border-color 0.15s ease, background-color 0.15s ease;
    }
    .sc-dropzone:hover {
      border-color: var(--sc-primary, #4f46e5);
      background: var(--sc-primary-soft, #eef2ff);
    }
    .sc-pdf-list {
      margin-top: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .sc-pdf-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
    }
  `],
  template: `
    <div class="sc-page">
      <app-user-header></app-user-header>

      <main class="sc-main">
        <div>
          <span class="sc-badge-pill" style="margin-bottom: 10px;">Espace Utilisateur</span>
          <h1 class="sc-page-title">NFC &amp; Documents PDF</h1>
          <p class="sc-page-subtitle">
            Associez, réaffectez ou désactivez à distance vos cartes physiques NFC et gérez vos brochures PDF téléchargeables.
          </p>
        </div>

        <section class="sc-card">
          <h2 class="sc-section-title">Cartes physiques NFC</h2>
          <p class="sc-section-desc">
            Associez, réaffectez ou désactivez à distance vos cartes NFC (NTAG213 / NTAG215).
          </p>

          <form
            (ngSubmit)="addCard()"
            style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 24px;"
          >
            <input
              type="text"
              [(ngModel)]="uid"
              name="uid"
              placeholder="UID de la puce (ex: 04:A2:19:B8:4C:80)"
              class="sc-input"
            />
            <select [(ngModel)]="material" name="material" class="sc-select">
              <option value="PVC">PVC</option>
              <option value="Métal">Métal</option>
              <option value="Bois">Bois</option>
            </select>
            <button type="submit" class="sc-btn-primary">+ Associer la carte</button>
          </form>

          <div class="sc-table-wrap">
            <table class="sc-table">
              <thead>
                <tr>
                  <th>UID</th>
                  <th>Matériau</th>
                  <th>Carte liée</th>
                  <th>État</th>
                  <th style="text-align: right;">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let card of cards">
                  <td class="sc-mono">{{ card.uid }}</td>
                  <td>{{ card.material || 'PVC' }}</td>
                  <td>{{ card.carte_slug || card.slug || 'Non liée' }}</td>
                  <td>
                    <span [class]="isActive(card) ? 'sc-badge-ok' : 'sc-badge-off'">
                      {{ isActive(card) ? 'Active' : 'Désactivée' }}
                    </span>
                  </td>
                  <td>
                    <div class="sc-actions-cell">
                      <button type="button" (click)="assignCard(card)" class="sc-btn-sm">
                        Réaffecter
                      </button>
                      <button
                        type="button"
                        (click)="toggleCard(card)"
                        [class]="isActive(card) ? 'sc-btn-danger-sm' : 'sc-btn-sm'"
                      >
                        {{ isActive(card) ? 'Désactiver' : 'Activer' }}
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="sc-card">
          <h2 class="sc-section-title">Documents PDF</h2>
          <p class="sc-section-desc">
            Ajoutez des brochures ou catalogues PDF pour les rendre téléchargeables sur votre carte publique.
          </p>

          <label class="sc-dropzone">
            <span>Choisir un fichier PDF</span>
            <small style="color: var(--sc-muted, #64748b); font-weight: 400;">Format PDF uniquement</small>
            <input type="file" accept="application/pdf" (change)="onPdfSelected($event)" style="display: none;" />
          </label>

          <div *ngIf="pdfs.length > 0" class="sc-pdf-list">
            <div *ngFor="let doc of pdfs; let i = index" class="sc-subcard sc-pdf-item">
              <span style="font-size: 14px; font-weight: 500; color: var(--sc-ink, #0f172a);">
                {{ doc.name }}
                <small style="color: var(--sc-muted, #64748b); font-weight: 400;">({{ doc.sizeKb }} Ko)</small>
              </span>
              <button type="button" (click)="pdfs.splice(i, 1)" class="sc-btn-danger-sm">Retirer</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
})
export class NfcDocumentsComponent implements OnInit {
  cards: any[] = [];
  uid = '';
  material = 'PVC';
  pdfs: { name: string; sizeKb: number }[] = [];

  constructor(private api: SphereCardApiService) {}

  ngOnInit(): void {
    this.loadCards();
  }

  loadCards(): void {
    this.api.getNfcCards().subscribe({
      next: (res) => {
        this.cards = Array.isArray(res) ? res : res?.data || [];
      },
      error: () => {
        this.cards = [];
      },
    });
  }

  isActive(card: any): boolean {
    return Boolean(card?.is_active ?? card?.active ?? true);
  }

  addCard(): void {
    if (!this.uid.trim()) return;
    this.api.createNfcCard({ uid: this.uid.trim(), material: this.material }).subscribe({
      next: () => {
        this.uid = '';
        this.loadCards();
      },
    });
  }

  assignCard(card: any): void {
    const slug = window.prompt('Slug de la carte numérique à associer :', card.carte_slug || '');
    if (!slug) return;
    this.api.assignNfcCard(card.id, slug).subscribe({
      next: () => this.loadCards(),
    });
  }

  toggleCard(card: any): void {
    this.api.toggleNfcCard(card.id).subscribe({
      next: () => this.loadCards(),
    });
  }

  onPdfSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.pdfs.push({ name: file.name, sizeKb: Math.round(file.size / 1024) });
  }
}