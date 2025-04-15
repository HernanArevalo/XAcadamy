import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';

import { HeaderComponent } from '@/components';
import { Court, Club } from '@/core/model';
import { CourtService, ClubService } from '@/core/services';

@Component({
  selector: 'app-reserva',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    HeaderComponent,
  ],
  templateUrl: './reserva.component.html',
  styleUrl: './reserva.component.css',
})
export class ReservaComponent implements OnInit {
  clubs: Club[] = [];
  courts: Court[] = [];
  horarios: [] = []; //luego traer los horarios de la bdd

  clubSeleccionado: number | null = null;
  canchaSeleccionada: number | null = null;
  fechaSeleccionada: Date | null = null;
  horarioSeleccionado: string | null = null;

  constructor(
    private courtService: CourtService,
    private clubService: ClubService
  ) {}

  ngOnInit() {
    this.getClubs();
    this.getCourts();
  }

  getClubs() {
    this.clubService.getClubs().subscribe({
      next: (response: any) => {
        this.clubs = response.items;
      },
      error: (error) => {
        console.error('Error cargando clubes:', error);
      },
    });
  }

  getCourts() {
    this.courtService.getCourts().subscribe({
      next: (response: any) => {
        this.courts = response.data;
      },
      error: (error) => {
        console.error('Error cargando canchas:', error);
      },
    });
  }
}
