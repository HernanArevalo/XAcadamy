import { Component } from '@angular/core';
import { CanchasComponent } from "../canchas/canchas.component";
import { HorariosComponent } from "../horarios/horarios.component";

@Component({
  selector: 'app-mi-club',
  standalone: true,
  imports: [CanchasComponent, HorariosComponent],
  templateUrl: './mi-club.component.html',
  styleUrl: './mi-club.component.css'
})
export class MiClubComponent {

}
