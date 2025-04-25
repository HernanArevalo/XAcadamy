import { Component, Input, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { AlertasService } from '@/core/services/alertas/alertas.service';

export interface ReservationElement {
  id: number;
  day: string;
  schedule_slot: string;
  club_name: string;
  court_name: string;
  game_state: string;
  game_id: number;
}

@Component({
  selector: 'app-reservations-list-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatSortModule],
  templateUrl: './reservations-list-table.component.html',
  styleUrl: './reservations-list-table.component.css',
})
export class ReservationsListTableComponent implements AfterViewInit {
  displayedColumns: string[] = [
    'fecha',
    'schedule_slot',
    'club_name',
    'court_name',
    'game_state',
    'acciones'
  ];

   constructor(
      private alertasService : AlertasService
    ){}

  dataSource = new MatTableDataSource<ReservationElement>();

  @ViewChild(MatSort) sort!: MatSort;

  private _data: ReservationElement[] = [];

  @Input() set data(data: ReservationElement[]) {
    this._data = data;
    this.dataSource.data = data.map(d => ({
    ...d,
    fecha: d.day
    }));

  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  isCancelable(fechaReserva: string): boolean {
    // Crear fecha en local, sin ajustes de zona horaria
    const [year, month, day] = fechaReserva.split('-').map(Number);
    const reservaDate = new Date(year, month - 1, day);

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const unDiaAntes = new Date(reservaDate);
    unDiaAntes.setDate(unDiaAntes.getDate() - 1);

    return hoy.getTime() <= unDiaAntes.getTime() || hoy.getTime() >= unDiaAntes.getTime() && hoy.getTime() < reservaDate.getTime() ;
  }


  cancelarReserva(reserva: any): void {
    this.alertasService.warning('¿Seguro quiere cancelar este turno?', '').then((result) => {
      if (result.isConfirmed) {
        this.alertasService.success('¡Turno cancelado!', 'Su turno fue cancelado correctamente.');
      }
    });
  }


  clickedRow(row: ReservationElement): void {
    console.log('click:', row);
  }
}
