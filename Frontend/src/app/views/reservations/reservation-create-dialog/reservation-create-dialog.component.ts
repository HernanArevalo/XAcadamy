import { Component } from '@angular/core';
import { inject } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle } from '@angular/material/dialog';
import { AlertasService } from '@/core/services/alertas/alertas.service';

@Component({
  selector: 'app-reservation-create-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDialogActions, MatDialogTitle, MatDialogContent],
  templateUrl: './reservation-create-dialog.component.html',
  styleUrl: './reservation-create-dialog.component.css'
})
export class ReservationCreateDialogComponent {

  constructor(
    private alertasService : AlertasService
  ){}
  readonly dialogRef = inject(MatDialogRef<ReservationCreateDialogComponent>);

  data = inject(MAT_DIALOG_DATA);

  formatSchedule(time: string): string {
    return time?.slice(0, 5) || '';
  }

  save() {
    this.alertasService.success('¡Turno reservado!', 'Reserva de turno exitoso.');
    this.dialogRef.close(true);
  }

  close() {
    this.dialogRef.close(false);
  }
}
