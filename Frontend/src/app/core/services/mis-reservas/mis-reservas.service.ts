
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Reserva } from '../../model/reserva';


@Injectable({
  providedIn: 'root'
})

export class MisReservasService {

  private apiUrl = 'http://localhost:3000/reservations/list'; // chequear url

  constructor(private httpClient: HttpClient) { }

  getReservas() : Observable<Reserva[]> {
    return this.httpClient.get<Reserva[]>(this.apiUrl);
  }

  postReserva(newReserva : Reserva){
    return this.httpClient.post<{message: string}>(this.apiUrl, newReserva);
  }


}
