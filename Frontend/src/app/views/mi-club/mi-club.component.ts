import { Component } from '@angular/core';
import { CanchasComponent } from "../canchas/canchas.component";
import { HorariosComponent } from "../horarios/horarios.component";
import { DividerComponent } from "../../components/divider/divider.component";
import { ReservasClubComponent } from "../reservas-club/reservas-club.component";

@Component({
  selector: 'app-mi-club',
  standalone: true,
  imports: [CanchasComponent, HorariosComponent, ReservasClubComponent],
  templateUrl: './mi-club.component.html',
  styleUrl: './mi-club.component.css'
})
export class MiClubComponent {

}
