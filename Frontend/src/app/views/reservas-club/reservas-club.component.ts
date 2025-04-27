import { ApiService } from '@/core/services';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Form, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-reservas-club',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatCardModule, MatTableModule],
  templateUrl: './reservas-club.component.html',
  styleUrl: './reservas-club.component.css'
})
export class ReservasClubComponent {
reservasForm: FormGroup;
  reservas: any[] = []

constructor(private apiService: ApiService) {
  this.reservasForm = new FormGroup({ 
    day: new FormControl('')
  });
}

buscarReservas() {
  const fecha = this.reservasForm.get('day')?.value;
  console.log(fecha);
    this.apiService.getReservationsClubs(fecha).subscribe({
      next: (res) => {
        console.log(res);
        this.reservas = res.data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  } 

}

