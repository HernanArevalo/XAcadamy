
import { Injectable } from '@angular/core';
import { Court } from '../../model/court';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Club } from '../../model/club';


@Injectable({
  providedIn: 'root'
})

export class ClubService {

  private apiUrl = 'http://localhost:3000/clubs';

  constructor(private httpClient: HttpClient) { }

  getClubs() : Observable<Club[]> {
    return this.httpClient.get<Club[]>(this.apiUrl);
  }

  postClub(newClub : Club){
    return this.httpClient.post<{message: string}>(this.apiUrl, newClub);
  }


}
