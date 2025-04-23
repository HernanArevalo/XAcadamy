import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom, Observable } from "rxjs";
import { take, tap } from 'rxjs/operators';
import { AuthService } from '../auth/auth.service';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private authService = inject(AuthService);

  private urlReservationsList = environment.apiUrl + 'reservations/list';
  private urlReservationsSearch = environment.apiUrl + 'reservations/search';
  private urlReservationsCreate = environment.apiUrl + 'reservations/create';
  private urlClubs = environment.apiUrl + 'clubs';
  private urlPlayers = environment.apiUrl + 'players';


  constructor(private http: HttpClient  ) {}

  private getAuthHeaders(): { [header: string]: string } {
    const token = this.authService.getToken();
    return token ? { Authorization: token } : {};
  }

  //----------------------------
  // Reservations
  //----------------------------

  getReservationsList(): Observable<any> {
    return this.http.get(this.urlReservationsList,{  headers: this.getAuthHeaders()});
  }

  getReservationsSearch(query : any): Observable<any>  {
    return this.http.get(this.urlReservationsSearch, { params: query , headers: this.getAuthHeaders()})
  }

  async postReservationCreate(data:object): Promise<any> {
    var token : string = (this.authService.getToken() as string);
    var res$ = this.http.post(this.urlReservationsCreate, data,{  headers: { Authorization: token  }}).pipe(take(1));
    const result:any = await lastValueFrom(res$);
    return result;
}

  //----------------------------
  // Games
  //----------------------------



  //----------------------------
  // Players
  //----------------------------
  getPlayer(id : number): Observable<any> {
    return this.http.get(this.urlPlayers+`/${id}`, {  headers: this.getAuthHeaders()});
   }

  updPlayer(id : number, player:any): Observable<any> {
    return this.http.post(this.urlPlayers+`/${id}`,player, {  headers: this.getAuthHeaders()});
   }

  newPlayer(player:any): Observable<any> {
    return this.http.post(this.urlPlayers,player, {  headers: this.getAuthHeaders()});
   }


  getPlayersSet(ids : any): Observable<any> {
    return this.http.post(this.urlPlayers+'/set',{ids}, {  headers: this.getAuthHeaders()});
   }

  getPlayers(query : any): Observable<any>  {
      return this.http.get(this.urlPlayers, { params: query , headers: this.getAuthHeaders()})

  }

  //----------------------------
  // Clubs
  //----------------------------

  getClubs(): Observable<any> {
    return this.http.get(this.urlClubs,{  headers: this.getAuthHeaders()});
  }


}
