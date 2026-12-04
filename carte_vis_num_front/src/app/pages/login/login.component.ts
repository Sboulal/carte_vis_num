import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width:420px;margin:4rem auto;padding:2rem;border:1px solid #e5e7eb;border-radius:12px;font-family:sans-serif;">
      <h2 style="margin-top:0;">Connexion — Carte Visite Numérique</h2>

      <form (ngSubmit)="onSubmit()">
        <div style="margin-bottom:1rem;">
          <label>Email</label>
          <input type="email" [(ngModel)]="email" name="email" required
                 style="width:100%;padding:0.6rem;margin-top:0.25rem;box-sizing:border-box;" />
        </div>

        <div style="margin-bottom:1rem;">
          <label>Mot de passe</label>
          <input type="password" [(ngModel)]="password" name="password" required
                 style="width:100%;padding:0.6rem;margin-top:0.25rem;box-sizing:border-box;" />
        </div>

        <p *ngIf="errorMsg" style="color:#dc2626;font-size:0.9rem;">{{ errorMsg }}</p>

        <button type="submit" [disabled]="loading"
                style="width:100%;padding:0.7rem;background:#111827;color:#fff;border:none;border-radius:8px;cursor:pointer;">
          {{ loading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>
    </div>
  `,
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  loading = false;
  errorMsg = '';

  onSubmit(): void {
    this.errorMsg = '';
    this.loading = true;

    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Identifiants incorrects.';
      },
    });
  }
}