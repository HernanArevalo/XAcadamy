import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-juegos-disponibles',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, CommonModule],
  templateUrl: './juegos-disponibles.component.html',
  styleUrl: './juegos-disponibles.component.css'
})
export class JuegosDisponiblesComponent {
 

  dataSource = [
    {
      day: new Date('2025-04-22'),
      schedule_slot: '18:00 - 19:00',
      club_name: 'Club Atlético Central',
      court_name: 'Cancha 1',
      game_state: 'Guiñazu/Cubas'
    },
    {
      day: new Date('2025-04-23'),
      schedule_slot: '19:30 - 20:30',
      club_name: 'Polideportivo Norte',
      court_name: 'Cancha 3',
      game_state: 'Moreno/Bustos'
    },
    {
      day: new Date('2025-04-24'),
      schedule_slot: '20:00 - 21:00',
      club_name: 'Club Tenis Sur',
      court_name: 'Cancha 2',
      game_state: 'Garro/Valoyes'
    },
    {
      day: new Date('2025-04-25'),
      schedule_slot: '17:00 - 18:00',
      club_name: 'Estadio Municipal',
      court_name: 'Cancha 4',
      game_state: 'Botta/Sosa'
    }
  ];
  displayedColumns: string[] = ['fecha', 'schedule_slot', 'club_name', 'court_name', 'game_state', 'accion'];

  anotarse(turno: any) {
    console.log('Anotarse al turno:', turno);
  }
}
