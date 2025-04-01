import { Routes } from '@angular/router';
import { CourtComponent } from './views/reserva/reserva.component';
import { LoginComponent } from './views/login/login.component';
import { RegisterComponent } from './views/register/register.component';

export const routes: Routes = [

  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },
  {
    path: 'reserva',
    component: CourtComponent
  },
  {
    path:'',
    redirectTo:'reserva',
    pathMatch:'full'
  },
  {
      path:'**', component: CourtComponent
}

];
