import { MatDatepickerInput } from '@angular/material/datepicker';
import { Component, OnInit } from '@angular/core';
import { Court } from '../../core/model/court';
import { CourtService } from '../../core/services/court.service';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-court',
  standalone: true,
  imports: [CommonModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule ,MatInputModule, MatFormFieldModule, FormsModule ],
  templateUrl: './court.component.html',
  styleUrl: './court.component.css'
})

export class CourtComponent implements OnInit {

  courts: Court[] = [];
  horarios: [] = [];  //luego traer los horarios de la bdd

  fechaSeleccionada: Date | null = null;
  horarioSeleccionado: string | null = null;
  canchaSeleccionada: number | null = null;


  constructor( private courtService: CourtService ) {}

  ngOnInit() {
    this.getCourts();
  }

  getCourts() {
    this.courtService.getCourts().subscribe({
      next: (response: any) => {
        this.courts = response.data;
      },
      error: (error) => {
        console.error("Error cargando canchas:", error);
      }
    });
  }


}
