import { ApiService, AuthService } from '@/core/services';
import { AlertasService } from '@/core/services/alertas/alertas.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatError } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-horarios',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatFormField,
    MatInput,
    MatError,
    MatIcon,
  ],
  templateUrl: './horarios.component.html',
  styleUrl: './horarios.component.css',
})
export class HorariosComponent {
  horarioForm: FormGroup;
  editForm: FormGroup;
  editIndex: number | null = null;
  submitted: boolean = false;
  horarios: any[] = [];
  horariosPorAgregar: { slot_start: string; slot_end: string }[] = [];
  dataSource = new MatTableDataSource(this.horariosPorAgregar);
  exp = false;

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private alertasService: AlertasService
  ) {
    this.horarioForm = new FormGroup({
      slot_start: new FormControl('', Validators.required),
      slot_end: new FormControl('', Validators.required),
    });
    this.editForm = new FormGroup({
      slot_start: new FormControl('', Validators.required),
      slot_end: new FormControl('', [Validators.required, Validators.min(0)]),
    });
  }

  ngOnInit() {
    this.obtenerHorarios();
  }

  obtenerHorarios() {
    this.apiService.getSchedules().subscribe({
      next: (res) => {
        console.log(res);
        this.horarios = res.data;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  guardarHorario() {
    this.submitted = true;
    if (this.horarioForm.invalid) return;

    const horario = {
      slot_start: this.horarioForm.value.slot_start + ':00',
      slot_end: this.horarioForm.value.slot_end + ':00',
    };

    this.horariosPorAgregar.push(horario);
    this.alertasService.success('Horario agregado', '');
    this.dataSource.data = this.horariosPorAgregar; // Actualizar datasource

    this.horarioForm.reset();
    this.submitted = false;
  }

  cancelarHorario(index: number) {
    this.horariosPorAgregar.splice(index, 1);
    this.dataSource.data = this.horariosPorAgregar;
  }

  enviarTodosLosHorarios() {
    const payload = { schedules: this.horariosPorAgregar };

    this.apiService.createSchedule(payload).subscribe({
      next: (res) => {
        console.log('Todos los horarios enviados', res);
        this.alertasService.success('¡Exito!', 'Se enviaron todos los horarios.');
        this.horariosPorAgregar = [];
        this.obtenerHorarios();
      },
      error: (err) => {
        this.alertasService.error('¡Error!', 'No se enviaron todos los horarios.');
        console.error('Error al enviar horarios', err);
      },
    });
  }

  editarHorario(index: number) {
    const horario = this.horarios[index];
    this.editIndex = index;
    this.editForm.patchValue({
      slot_start: horario.slot_start,
      slot_end: horario.slot_end,
    });
  }

  cancelarEdicion() {
    this.editIndex = null;
    this.editForm.reset();
  }

  guardarEdicion() {
    if (this.editForm.valid && this.editIndex !== null) {
      const horarioEditado = this.editForm.value;
      this.apiService
        .setSchedules(this.horarios[this.editIndex].id, horarioEditado)
        .subscribe({
          next: (res) => {
            console.log('Horario editado exitosamente', res);
            this.alertasService.success('¡Exito!', 'Se modifico el horario.');
            this.obtenerHorarios();
            this.editIndex = null;
            this.editForm.reset();
          },
          error: (err) => {
            console.error('Error al editar el horario', err);
            this.alertasService.error('¡Error!', 'No se pudo modificar el horario.');
          },
        });
    }
  }

  eliminarHorario(index: number) {
    const horario = this.horarios[index];
    if (!horario?.id) {
      console.error(
        'No se puede eliminar el horario: ID no encontrado.',
        horario
      );
      this.alertasService.error('¡Error!', 'No se pudo eliminar el horario.');
      return;
    }
    this.apiService.deleteSchedules(horario.id).subscribe({
      next: (res) => {
        console.log('Horario eliminado exitosamente', res);
        this.obtenerHorarios();
        this.alertasService.success('¡Exito!', 'Se eliminó el horario.');
      },
      error: (err) => {
        console.error('Error al eliminar el horario', err);
        this.alertasService.error('¡Error!', 'No se pudo eliminar el horario.');
      },
    });
  }

  expandir() {
    this.exp = !this.exp;
  }
}
