import { Component, OnInit } from '@angular/core';
import { Court } from '../../core/model/court';
import { CourtService } from '../../core/services/court.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-court',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './court.component.html',
  styleUrl: './court.component.css'
})

export class CourtComponent implements OnInit {

  courts: Court[] = [];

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
