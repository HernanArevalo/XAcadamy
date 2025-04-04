
import { Injectable } from '@angular/core';
import { Court } from '../../model/court';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})

export class CourtService {

  private apiUrl = 'http://localhost:3000/court/all';

  constructor(private httpClient: HttpClient) { }

  getCourts() : Observable<Court[]> {
    return this.httpClient.get<Court[]>(this.apiUrl);
  }

  postCourt(newCourt : Court){
    return this.httpClient.post<{message: string}>(this.apiUrl, newCourt);
  }


}
