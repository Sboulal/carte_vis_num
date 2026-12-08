import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CartePubliqueComponent } from './pages/carte-publique/carte-publique.component';
import { RegisterComponent } from './pages/register/register.component';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },

  // Pages espace utilisateur
  {
    path: 'mes-cartes-nfc',
    loadComponent: () =>
      import('./pages/nfc-documents/nfc-documents.component').then(
        (m) => m.NfcDocumentsComponent
      ),
    canActivate: [authGuard],
  },
  {
    path: 'networking',
    loadComponent: () =>
      import('./pages/networking/networking.component').then(
        (m) => m.NetworkingComponent
      ),
    canActivate: [authGuard],
  },
  {
    path: 'abonnements',
    loadComponent: () =>
      import('./pages/billing-orders/billing-orders.component').then(
        (m) => m.BillingOrdersComponent
      ),
    canActivate: [authGuard],
  },

  // Pages futures (entreprise & admin)
  // { path: 'entreprise', loadComponent: () => import('./pages/entreprise/entreprise.component').then(m => m.EntrepriseComponent), canActivate: [authGuard] },
  // { path: 'admin', loadComponent: () => import('./pages/admin/admin.component').then(m => m.AdminComponent), canActivate: [authGuard] },

  { path: 'c/:slug', component: CartePubliqueComponent },
  { path: 'carte/:slug', component: CartePubliqueComponent },
  { path: '**', redirectTo: '' },
];