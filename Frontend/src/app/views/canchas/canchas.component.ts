import { Court } from '@/core/model';
import { ApiService, AuthService } from '@/core/services';
import { AlertasService } from '@/core/services/alertas/alertas.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatError, MatFormField, MatFormFieldControl } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-canchas',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatIcon, MatCardModule, MatTableModule, MatFormField, MatInput, MatError],
  templateUrl: './canchas.component.html',
  styleUrl: './canchas.component.css'
})
export class CanchasComponent  {

  canchaForm: FormGroup;
  editForm: FormGroup;
  canchas:Court[] = [];
  editIndex: number | null = null;
  submitted: boolean = false;
  exp = false;

  constructor( private apiService: ApiService, private authService: AuthService, private alertasService: AlertasService) {
    this.canchaForm = new FormGroup({
      name: new FormControl('', Validators.required),
      price: new FormControl('', [Validators.required, Validators.min(0)]),
    });

    this.editForm = new FormGroup({
      name: new FormControl('', Validators.required),
      price: new FormControl('', [Validators.required, Validators.min(0)]),
    });

  }
  ngOnInit() {
    this.obtenerCanchas();
  }

  obtenerCanchas(){
    this.apiService.getCourtsClubs().subscribe({
      next: (res) => {
        console.log(res);
        this.canchas = res.data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  guardarCancha() {
    if (this.canchaForm.valid) {
      const nuevaCancha = this.canchaForm.value;
      this.apiService.createCourtClub(nuevaCancha).subscribe({
        next: (res) => {
          console.log('Cancha agregada exitosamente', res);
          this.alertasService.success('¡Cancha creada!', 'Nueva cancha agregada exitosamente.');
          this.obtenerCanchas();
          this.canchaForm.reset();
          this.submitted = false;
        },
        error: (err) => {
          console.error('Error al agregar la cancha', err);
          this.alertasService.error('¡Error!', 'No se pudo crear, intentelo nuevamente.');
        }
    }
      );
    }
  }
  editarCancha(index: number) {
    const cancha = this.canchas[index];
    this.editIndex = index;
    this.editForm.patchValue({
      name: cancha.name,
      price: cancha.price,
    });
  }

  cancelarEdicion() {
    this.editIndex = null;
    this.editForm.reset();
  }

  guardarEdicion() {
    if (this.editForm.valid && this.editIndex !== null) {
      const cancha = this.canchas[this.editIndex];

      if (!cancha?.id) {
        console.error('No se puede editar la cancha: ID no encontrado.', cancha);
        this.alertasService.error('¡Error!', 'No se pudo editar, ID no encontrado');
        return;
      }

      const canchaEditada = this.editForm.value;

      this.apiService.setCourtClub(cancha.id, canchaEditada).subscribe({
        next: (res) => {
          this.alertasService.success('¡Cancha editada!', 'Se modifico una cancha.');
          this.obtenerCanchas();
          this.cancelarEdicion();
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  }


  eliminarCancha(index: number) {
    const cancha = this.canchas[index];
    if (!cancha?.id) {
      this.alertasService.error('¡Error!', 'No se pudo eliminar, la cancha no tiene ID válido.');
      console.error('No se puede eliminar: la cancha no tiene ID válido.');
      return;
    }
    this.apiService.deleteCourtClub(cancha.id).subscribe({
      next: () => {
        this.alertasService.success('¡Cancha eliminada!', 'Se eliminó una cancha.');
        this.obtenerCanchas()
      },
      error: (err) => console.error(err)
    });
  }

  expandir() {
    this.exp = !this.exp;
  }

  }



