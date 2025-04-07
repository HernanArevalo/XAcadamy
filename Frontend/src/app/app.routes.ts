import { Routes } from '@angular/router';
import { ReservaComponent } from './views/reserva/reserva.component';
import { LoginComponent } from './views/login/login.component';
import { RegisterComponent } from './views/register/register.component';
import { authGuard } from './core/services/auth/auth.guard';
import { MisReservasComponent } from './views/mis-reservas/mis-reservas.component';
import { PerfilComponent } from './views/perfil/perfil.component';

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
    path: 'reserva',
    component: ReservaComponent,
    canActivate: [authGuard]
  },
  {
    path: 'mis-reservas',
    component: MisReservasComponent,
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
