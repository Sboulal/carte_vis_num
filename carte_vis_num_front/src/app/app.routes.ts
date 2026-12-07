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
  { path: 'c/:slug', component: CartePubliqueComponent },
  { path: 'carte/:slug', component: CartePubliqueComponent },
  { path: '**', redirectTo: '' },
];