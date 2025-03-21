import { Routes } from '@angular/router';
import { CourtComponent } from './views/court/court.component';

export const routes: Routes = [

  {
    path: 'court',
    component: CourtComponent
  },
  {
    path:'',
    redirectTo:'court',
    pathMatch:'full'
  },
  {
      path:'**', component: CourtComponent
}

];
