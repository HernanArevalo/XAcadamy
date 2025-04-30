import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom, Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { AuthService } from '../auth/auth.service';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private authService = inject(AuthService);

  private urlClubs = environment.apiUrl + 'clubs';
  private urlCourtCreate = environment.apiUrl + 'courts/create';
  private urlCourtDelete = environment.apiUrl + 'courts/delete';
  private urlCourtsClubs = environment.apiUrl + 'courts';
  private urlCourtSet = environment.apiUrl + 'courts/update';
  private urlPaymentsCreate = environment.apiUrl + 'payments/create';
  private urlPlayers = environment.apiUrl + 'players';
  private urlReservationsClubs =
    environment.apiUrl + 'reservations/list-manager';
  private urlReservationsCreate = environment.apiUrl + 'reservations/create';
  private urlReservationsDelete = environment.apiUrl + 'reservations/delete';
  private urlReservationsList = environment.apiUrl + 'reservations/list';
  private urlReservationsSearch = environment.apiUrl + 'reservations/search';
  private urlSchedules = environment.apiUrl + 'schedules';
  private urlSchedulesCreate = environment.apiUrl + 'schedules/create';
  private urlSchedulesDelete = environment.apiUrl + 'schedules/delete';
  private urlSchedulesSet = environment.apiUrl + 'schedules/update';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): { [header: string]: string } {
    const token = this.authService.getToken();
    return token ? { Authorization: token } : {};
  }

  //----------------------------
  // Reservations
  //----------------------------

  getReservationsList(): Observable<any> {
    return this.http.get(this.urlReservationsList, {
      headers: this.getAuthHeaders(),
    });
  }

  getReservationsSearch(query: any): Observable<any> {
    return this.http.get(this.urlReservationsSearch, {
      params: query,
      headers: this.getAuthHeaders(),
    });
  }

  async postReservationCreate(data: object): Promise<any> {
    var token: string = this.authService.getToken() as string;
    var res$ = this.http
      .post(this.urlReservationsCreate, data, {
        headers: { Authorization: token },
      })
      .pipe(take(1));
    const result: any = await lastValueFrom(res$);
    return result;
  }

  deleteReservation(id: number): Observable<any> {
    return this.http.delete(this.urlReservationsDelete + `/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }

  //----------------------------
  // Payments
  //----------------------------

  async postPaymentCreate(payment: any): Promise<any> {
    var token: string = this.authService.getToken() as string;
    var res$ = this.http
      .post(this.urlPaymentsCreate, payment, {
        headers: { Authorization: token },
      })
      .pipe(take(1));
    const result: any = await lastValueFrom(res$);
    return result;
  }

  //----------------------------
  // Games
  //----------------------------

  //----------------------------
  // Players
  //----------------------------
  getPlayer(id: number): Observable<any> {
    return this.http.get(this.urlPlayers + `/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }

  updPlayer(id: number, player: any): Observable<any> {
    return this.http.post(this.urlPlayers + `/${id}`, player, {
      headers: this.getAuthHeaders(),
    });
  }

  newPlayer(player: any): Observable<any> {
    return this.http.post(this.urlPlayers, player, {
      headers: this.getAuthHeaders(),
    });
  }

  getPlayersSet(ids: any): Observable<any> {
    return this.http.post(
      this.urlPlayers + '/set',
      { ids },
      { headers: this.getAuthHeaders() }
    );
  }

  getPlayers(query: any): Observable<any> {
    return this.http.get(this.urlPlayers, {
      params: query,
      headers: this.getAuthHeaders(),
    });
  }

  //----------------------------
  // Clubs
  //----------------------------

  getClubs(): Observable<any> {
    return this.http.get(this.urlClubs, { headers: this.getAuthHeaders() });
  }

  //----------------------------
  // Courts Clubs
  //----------------------------
  getCourtsClubs(): Observable<any> {
    return this.http.get(this.urlCourtsClubs, {
      headers: this.getAuthHeaders(),
    });
  }

  createCourtClub(court: any): Observable<any> {
    return this.http.post(this.urlCourtCreate, court, {
      headers: this.getAuthHeaders(),
    });
  }

  setCourtClub(id: number, court: any): Observable<any> {
    return this.http.put(this.urlCourtSet + `/${id}`, court, {
      headers: this.getAuthHeaders(),
    });
  }
  deleteCourtClub(id: number): Observable<any> {
    return this.http.delete(this.urlCourtDelete + `/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }

  //----------------------------
  // Schedules Clubs
  //----------------------------

  getSchedules(): Observable<any> {
    return this.http.get(this.urlSchedules, { headers: this.getAuthHeaders() });
  }
  createSchedule(schedule: any): Observable<any> {
    return this.http.post(this.urlSchedulesCreate, schedule, {
      headers: this.getAuthHeaders(),
    });
  }
  setSchedules(id: number, schedule: any): Observable<any> {
    return this.http.put(this.urlSchedulesSet + `/${id}`, schedule, {
      headers: this.getAuthHeaders(),
    });
  }
  deleteSchedules(id: number): Observable<any> {
    return this.http.delete(this.urlSchedulesDelete + `/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }

  //----------------------------
  // Reservations Clubs
  //----------------------------

  getReservationsClubs(query: any): Observable<any> {
    console.log(query);
    return this.http.get(this.urlReservationsClubs + `?day=${query}`, {
      headers: this.getAuthHeaders(),
    });
  }
}
