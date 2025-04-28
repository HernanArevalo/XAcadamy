import { Routes } from '@angular/router';
import { LoginComponent } from './views/login/login.component';
import { RegisterComponent } from './views/register/register.component';
import { authGuard } from './core/services/auth/auth.guard';
import { PerfilComponent } from './views/perfil/perfil.component';
import { ReservationsListComponent } from './views/reservations/reservations-list/reservations-list.component';
import { ReservationsSearchComponent } from './views/reservations/reservations-search/reservations-search.component';
import { CanchasComponent } from './views/canchas/canchas.component';
import { MiClubComponent } from './views/mi-club/mi-club.component';
import { ReservasClubComponent } from './views/reservas-club/reservas-club.component';

export const routes: Routes = [

  {
    path: 'session',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },
  {
    path: 'perfil',
    component: PerfilComponent,
    canActivate: [authGuard]
  },
  {
    path: 'reservations/list',
    component: ReservationsListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'reservations/search',
    component: ReservationsSearchComponent,
    canActivate: [authGuard]
  },
 {
  path: 'canchas',
  component: CanchasComponent,
  canActivate: [authGuard]
 },
 {
  path: 'miclub',
  component: MiClubComponent,
  canActivate: [authGuard]
 },
 {
  path: 'reservas-club',
  component: ReservasClubComponent,
  canActivate: [authGuard]
 },
  {
    path:'',
    redirectTo:'session',
    pathMatch:'full'
  },
  {
      path:'**', component: LoginComponent
}

];
