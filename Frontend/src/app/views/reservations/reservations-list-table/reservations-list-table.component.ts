import { Component, Input, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { CommonModule } from '@angular/common';
import { AlertasService } from '@/core/services/alertas/alertas.service';
import { ApiService } from '@/core/services';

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
    private alertasService : AlertasService,
    private apiService: ApiService
  ){}

  dataSource = new MatTableDataSource<ReservationElement>();

  @ViewChild(MatSort) sort!: MatSort;

  private _data: ReservationElement[] = [];
  private itemsNuevos: ReservationElement[] = [];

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
        this.apiService.deleteReservation(reserva.id).subscribe({
          next: () => {
            this.alertasService.success('¡Cancelado!', 'Su turno fue dado de baja.');
            this.turnosActualizados();
          },
          error: (err) => console.error(err)
        });
      }
    });
  }

  clickedRow(row: ReservationElement): void {
    console.log('click:', row);
  }

  turnosActualizados(): void {
    this.apiService.getReservationsList().subscribe({
      next: (resp) => {
        this.itemsNuevos = resp.items;
        console.log("ITEMS: ", this.itemsNuevos);
        this.dataSource.data = this.itemsNuevos.map((d: any) => ({
          ...d.reservation,
          fecha: d.reservation.day
        }));
      },
      error: (err) => {
        console.error('Error al actualizar turnos', err);
        this.alertasService.error('Error', 'No se pudieron actualizar los turnos.');
      }
    });
  }
  

}
