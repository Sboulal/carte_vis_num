import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SphereCardApiService } from '../../services/spherecard-api.service';
import { UserHeaderComponent } from '../../pages/user-header/user-header.component';

@Component({
  selector: 'app-billing-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, UserHeaderComponent],
  template: `
    <div class="sc-page">
      <app-user-header></app-user-header>

      <main class="sc-main">
        <div>
          <span class="sc-badge-pill" style="margin-bottom: 10px;">Espace Utilisateur</span>
          <h1 class="sc-page-title">Abonnements &amp; Commandes NFC</h1>
          <p class="sc-page-subtitle">
            Gérez votre formule d'abonnement et commandez vos cartes physiques NFC personnalisées.
          </p>
        </div>

        <section class="sc-card">
          <h2 class="sc-section-title">Abonnements</h2>
          <p class="sc-section-desc">Choisissez l'offre adaptée à votre activité.</p>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px;">
            <div *ngFor="let plan of plans" class="sc-subcard" style="display: flex; flex-direction: column; justify-content: space-between; gap: 16px;">
              <div>
                <h3 class="sc-card-title">{{ plan.name || plan.titre }}</h3>
                <p style="font-size: 24px; font-weight: 700; color: #4f46e5; margin: 8px 0 6px;">
                  {{ plan.price ?? plan.prix ?? '' }}
                </p>
                <p style="font-size: 14px; color: #64748b; margin: 0;">{{ plan.description || '' }}</p>
              </div>
              <button type="button" (click)="subscribe(plan.id)" class="sc-btn-primary" style="width: 100%;">
                Choisir ce plan
              </button>
            </div>
          </div>
        </section>

        <section class="sc-card">
          <h2 class="sc-section-title">Commander des cartes NFC physiques</h2>
          <p class="sc-section-desc">PVC, Métal ou Bois avec encodage URL unique.</p>

          <form (ngSubmit)="submitOrder()" style="display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 20px;">
            <select [(ngModel)]="orderMaterial" name="orderMaterial" class="sc-select" style="width: 180px;">
              <option value="PVC">PVC</option>
              <option value="Métal">Métal</option>
              <option value="Bois">Bois</option>
            </select>
            <input
              type="number"
              min="1"
              [(ngModel)]="quantity"
              name="quantity"
              class="sc-input"
              style="width: 100px;"
            />
            <button type="submit" class="sc-btn-primary">Valider la commande</button>
          </form>

          <div style="border-top: 1px solid #e2e8f0;">
            <div
              *ngFor="let order of orders"
              style="display: flex; align-items: center; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px;"
            >
              <span>Commande #{{ order.id }} — {{ order.material || 'NFC' }} (x{{ order.quantity || 1 }})</span>
              <span class="sc-badge-pill">{{ order.status || 'En cours' }}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
})
export class BillingOrdersComponent implements OnInit {
  plans: any[] = [];
  orders: any[] = [];
  orderMaterial = 'PVC';
  quantity = 1;

  constructor(private api: SphereCardApiService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.api.getSubscriptions().subscribe({
      next: (res) => (this.plans = Array.isArray(res) ? res : res?.data || []),
      error: () => (this.plans = []),
    });
    this.api.getOrders().subscribe({
      next: (res) => (this.orders = Array.isArray(res) ? res : res?.data || []),
      error: () => (this.orders = []),
    });
  }

  subscribe(planId: number): void {
    this.api.subscribePlan(planId).subscribe({
      next: () => this.loadData(),
    });
  }

  submitOrder(): void {
    this.api.createOrder({ quantity: Number(this.quantity), material: this.orderMaterial }).subscribe({
      next: () => {
        this.quantity = 1;
        this.loadData();
      },
    });
  }
}