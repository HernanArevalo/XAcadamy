import { ApiService } from '@/core/services';
import { AlertasService } from '@/core/services/alertas/alertas.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Form, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-reservas-club',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatCardModule, MatTableModule, MatIcon],
  templateUrl: './reservas-club.component.html',
  styleUrl: './reservas-club.component.css'
})
export class ReservasClubComponent {
reservasForm: FormGroup;
reservas: any[] = []
exp = false;

constructor(private apiService: ApiService, private alertasService: AlertasService) {
  this.reservasForm = new FormGroup({
    day: new FormControl('')
  });
}

buscarReservas() {
  const fecha = this.reservasForm.get('day')?.value;
  console.log(fecha);
    this.apiService.getReservationsClubs(fecha).subscribe({
      next: (res) => {
        console.log("RESPUESTA DE LAS RESERVAS : ",res);
        this.reservas = res.data;
      },
      error: (err) => {
        console.error(err);
      }
    });
}

expandir() {
  this.exp = !this.exp;
}

isCancelable(fechaReserva: string): boolean {
  // Crear fecha en local, sin ajustes de zona horaria
  const [year, month, day] = fechaReserva.split('-').map(Number);
  const reservaDate = new Date(year, month - 1, day);

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const unDiaAntes = new Date(reservaDate);
  unDiaAntes.setDate(unDiaAntes.getDate() - 1); //Ver hasta cuando se puede cancelar por admin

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

turnosActualizados(): void {
  this.apiService.getReservationsList().subscribe({
    next: (resp) => {
      this.reservas = resp.items;
      this.reservas = this.reservas.map((d: any) => ({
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

